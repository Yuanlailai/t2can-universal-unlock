# 特斯拉解锁 · Android 1.2.1.2 P4 适配测试版

[上一正式版 1.2.1.1 APK](https://github.com/Yuanlailai/t2can-universal-unlock/releases/download/android_1.2.1.1/Tesla-Unlock-1.2.1.1.apk) · [发布说明、源码与校验值](https://github.com/Yuanlailai/t2can-universal-unlock/releases/tag/android_1.2.1.1) · [使用指南](docs/user-guide.md)

本应用通过 Wi-Fi 连接 P4-CAN 或 T2CAN 设备，验证设备响应后打开控制面板。支持 Android 8 及以上版本，自动连接需要 Android 10 或更高版本。应用名称、连接设置、设备管理、权限说明、诊断和文件传输提示均使用简体中文。控制面板网页由设备固件提供，系统授权窗口和文件选择器使用系统语言。

> **首次换装请先记录设备配置。** 此版本使用本仓库的独立签名，包名仍为 `dev.t2can.unlock`。如果已安装其他签名的版本，请记下设备名称、SSID、安全类型、密码和面板地址，再卸载旧版并安装本版。卸载会清除应用保存的配置。后续同签名版本可覆盖安装。

## P4 快捷入口

与 [P4CAN 3.39.0](https://github.com/Yuanlailai/P4can-universal-unlock/tree/13227f07aea88c949a2dd912f93001e82f9a4c8a) 的网页面板配合使用。连接后点按底部「P4 快捷入口」，可查看面板显示的车型、固件版本和芯片温度，并打开面板语言、座椅、灯光、开门双闪、电池预热、自动选择前进／倒车、无线连接、故障排查、固件升级或关于设备。请先完成车辆配置，关闭当前子面板或弹窗。

功能列表以当前设备网页实际提供的入口为准。应用只打开对应页面，参数、确认和执行由固件处理。没有配套硬件或固件的设备不会获得这些车辆功能。原 T2CAN 仍可使用连接设置。1.2.1.2 沿用本仓库 1.2.1.1 的签名。

## 快速连接

1. 打开设备和手机 Wi-Fi。如需同时上网，请保持移动数据开启。
2. 打开「设备与连接设置 → 设备」，编辑默认设备或添加新设备。填写实际的 Wi-Fi 名称、安全类型、密码和控制面板地址。
3. 点按「连接」并按系统提示授权。验证通过后，应用会自动打开设备控制面板。
4. 如需手动连接，进入「手动连接 → Wi-Fi 设置」，连接设备热点，再返回「手动连接 → 检查连接」。

应用最多保存 20 个加密配置。设备网络只绑定本应用进程，其他应用继续使用系统选择的网络。移动数据能否同时使用取决于手机和系统。应用不包含固件、控制面板网页或模拟设备数据，未改动车辆控制或 CAN 处理逻辑。

## 开发与验证

版本号为 `1.2.1.2`，版本代码为 `7`，最低 API 26，目标及编译 API 36。使用 JDK 21、Android SDK Platform 36、Build Tools 36.0.0 和 Python 3，桥接测试需要 Node.js。无需 Gradle。Java 源码编译为 Java 8 字节码。

| 环境变量 | 路径 |
| --- | --- |
| T2CAN_JDK | JDK 21 根目录 |
| T2CAN_BUILD_TOOLS | SDK 中的 build-tools/36.0.0 |
| T2CAN_ANDROID_JAR | SDK 中的 platforms/android-36/android.jar |
| T2CAN_SIGNING_KEY | PKCS12 签名文件，别名为 tesla-unlock |
| T2CAN_SIGNING_PASSWORD_FILE | 签名密码文件 |
| T2CAN_OUTPUT | 输出目录，默认为 artifacts |
| T2CAN_NODE | 可选，Node.js 可执行文件 |

```sh
python tools/run_tests.py
python tools/build.py
python tools/package_source.py
```

签名文件和密码应保存在仓库之外。构建脚本不会自动创建新密钥。下载后可用 PowerShell 的 `Get-FileHash 文件名 -Algorithm SHA256` 与发布页的 `SHA256SUMS.txt` 比对。

[本版验证记录](VALIDATION.md) · [网络实现](docs/t2can-network-implementation.md) · [开发规范](docs/development-spec-2026-10-09.md) · [原始审查](docs/t2can-network-audit.md) · [测试说明](docs/t2can-network-test-results.md)

模拟器脚本仅限可丢弃的测试环境，禁止对真实车辆、CAN 或串口设备运行。
