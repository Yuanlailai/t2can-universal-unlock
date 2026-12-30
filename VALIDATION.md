# Android 1.2.1.2 测试版验证记录

包名 `dev.t2can.unlock`，版本代码 7，最低 API 26，编译及目标 API 36。

- 7 组 Java 测试共 107 项检查通过，覆盖地址、文件名、设备配置、权限、连接会话、启动与重试策略。
- JavaScript 桥接测试通过，覆盖返回导航、传输保护、主题、分块传输及取消保存。
- 使用 JDK 21 与 Android Build Tools 36.0.0 构建。APK 的 v2、v3 签名以及 zipalign 校验通过。
- 独立签名证书 SHA-256 为 `6accdfee8b40c6f3039276aecea0b2207934d64ebc15379f0945d570d74cd6bc`。不支持覆盖安装其他签名的版本。
- 使用本地浏览器运行 P4CAN 3.39.0 仓库中的英文、简中和繁中演示页，验证 10 个入口的页面跳转、返回、隐藏项过滤、下载保护、配置模式、弹窗及主题优先级。测试使用模拟数据，不访问实际设备。
- 重跑演示测试需 Node.js、Playwright 和 Chromium，使用 `node tests/p4_demo.cjs P4仓库路径`，可用 T2CAN_BROWSER 指定浏览器可执行文件。
- 本轮未运行模拟器或真机测试，未验证实际热点、移动网络并行、固件刷写和车辆环境。历史测试结果仅适用于对应的旧版本。

[此前版本的验证记录](https://github.com/Yuanlailai/t2can-universal-unlock/blob/0185dd10e2cc698c0084e556be497083526d9857/VALIDATION.md)
