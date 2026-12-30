# Android 1.2.1.1 验证记录

包名 `dev.t2can.unlock`，版本代码 6，最低 API 26，编译及目标 API 36。

- 7 组 Java 测试共 107 项检查通过，覆盖地址、文件名、设备配置、权限、连接会话、启动与重试策略。
- JavaScript 桥接测试通过，覆盖返回导航、传输保护、主题、分块传输及取消保存。
- 使用 JDK 21 与 Android Build Tools 36.0.0 构建。APK 的 v2、v3 签名以及 zipalign 校验通过。
- 独立签名证书 SHA-256 为 `6accdfee8b40c6f3039276aecea0b2207934d64ebc15379f0945d570d74cd6bc`。不支持覆盖安装其他签名的版本。
- 本轮未运行模拟器或真机测试，未验证实际热点、移动网络并行、固件刷写和车辆环境。历史测试结果仅适用于对应的旧版本。

[此前版本的验证记录](https://github.com/Yuanlailai/t2can-universal-unlock/blob/743a29e/VALIDATION.md)
