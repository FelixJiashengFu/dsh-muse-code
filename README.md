<h1 align="center">
  <img src="docs/images/cover.png" alt="Muse Code for DeepSeek Harness" width="100%">
</h1>

<p align="center">
  <strong>在 DeepSeek Harness 的右侧边栏使用 Meta Muse Code。</strong><br>
  从输入框打开 Muse，在侧栏发任务、处理审批、切工作区和查看花费。聊天工具和侧栏共用同一个 Muse 会话。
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

1. 使用有权访问此仓库的 GitHub 账号克隆插件。

   ```bash
   git clone https://github.com/FelixJiashengFu/dsh-muse-code.git
   cd dsh-muse-code
   pwd
   ```

2. 在 Harness 打开 **插件 → 添加插件**，粘贴上一步显示的绝对路径。安装完成后点 **立即启用**。仓库已包含构建好的客户端。
3. 回到聊天，点击输入框左侧的 **Muse**，在右侧 **Muse Code** 面板输入任务。回车发送，Shift + 回车换行。

   <img src="docs/images/muse-toggle.png" alt="DeepSeek Harness 输入框下方的 Muse 开关" width="510">

> [!TIP]
> 右侧标签只控制面板显示。要结束 Muse 会话，点聊天输入框左侧的 **Muse** 开关。

## 使用截图

以下截图来自 DeepSeek Harness 中实际运行的插件。任务回复、模型目录和花费数字使用本地演示数据。

### 从侧栏发送任务

在底部输入任务，点 **发送**。Muse 的回复和执行进度出现在同一个侧栏。任务运行时可以补充指令或点 **停止**。

<img src="docs/images/muse-session.png" alt="Muse Code 右侧面板，包含会话状态、示例对话和完整的发送按钮" width="720">

### 调整会话与花费

| 会话设置 | 花费护栏 |
| --- | --- |
| 展开 **工作区**，输入目录；在同一区域可以切换模型和推理档位。 | 展开花费卡，点击 **调整上限**，可选择预设、拖动滑杆或输入金额。 |
| <img src="docs/images/session-settings.png" alt="工作区路径编辑框、使用此目录按钮和模型选择" width="570"> | <img src="docs/images/spending-controls.png" alt="展开后的花费卡，含剩余额度、预设、滑杆和金额输入" width="570"> |

## 在面板里切换工作区

- **跟随 DSH**是默认行为。Muse 使用打开它的 DSH 聊天的项目目录。
- 要指定目录，展开 **工作区**，输入本机已有目录的绝对路径，然后点 **使用此目录**。这个选择会保存。点 **恢复跟随 DSH** 即可改回。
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

```bash
npm ci
npm run build
npm test
```

界面源码在 `src/client.tsx`。修改后重新构建 `lib/client.js`，然后刷新 Harness。改动 host 代码后要重载插件。 [架构和测试说明](docs/reference.md) · [Liquid Glass 组件来源](vendor/liquid-glass/README.md) · [MIT 许可证](LICENSE)
