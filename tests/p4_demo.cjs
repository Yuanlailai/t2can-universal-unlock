const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = process.argv[2];
if (!root) throw new Error('请传入 P4CAN 仓库路径');
const bridge = fs.readFileSync(path.join(__dirname, '../assets/dashboard-bridge.js'), 'utf8');
const ids = ['panelLanguage','panelSeat','panelLighting','panelDoorHazard','panelBatteryPreheat',
  'panelSmartShift','panelWireless','panelDiag','panelOta','panelAbout'];
async function check(browser, file) {
  const page = await browser.newPage({ viewport: { width: 390, height: 840 }, serviceWorkers: 'block' });
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  // Serve the demo in memory. All external traffic, including device APIs, is blocked.
  await page.route('**/*', route => route.request().isNavigationRequest()
    ? route.fulfill({ contentType: 'text/html', body: html }) : route.abort());
  await page.goto('http://p4.test/');
  await page.evaluate(bridge);
  await page.waitForFunction(() => window.__tuHasP4 && window.__tuP4Menu().items?.length, null, {timeout: 8000});
  const menu = await page.evaluate(() => window.__tuP4Menu());
  assert.equal(menu.items.length, ids.length);
  assert.ok(menu.summary.includes('P4-CAN'));
  for (const {index} of menu.items) {
    const actual = await page.evaluate(i => {
      if (!window.__tuP4Open(i)) return null;
      return document.querySelector('.panel.show')?.id;
    }, index);
    assert.equal(actual, ids[index]);
    await page.waitForTimeout(380);
    assert.equal(await page.evaluate(() => window.__tuNativeBack()), 'handled');
    await page.waitForTimeout(380);
    assert.equal(await page.locator('.panel.show').count(), 0);
  }
  assert.equal(await page.evaluate(() => window.__tuNativeBack()), 'handled');
  assert.equal(await page.locator('.page.active').getAttribute('data-page'), 'home');
  const guards = await page.evaluate(() => {
    const row = document.querySelector('[data-panel="panelSeat"]');
    row.hidden = true;
    const hidden = !__tuP4Menu().items.some(item => item.index === 1) && !__tuP4Open(1);
    row.hidden = false;
    downloadInProgress = true;
    const busy = __tuNativeBack() === 'busy' && !__tuP4Open(0);
    downloadInProgress = false;
    document.body.classList.add('setup-active');
    const setup = !__tuP4Open(0);
    document.body.classList.remove('setup-active');
    document.querySelector('.warningModal').classList.add('show');
    const modal = !__tuP4Open(0);
    p4Theme.setMode('dark');
    __tuNativeTheme(false);
    return [hidden, busy, setup, modal, document.documentElement.dataset.theme === 'dark'];
  });
  assert.deepEqual(guards, [true,true,true,true,true]);
  await page.close();
  console.log(file, 'PASS');
}
(async () => {
  const browser = await chromium.launch({executablePath: process.env.T2CAN_BROWSER});
  try {
    await Promise.all(['dashboard_demo.html','zh-CN/dashboard_demo.zh-CN.html','zh-TW/dashboard_demo.zh-TW.html']
      .map(file => check(browser, file)));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
