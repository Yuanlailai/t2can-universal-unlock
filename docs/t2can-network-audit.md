# 原始 Android 项目审查（2026-10-09）

基线为 Tesla Unlock 1.0.1（版本代码 2），使用 Java Activity、WebView、JDK 21 和 SDK 36，无 Gradle 与第三方运行库。最低 API 26。原始签名材料未随源码分发。构建、签名和对齐检查通过。

初版未保存热点名称和密码。固件 3.26.3 支持根据 MAC 生成默认热点名，也允许自定义，因此不能推断实际名称和密码。设备已提供状态接口，应用应使用用户填写的网络参数。

WebView 启用 JavaScript 和 DOM 存储，禁用文件直接访问，限制外部来源。OTA 使用系统选择的内容 URI。日志经同源 WebMessagePort 和网页桥接脚本分块传输，由 FileExporter 使用系统存储访问框架保存，最大 128 MiB。未使用 DownloadManager 或通用 JavaScript 接口。

应用处理旋转、尺寸、键盘和主题变化，退出时注销回调并解除绑定。历史界面测试不能证明真实热点、移动网络或 OTA 刷写可用。后续启动连接行为以当前使用指南为准。

[查看完整历史原文](https://github.com/Yuanlailai/t2can-universal-unlock/blob/743a29e7ec41486e5dccaf3df932cf272f752d30/docs/t2can-network-audit.md)
