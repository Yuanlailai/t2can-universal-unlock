# T2CAN Android 本地 Wi-Fi 与移动网络并行开发规范

以下是 2026 年 10 月 9 日设计规范的中文整理。历史设计目标与已完成的测试应分开看待。当前行为见[实现说明](t2can-network-implementation.md)。

## 目标与边界

应用请求无互联网的设备 Wi-Fi，并让本应用的面板通信经该网络传输。其他应用继续使用系统选择的默认网络。不得强制系统切换移动数据、关闭 VPN 或改动车辆控制、固件、CAN 和设备协议。保留手动连接路径。不得猜测热点名称、密码、端口或地址。

## 实施顺序

1. 审查原有构建、包名、签名、最低系统版本、权限、网络配置、页面入口和设备接口，建立可重复验证的基线。
2. 分离设备配置、密钥存储、权限判断、网络请求、连接会话和界面状态。连接管理器负责超时、取消与解除绑定。
3. Android 10 起使用 WifiNetworkSpecifier 请求本地 Wi-Fi，避免要求热点具有互联网能力。旧版系统检查已有网络并提供手动设置入口。
4. 先在候选网络上检查设备，再绑定本应用并验证路由。面板的主文档、脚本、接口、上传与下载需使用同一设备网络。若进程还需访问公网，应评估进程级绑定的影响。
5. 按 Android 和目标 SDK 版本处理定位、附近设备及本地网络权限。升级到 Android 17 相关目标版本时重新审查本地网络访问要求。拒绝授权后应提供设置入口，避免反复弹窗。
6. 展示连接进度、错误原因和恢复动作。切换设备、主动断开、超时或页面退出后释放请求和回调，忽略迟到的结果。避免后台无限重连，禁止自动重放写入请求。

## 功能与安全验收

- 验证首页、状态刷新、设置、返回、主题、文件选择、升级上传及日志导出。传输中防止误操作中断，失败时清理临时文件。
- 限制面板来源和明文通信范围，保留证书验证。加密保存配置，禁止在日志或诊断中暴露密码和完整敏感响应。
- 区分无权限、Wi-Fi 关闭、飞行模式、网络不可用、设备响应异常、路由绑定失败和网页加载失败。提供手动恢复与脱敏诊断。
- 测试旧版手动模式、不同 Android 版本及厂商、已连接与未连接热点、错误密码、拒绝授权、掉线、旋转、后台恢复、重启和设备切换。
- 分别检查应用能否访问设备、其他应用能否同时上网。覆盖移动数据开关、VPN、私人 DNS 和省电模式。模拟器与真机证据分开记录。未经真实设备验证不得承诺并行联网、后台常驻或升级成功。

## 原规范引用的 Android 文档

- <https://developer.android.com/develop/connectivity/wifi/wifi-bootstrap>
- <https://developer.android.com/develop/connectivity/wifi/wifi-infrastructure>
- <https://developer.android.com/reference/android/net/wifi/WifiNetworkSpecifier>
- <https://developer.android.com/reference/android/net/ConnectivityManager>
- <https://developer.android.com/develop/connectivity/wifi/wifi-permissions>
- <https://developer.android.com/privacy-and-security/local-network-permission>
- <https://developer.android.com/reference/android/net/wifi/WifiManager>
- <https://developer.android.com/privacy-and-security/security-config>
- <https://developer.android.com/develop/background-work/services/fgs/restrictions-bg-start>
- <https://developer.android.com/develop/background-work/services/fgs/timeout>

[查看完整历史原文](https://github.com/Yuanlailai/t2can-universal-unlock/blob/743a29e7ec41486e5dccaf3df932cf272f752d30/docs/development-spec-2026-10-09.md)
