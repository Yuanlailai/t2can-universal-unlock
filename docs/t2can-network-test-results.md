# Android 测试说明

本版结果见[验证记录](../VALIDATION.md)。运行 `python tools/run_tests.py` 执行主机测试。

如要验证升级和重试，请使用可丢弃的 API 36 模拟器，设置 T2CAN_ADB、T2CAN_QA_SERIAL 和 T2CAN_QA_ADB_PORT。请将 T2CAN_SIGNED_BASELINE 指向用同一测试密钥构建的英文版 1.1.0 APK。系统弹窗断言使用英文系统环境。脚本会替换模拟器中的测试安装。

依次运行 tests/launch_emulator_test.py 和 tests/retry_emulator_test.py。前者配置虚构的热点并检查启动行为，后者统计两次实际平台网络请求及超时回调。模拟器助手最多等待 30 秒，并在更改测试数据前检查 ro.kernel.qemu。
