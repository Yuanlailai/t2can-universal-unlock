# Android 版本变更

## 1.2.1.1（版本代码 6）

- 将应用名称、连接界面、设备管理、诊断、权限说明、日志保存及错误提示改为简体中文，更新界面测试与用户指南。
- 使用独立签名。其他签名的安装包不能直接覆盖升级。
- 更新 Windows 工具路径检测、UTF-8 编译设置及源码打包目录。

## 1.2.1（版本代码 5）

ConnectionManager 在自动连接收到 onUnavailable 后释放原请求并立即发起一次新请求，跳过旧网络探测。ConnectionRetryPolicy 将每轮重试限制为一次。断开或最终失败会取消重试。更新等待提示和回归测试，签名沿用当时的原版密钥。

[查看完整历史原文](https://github.com/Yuanlailai/t2can-universal-unlock/blob/743a29e7ec41486e5dccaf3df932cf272f752d30/docs/changed-files.md)
