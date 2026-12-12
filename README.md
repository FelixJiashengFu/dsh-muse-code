<p align="center">
  <img src="icon.svg" width="76" alt="Muse Code">
</p>

<h1 align="center">Muse Code</h1>

<p align="center">
  <strong>在独立桌面应用或 DeepSeek Harness 侧栏中使用 Muse Code CLI</strong><br>
  打开本地项目，发送任务，审阅命令，随时查看花费。
</p>

<p align="center">
  <a href="#下载">下载 v0.4.0</a> ·
  <a href="docs/user-guide.md">中文使用说明书</a> ·
  <a href="https://github.com/FelixJiashengFu/dsh-muse-code/releases/download/v0.4.0/Muse-Code-v0.4.0-guide-zh.html">离线说明书</a> ·
  <a href="docs/reference.md">技术参考</a> ·
  <a href="https://github.com/FelixJiashengFu/dsh-muse-code/releases/latest">最新发布</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/desktop-dark.png">
    <img src="docs/images/desktop-session.png" width="960" alt="独立桌面应用，左侧是当前项目和预算，右侧是包含 Rust 代码的会话">
  </picture>
</p>

独立桌面版自带 Electron 运行环境和 Rust/Wasm 核心，**无需安装 DeepSeek Harness、Node.js 或 Rust**。依然需要在本机安装并登录 [Muse Code CLI](https://muse.meta.ai/)。这是一个社区开发的客户端。

## 下载

| 平台 | v0.4.0 安装包 | 如何打开 |
| --- | --- | --- |
| **macOS · Apple 芯片** | [下载 arm64 ZIP](https://github.com/FelixJiashengFu/dsh-muse-code/releases/download/v0.4.0/Muse-Code-v0.4.0-macOS-arm64.zip) | M 系列 Mac，解压后将 `Muse Code.app` 拖入「应用程序」 |
| **macOS · Intel** | [下载 x64 ZIP](https://github.com/FelixJiashengFu/dsh-muse-code/releases/download/v0.4.0/Muse-Code-v0.4.0-macOS-x64.zip) | Intel Mac，解压后打开 `Muse Code.app` |
| **Windows · x64** | [下载 ZIP](https://github.com/FelixJiashengFu/dsh-muse-code/releases/download/v0.4.0/Muse-Code-v0.4.0-Windows-x64.zip) | 完整解压，在文件夹内运行 `Muse Code.exe` |
| **Linux · x64** | [下载 tar.gz](https://github.com/FelixJiashengFu/dsh-muse-code/releases/download/v0.4.0/Muse-Code-v0.4.0-Linux-x64.tar.gz) | 解压后在图形桌面进入应用目录，运行 `./muse-code` |
| **DeepSeek Harness** | [下载插件 ZIP](https://github.com/FelixJiashengFu/dsh-muse-code/releases/download/v0.4.0/dsh-muse-code-v0.4.0.zip) | 解压后在 [Harness 中添加插件](#在-harness-中使用) |

> [!IMPORTANT]
> macOS 包使用 ad-hoc 签名，未经 Apple 开发者签名和公证。Windows 包未做发布者签名。请从[本项目发布页](https://github.com/FelixJiashengFu/dsh-muse-code/releases/tag/v0.4.0)下载，并核对 [SHA-256 校验值](https://github.com/FelixJiashengFu/dsh-muse-code/releases/download/v0.4.0/SHA256SUMS.txt)。系统可能会拦截首次启动。

## 启动桌面版

1. 在终端运行 `muse --version`，确认 CLI 为 **1.4.11 或以上**。首次登录运行 `muse login`，按照浏览器提示完成确认。
2. 打开应用，点 **选择项目文件夹**。左侧会显示完整路径。请只选择你信任的项目，Muse 可以读写文件并按审批设置执行命令。
3. 在 **设置 → 模型** 选择想用的模型。点 **启动 Muse**，等状态变成 **空闲**，即可在底部输入任务。

**试试 Ember 1.1**　选择 `muse-ember-1.1`，如果目录中没有，可以输入完整名称并点 **使用自定义**。模型访问取决于你的账号。[查看真实测试和示例提示词](docs/user-guide.md#第一次发送任务)

| 选好项目，再启动会话 | 核对花费与安全预留 |
| --- | --- |
| <img src="docs/images/desktop-project.png" alt="启动前确认项目目录" width="510"> | <img src="docs/images/desktop-budget.png" alt="桌面版的花费管理窗口" width="510"> |

### 日常操作

- **起草任务**　新会话可从「了解项目结构」「审查当前改动」「补充单元测试」开始。快捷任务只填入草稿。按 Enter 发送，Shift + Enter 换行。
- **跟进工作**　运行中点 **补充** 可插入新要求。点 **停止** 打断本轮。可以展开工具输出，复制整条回复或单段代码。
- **处理待办**　检查审批卡里的命令和目标，选择允许或拒绝。收到多项提问时，逐项回答后一起提交。[审批模式说明](docs/user-guide.md#审批与提问)
- **切换项目**　等当前回合结束并处理待办，再点 **切换项目**。新会话不会继续原来的对话，请先保存重要内容。
- **切换模型**　点输入区的模型名，查看单次预留和可用选项。右上角 **设置** 还可调整推理档位和登录凭据。按 Esc 返回会话并保留草稿。

## 在 Harness 中使用

安装 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 后，解压上方的插件 ZIP。打开 **插件 → 添加插件**，填入包含 `package.json` 和 `cordis.patch.yml` 的目录绝对路径。安装后点 **立即启用**。

<img src="docs/images/muse-toggle.png" alt="聊天输入框左侧的 Muse 开关" width="510">

点击主聊天输入框左侧的 **Muse** 打开侧栏。关闭标签只收起面板，要结束会话请关闭 **Muse** 开关。默认跟随打开方的项目目录，也可以固定到另一工作区。[查看安装与工作区图解](docs/user-guide.md#插件版入门)

| 聊天工具 | 用途 |
| --- | --- |
| `muse_open` | 打开或复用插件会话并显示侧栏 |
| `muse_prompt` | 提交任务，或用 `steer: true` 补充当前回合的要求 |
| `muse_read` | 读取最近对话和工具输出 |
| `muse_status` | 查看模型、工作区、花费、沙箱和待办 |
| `muse_interrupt` | 停止当前回合 |

这些工具与侧栏共用同一个插件会话。审批和提问需要本人在面板处理。[可复制的主聊天指令](docs/user-guide.md#在主聊天里调用-muse)

## 花费与会话

**桌面版与插件版各有独立的会话和账本，默认上限各为 10 美元。** 两个上限分别计算。它们可能使用同一个 Muse 账号，终端中另行启动的 Muse 不受这两个上限约束。

点桌面版左下角的 **管理**，或展开插件顶部的花费栏。可以选预设，也可手填金额后点 **保存上限**。若剩余额度不足以覆盖下一次调用的安全预留，会话会停止。重置只清空本地记录，已产生的费用仍以服务端账单为准。

[为什么还有余额却被锁定](docs/user-guide.md#还有余额却被锁定) · [定价与账本格式](docs/reference.md#花费上限) · [常见问题](docs/user-guide.md#排查问题) · [沙箱排查](docs/reference.md#沙箱排查)

## 验证与开发

v0.4.0 已在 [四个平台的构建任务](https://github.com/FelixJiashengFu/dsh-muse-code/actions/runs/48936459821) 中完成自动测试、打包与启动检查。Apple Silicon Mac 另用 Muse CLI 1.4.28 和 `muse-ember-1.1` 完成了真实问答。首页截图在实际应用中使用演示数据拍摄。

<details>
<summary>从源码构建桌面版或插件</summary>

使用 Node.js 24，在仓库根目录执行。仓库已包含编译好的 Rust 核心。

```bash
npm ci
npm run build
npm test
```

在目标系统上构建桌面版。安装包会写入 `dist/`。

```bash
npm ci --prefix desktop --ignore-scripts
npm run build:desktop
npm run package:desktop
```

修改 `core/src/` 后，请先用支持 Rust 2024 的稳定工具链重建 Wasm。

```bash
rustup target add wasm32-unknown-unknown
npm run build:core
npm run test:core
npm test
```

</details>

[架构与开发说明](docs/reference.md) · [Liquid Glass 组件来源](vendor/liquid-glass/README.md) · [报告问题](https://github.com/FelixJiashengFu/dsh-muse-code/issues) · [MIT 许可证](LICENSE)
