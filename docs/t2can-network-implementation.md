# 网络连接实现与限制

## 启动与会话

MainActivity 加载加密配置，LaunchConnectionPolicy 仅在系统支持、配置有效且已授权时启动自动连接。首次授权由用户点按「连接」触发。Activity 通过 onRetainNonConfigurationInstance 保存本次启动的尝试状态。用户主动连接或断开也会消耗这次机会。进程重新启动后可重新尝试。

## 网络选择

ConnectionManager 先检查已有 Wi-Fi。Android 10 及以上可通过 WifiNetworkSpecifier 请求指定的本地热点。系统可能要求确认。Android 8/9 使用手动连接。应用通过指定 Network 请求 /api/profile/status，验证 JSON 包含 setupMode 和 profile，确认进程绑定后才创建 WebView。响应状态和字段仅用于设备识别，不能证明通信对端的身份。

bindProcessToNetwork 作用于整个应用进程。默认网络回调用于观察路由，不改变其他应用的网络。VPN、私人 DNS、省电策略及厂商设置可能影响实际通信。失去连接后销毁面板并清理回调、计时器和路由绑定，过期会话不能更新当前连接。

## 重试和权限

自动连接仅在 onUnavailable 时立即重新请求一次，跳过旧网络探测。每次请求限时 35 秒，单次总时限 40 秒。系统拒绝也可能触发重试。手动模式、其他错误和已建立连接中断均不重试。断开或关闭后不再继续本轮。权限按系统和目标 SDK 选择，详见 [使用指南](user-guide.md)。

## 存储与网页

ProfileRepository 使用 Android Keystore 和 AES-GCM 加密最多 20 个配置。解密失败保留原数据。HTTP 仅允许 192.168.4.1，其他私有 IPv4 需可信 HTTPS。禁止在面板根地址附加查询参数、路径或片段。WebView 限制同源访问，凭据不会传入网页桥接。传输期间阻止返回或切换网络。日志分块保存，取消选择时清理临时文件。

## 诊断

可复制连接状态、耗时、绑定网络、链路、默认网络、设备检查结果、系统和应用版本。诊断不含 Wi-Fi 密码。设备响应成功并不保证 WebView 已加载，也不能据此判断其他应用可否联网。实际验证范围见[验证记录](../VALIDATION.md)。

## 原规范引用的 Android 文档

- <https://developer.android.com/develop/connectivity/wifi/wifi-bootstrap>
- <https://developer.android.com/reference/android/net/ConnectivityManager>
- <https://developer.android.com/develop/sensors-and-location/location/permissions/runtime>
- <https://developer.android.com/develop/connectivity/wifi/wifi-permissions>

[查看完整历史原文](https://github.com/Yuanlailai/t2can-universal-unlock/blob/743a29e7ec41486e5dccaf3df932cf272f752d30/docs/t2can-network-implementation.md)
