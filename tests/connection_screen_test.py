#!/usr/bin/env python3
"""Cold start stays idle, app-owned labels stay Chinese, no OS request on resume."""
import re,time
from emulator_support import *
guard();package='dev.t2can.unlock'
try:
    adb('shell','svc','wifi','disable')
    adb('shell','cmd','locale','set-app-localeconfig',package,'--locales','en,ko-KR')
    adb('shell','cmd','locale','set-app-locales',package,'--locales','ko-KR')
    adb('shell','am','force-stop',package);adb('shell','am','start','-n',package+'/.MainActivity')
    wait_label('设备与连接设置')
    text=[n.get('text','') for n in nodes()]
    assert {'连接','手动连接','设备与连接设置'}.issubset(text)
    assert not any(re.search(r'[\uac00-\ud7a3]',t) for t in text)
    assert not any(n.get('class')=='android.webkit.WebView' for n in nodes())
    adb('shell','input','keyevent','KEYCODE_HOME');adb('shell','am','start','-n',package+'/.MainActivity')
    wait_label('设备与连接设置')
    assert not any(n.get('class')=='android.webkit.WebView' for n in nodes())
    print('Cold start/resume idle and Chinese app labels PASS')
finally:
    adb('shell','cmd','locale','set-app-locales',package)
    adb('shell','cmd','locale','set-app-localeconfig',package)
    adb('shell','svc','wifi','enable')
