# 连续语音听写

[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/dxhbcc/dsh-continuous-voice-input)

[English](README.en.md) · 简体中文

**在 DSH 输入框里连续说话：切去别的应用也不断，口语一键整理成能直接发给 AI 的干净文本。**

![正在听写：切换应用、最小化或与其他程序共享麦克风都不会中断](assets/recording.png)

## 为什么好用

- **听一半被打断？** 切到别的应用、查资料、最小化，录音都不中断，回来点「完成」再转写。
- **其他程序正在用麦克风？** 只要系统允许共享输入（例如语音通话时同时录音），听写照样继续；选对输入设备即可，不用先关掉对方。
- **嗯啊、结巴、说错又改口？** 当前对话模型结合上下文整理成干净文本，只给建议、标出改动，确认才替换。
- **怕截断、怕内容丢？** 录音中粘贴截图、改草稿都不丢；录音中发送会停止且不插入旧消息，转写中发送则保留结果让你点「插入」，不会混进新草稿。
- **没听清就重来很烦？** 空结果悄悄回到空闲输入框；真正出错才有提示，可按 `Enter` 重试、`Esc` 关闭。

## 一眼看懂

### 口语一键变干净

![整理预览：红色删除线删掉原话，绿色是新写入的整理结果](assets/tidy.png)

点带星光图标的 **「整理」**：插件把刚插入的原话、当前草稿和最近 6 条对话文字发给**当前会话模型**，修正错字、口头语、结巴、重复和「不是不是，我是说……」这类改口，**保留真正的否定与数字**。红色删除线是删掉的原文，绿色是改写结果；`Enter` 确认替换，`Esc` 保留原话。模型认为无需改动时不会打扰你，直接回到输入框。

预览页右边仍有麦克风：可以继续说话，新内容会和原话合并，之后再整理就**一起整理**；开「自动优化」时更会自动重新整理。

### 三个动作，随手就用

![空闲按钮与悬停提示：整理在左，麦克风在右，提示 Ctrl+D 或长按 Alt](assets/idle.png)

**点麦克风**、按 **`Ctrl+D`** 开关听写，或**长按 `Alt` 约 0.3 秒**说话。鼠标停在麦克风上就会浮出快捷键气泡，不用猜。长按键可在设置里改成右 Ctrl、空格或关闭；`Ctrl+D` 始终可用。

### 自动优化放在设置里

![语音识别设置：麦克风、识别器、语言、长按说话键和自动优化开关](assets/settings.png)

**自动优化默认关闭**，只在设置页出现，不占输入框的位置。开启后每次新听写完成都会自动整理并显示 Diff 预览，**仍要你确认才替换**；不会翻出旧草稿自动改。设置页还包含麦克风、识别器、语言和长按说话键。

## 安装

在 DSH 插件市场搜索安装，或从源码安装：

```sh
dsh plugin --profile desktop add github:dxhbcc/dsh-continuous-voice-input
```

- 识别服务已随插件提供，不用另外启用官方语音输入 Bundle。**登录 DeepSeek 或配置 DeepSeek API Key** 后云端识别可用；都没有时可在「语音设置 → 语音识别」下载本地 SenseVoice 模型。
- 首次点麦克风，Windows 可能询问麦克风权限。
- 已在 **Windows / DSH Desktop 0.3.0-rc.4** 实测；支持范围见 `engines.dsh`。

## 隐私与费用

- 录音只发给所选识别器：DeepSeek 云端或本机 SenseVoice。插件不把音频写入磁盘，也不保存转写历史。
- 只有点「整理」或开启「自动优化」时，才把**文本**发给当前会话模型（原话 + 最近 6 条用户/助手文字 + 当前草稿）；不发送录音、不新增聊天消息，消耗当前模型通道的 token。

<details>
<summary>开发、测试与内幕</summary>

```sh
npm ci
npm test       # 检查 client.js 与源码一致，再跑 Host / UI / 清单测试
npm run build  # 修改 src/ 后重新生成 client.js
```

源码在 `src/voice-ui.js` 和 `index.js`。`src/speech-remote.generated.js` 取自官方语音包（MIT，见 [NOTICE.md](NOTICE.md)）；[CHANGELOG.md](CHANGELOG.md) 记录版本变化。

</details>

## 致谢

- 需求、体验设计与反馈：kan
- 实现、排查、测试与发布整理：DeepSeek
- 生成语音 Remote 与语音基础设施：DeepSeek Harness（MIT）

---

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information.

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库并展示插件信息。
