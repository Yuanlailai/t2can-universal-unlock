(() => {
  if (window.__tuNativeInstalled) return;
  window.__tuNativeInstalled = true;
  let port, awaiting, saving = false;
  const pages = [];
  const originalShowPage = window.showPage;
  if (typeof originalShowPage === 'function') {
    window.showPage = function (name, ...args) {
      const current = document.querySelector('.page.active')?.dataset.page;
      const result = originalShowPage.call(this, name, ...args);
      const actual = document.querySelector('.page.active')?.dataset.page;
      if (current && actual && current !== actual) pages.push(current);
      return result;
    };
  }
  // P4 firmware owns the controls. Only navigate through its existing settings rows.
  const p4 = !!window.p4Theme && !!document.querySelector('#panelLanguage') &&
    !!document.querySelector('#activeProfileModel');
  window.__tuHasP4 = p4;
  window.__tuNativeBusy = () => saving ||
    (typeof otaUploading !== 'undefined' && !!otaUploading) ||
    (typeof downloadInProgress !== 'undefined' && !!downloadInProgress) ||
    (p4 && typeof dashboardLanguageSaving !== 'undefined' && !!dashboardLanguageSaving);
  const shortcuts = [
    ['panelLanguage', '面板语言'], ['panelSeat', '座椅控制'], ['panelLighting', '灯光功能'],
    ['panelDoorHazard', '开门双闪'], ['panelBatteryPreheat', '充电前电池预热'],
    ['panelSmartShift', '自动选择前进／倒车'], ['panelWireless', 'Wi-Fi 与蓝牙'],
    ['panelDiag', '故障排查与恢复'], ['panelOta', '固件升级'], ['panelAbout', '关于设备']
  ];
  function p4Guard() {
    if (!p4 || typeof universalBootReady === 'undefined' || !universalBootReady ||
        document.body.classList.contains('setup-active') || document.querySelector('#profileRebootScreen.show'))
      return '请等待设备就绪并完成车辆配置。';
    if (window.__tuNativeBusy()) return '请等待传输或保存完成。';
    if (document.querySelector('.warningModal.show, .sheetback.show')) return '请先处理当前弹窗。';
    if (document.querySelector('.panel.show')) return '请先返回设置页，以免丢失未保存的更改。';
    return '';
  }
  function availableRow(id) {
    const row = document.querySelector('.page[data-page="settings"] [data-panel="' + id + '"]');
    if (!row || !document.getElementById(id) || typeof row.onclick !== 'function') return null;
    // The settings page itself is hidden while another tab is selected.
    for (let el = row; el && !el.classList.contains('page'); el = el.parentElement) {
      const css = getComputedStyle(el);
      if (el.hidden || el.matches(':disabled,[aria-disabled="true"],.disabled,.hiddenByProfile') ||
          css.display === 'none' || css.visibility === 'hidden' || css.pointerEvents === 'none') return null;
    }
    return row;
  }
  window.__tuP4Menu = () => {
    const error = p4Guard();
    if (error) return { error };
    const text = id => (document.getElementById(id)?.textContent || '').trim().slice(0, 60);
    const summary = [text('activeProfileModel'), text('profileVersion'), text('headerChipTemp')].filter(Boolean).join('  ·  ');
    const items = [];
    shortcuts.forEach(([id, label], index) => {
      if (availableRow(id)) items.push({ index, label });
    });
    return { summary, items };
  };
  window.__tuP4Open = index => {
    if (p4Guard() || !Number.isInteger(index) || !shortcuts[index]) return false;
    const id = shortcuts[index][0];
    if (!availableRow(id) || typeof originalShowPage !== 'function') return false;
    if (document.querySelector('.page.active')?.dataset.page !== 'settings') window.showPage('settings');
    const row = availableRow(id);
    if (!row || !row.getClientRects().length) return false;
    row.click();
    return document.getElementById(id).classList.contains('show');
  };
  window.__tuNativeBack = () => {
    if (window.__tuNativeBusy()) return 'busy';
    if (document.querySelector('.warningModal.show')) return 'modal';
    const sheet = document.querySelector('#selectSheetBack.show') || document.querySelector('#sheetback.show');
    if (sheet) { sheet.click(); return 'handled'; }
    const panel = document.querySelector('.panel.show .backbtn');
    if (panel) { panel.click(); return 'handled'; }
    while (pages.length) {
      const previous = pages.pop();
      if (previous !== document.querySelector('.page.active')?.dataset.page) {
        originalShowPage(previous); return 'handled';
      }
    }
    if (document.querySelector('.page.active')?.dataset.page !== 'home' && originalShowPage) {
      originalShowPage('home'); return 'handled';
    }
    return 'exit';
  };
  window.__tuNativeTheme = dark => {
    let mode = 'system';
    try {
      mode = p4 ? (window.p4Theme.mode || localStorage.getItem('p4canDashboardTheme') || 'system')
                : (localStorage.getItem('t2canDashboardTheme') || 'system');
    } catch (_) {}
    if (mode !== 'system') return;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  };
  let nativeNetworkConnected = true;
  const dashboardSetConn = window.setConn;
  if (typeof dashboardSetConn === 'function') {
    window.setConn = function (good, ...args) {
      return dashboardSetConn.call(this, nativeNetworkConnected && !!good, ...args);
    };
    window.__tuNativeConnectivity = connected => {
      nativeNetworkConnected = !!connected;
      dashboardSetConn.call(window, nativeNetworkConnected);
    };
  } else {
    window.__tuNativeConnectivity = () => {};
  }
  const request = value => new Promise((resolve, reject) => {
    if (!port) return reject(new Error('文件保存功能尚未就绪，请重试。'));
    awaiting = { resolve, reject };
    port.postMessage(JSON.stringify(value));
  });
  window.addEventListener('message', event => {
    if (event.data !== 'T2CAN_NATIVE_PORT' || !event.ports?.[0]) return;
    if (port) port.close();
    port = event.ports[0];
    port.onmessage = event => {
      const reply = JSON.parse(event.data);
      const pending = awaiting;
      awaiting = null;
      if (pending) reply.ok ? pending.resolve(reply) : pending.reject(new Error(reply.error || '已取消保存'));
    };
    port.start();
  });
  // Firmware already fetched the log. Transfer that exact Blob in acknowledged
  // chunks instead of making a second request or passing one huge base64 string.
  window.saveDownloadedBlob = async (blob, name) => {
    if (saving) { alert('正在保存文件，请稍候。'); return; }
    saving = true;
    try {
      await request({ type: 'begin', name, size: blob.size });
      for (let offset = 0; offset < blob.size; offset += 49152) {
        const bytes = new Uint8Array(await blob.slice(offset, offset + 49152).arrayBuffer());
        let binary = '';
        for (const byte of bytes) binary += String.fromCharCode(byte);
        await request({ type: 'chunk', data: btoa(binary) });
      }
      await request({ type: 'end' });
    } catch (error) {
      if (port) port.postMessage(JSON.stringify({ type: 'abort' }));
      if (error.message !== '已取消保存') alert('文件保存失败：' + error.message);
    } finally { saving = false; }
  };
})();
