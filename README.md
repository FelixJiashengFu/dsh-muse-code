<h1 align="center">
  <img src="docs/images/cover.png" alt="Muse Code for DeepSeek Harness" width="100%">
</h1>

<p align="center">
  <strong>在 DeepSeek Harness 的右侧边栏使用 Meta Muse Code。</strong><br>
  从输入框打开 Muse，在侧栏发任务、处理审批、切工作区和查看花费。聊天工具和侧栏共用同一个 Muse 会话。<br>
  Rust 核心随插件一起分发，安装使用无需 Rust 工具链。
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#使用截图">使用截图</a> ·
  <a href="#花费护栏">花费护栏</a> ·
  <a href="#聊天工具">聊天工具</a> ·
  <a href="docs/reference.md">技术参考</a>
</p>

## 快速开始

**准备** · 安装 DeepSeek Harness 和 Muse Code CLI **1.4.11 或以上**，并在本机登录 Muse。运行 `muse --version` 确认 CLI 可用。 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) · [Muse Code](https://muse.meta.ai)

1. 解压项目包，或从 GitHub 下载对应版本的源码。打开包含 `package.json`、`cordis.patch.yml` 和 `lib/` 的 **dsh-muse-code** 目录。
2. 在 Harness 打开 **插件 → 添加插件**，粘贴该目录的绝对路径。安装完成后点 **立即启用**。保留 `lib/client.js` 和 `lib/muse_core.wasm` 两个构建产物。
3. 回到聊天，点击输入框左侧的 **Muse**，在右侧 **Muse Code** 面板输入任务。回车发送，Shift + 回车换行。

   <img src="docs/images/muse-toggle.png" alt="DeepSeek Harness 输入框下方的 Muse 开关" width="510">

> [!TIP]
> 右侧标签只控制面板显示。要结束 Muse 会话，点聊天输入框左侧的 **Muse** 开关。

## 使用截图

以下截图来自 DeepSeek Harness 中实际运行的插件。任务回复、模型目录和花费数字使用本地演示数据。

### 开始任务与阅读回复

| 新会话 | 实时对话 |
| --- | --- |
| <img src="docs/images/welcome.png" alt="从项目结构、改动审查和单元测试中选择起点" width="440"> | <img src="docs/images/muse-dark.png" alt="深色侧栏中的 Rust 回复、代码复制操作和输入区" width="440"> |

- **起草**　点击快捷任务会将提示词追加到输入框，确认后再按回车发送。Shift + 回车换行。中文输入法选词不会触发发送。
- **补充**　运行时点击 **补充** 把新要求交给当前回合。**停止** 可打断当前回合。
- **阅读**　滚动查看前文时，流式回复不会抢走阅读位置。点击 **回到最新** 返回底部。可以分别复制整条回复或单个代码块。[查看浅色会话截图](docs/images/muse-session.png)

### 调整会话与花费

| 会话设置 | 花费护栏 |
| --- | --- |
| 点输入区的模型名可以直接切换模型，右侧显示每次调用的预留金额。 | 点顶部花费栏，再点 **调整上限**。预设即时生效，手填金额后点 **保存上限**。 |
| <img src="docs/images/session-settings.png" alt="模型列表和单次预留金额" width="440"> | <img src="docs/images/spending-controls.png" alt="花费详情、上限快捷选择、金额输入和滑动重置" width="440"> |

右上角的 **设置** 汇集了工作区、模型、审批模式、推理档位和 Meta API 密钥。按 Esc 或点 **完成** 返回会话，草稿会保留。

## 在面板里切换工作区

- **跟随 DSH**是默认行为。Muse 使用打开它的 DSH 聊天的项目目录。
- 要指定目录，点击输入框上方的目录名，输入本机已有目录的绝对路径，然后点 **使用此目录**。这个选择会保存。点 **恢复跟随 DSH** 即可改回。
- 更换活会话的目录会新建一个 Muse 会话并清空侧栏历史，花费账本继续累计。当前回合结束且审批和提问处理完后才能切换。

## 花费护栏

| 你能控制的设置 | 插件的行为 |
| --- | --- |
| 默认上限 **$10** | 每轮发出前按模型价格计算下一次调用的最坏成本。剩余额度不足时会锁定并停止 Muse。 |
| 预设 **$5 / $10 / $25 / $50 / $100**，或输入精确金额 | 达到可覆盖的额度后才能解锁。也可以滑动确认，清空本机记录并保留当前上限。 |
| 在 `cordis.patch.yml` 设置 `capUsd` | 配置值在每次插件启动时生效。面板可以显示当前值及其来源。 |

花费数字来自本地估算和 Muse 上报，仅涵盖此插件启动的 Muse 进程。 [模型目录、估算公式和账本格式](docs/reference.md#花费上限)

## 聊天工具

| 工具 | 用途 |
| --- | --- |
| `muse_open` | 打开或复用 Muse 会话，并显示侧栏 |
| `muse_prompt` | 发起任务，或用 `steer: true` 向当前回合补充指令 |
| `muse_read` | 读取最近的对话和工具输出 |
| `muse_status` | 查看工作区、花费、沙箱状态和待办 |
| `muse_interrupt` | 停止当前回合 |

审批和提问在面板里处理。部分 Windows 环境的 Muse serve 沙箱可能不可用。 [沙箱限制与排查](docs/reference.md#沙箱排查)

## 本地开发

只修改界面时，运行以下命令即可使用仓库中的 Rust 构建产物。

```bash
npm ci
npm run build
npm test
```

修改 `core/src/` 后，用支持 Rust 2024 的稳定工具链重新构建。以下命令从仓库根目录执行。

```bash
rustup target add wasm32-unknown-unknown
npm run build:all
npm run test:core
npm test
```

客户端入口在 `src/client.tsx`，侧栏布局在 `src/panel.tsx` 和 `src/panel.css`。改动客户端后刷新 Harness，更新 Rust 或宿主代码后重载插件。

[架构和测试说明](docs/reference.md) · [Liquid Glass 组件来源](vendor/liquid-glass/README.md) · [MIT 许可证](LICENSE)
