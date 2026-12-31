# Continuous voice dictation

[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/dxhbcc/dsh-continuous-voice-input)

[简体中文](README.md) · English

**Keep talking in the DSH composer: switching to another app does not stop the take, and spoken language becomes clean text ready for an AI assistant.**

![Recording in progress: switching apps, minimizing or sharing the microphone does not interrupt it](assets/recording.png)

## Why it is useful

- **Interrupted halfway?** Switch to another app, look something up or minimize the window: recording continues. Come back and press Finish to transcribe.
- **Another app using the microphone?** If the system allows shared input (for example, recording during a voice call), dictation keeps running; pick the right input device rather than closing the other app.
- **Filled with ums, stutters and corrections?** The current chat model tidies the transcript in context, shows every change and replaces nothing until you confirm.
- **Worried about clipped or lost text?** Paste screenshots or edit the draft while recording. Submitting during a take stops it without inserting stale words; submitting during transcription keeps the result for an explicit Insert instead of splicing it into the new draft.
- **Nothing recognized?** Empty takes quietly return to idle. Real errors explain themselves, with Enter to retry and Esc to close.

## At a glance

### Turn spoken language into clean text

![Tidy preview: red strikethrough is removed text and green is new text](assets/tidy.png)

Press the sparkle **Tidy** button: the plugin sends the inserted raw transcript, the current draft and the last 6 user/assistant messages to the **current conversation model**. It fixes typos, filler words, stutters, repetitions and retractions such as “不是不是，我是说…”, while preserving real negations and numbers. Red strikethrough is removed raw text; green is the rewritten result. `Enter` confirms Replace and `Esc` keeps the original. If the model finds nothing to change, it quietly returns to the composer without a dialog.

The microphone stays on the right of the preview: keep talking and the new speech is merged with the earlier raw text for the next tidy pass. With Auto tidy on, that combined pass starts automatically.

### Three ways to start talking

![Idle controls with the hover hint: Tidy on the left, microphone on the right, Ctrl+D or hold Alt](assets/idle.png)

**Click the microphone**, press **`Ctrl+D`** to toggle dictation, or **hold `Alt` for about 0.3 seconds** to talk. Hovering the microphone shows the shortcut bubble. Change the hold key to Right Ctrl, Space or Off in settings; `Ctrl+D` is always available.

### Auto tidy lives in settings

![Speech recognition settings: microphone, recognizer, language, hold-to-talk key and Auto tidy switch](assets/settings.png)

**Auto tidy is off by default** and appears only on the settings page, not in the composer. When on, each finished dictation automatically starts a tidy preview; it **still needs your confirmation to replace**. It does not reach back to old drafts. Settings also include the microphone, recognizer, language and hold-to-talk key.

## Install

Search for it in DSH's plugin marketplace, or install from source:

```sh
dsh plugin --profile desktop add github:dxhbcc/dsh-continuous-voice-input
```

- Speech services are included in the bundle; the optional official Voice input bundle does not need to be enabled. **Sign in to DeepSeek or configure a DeepSeek API key** for cloud recognition; without either, download the local SenseVoice model in **Voice settings → Speech recognition**.
- On first use Windows may ask for microphone permission.
- Tested on **Windows / DSH Desktop 0.3.0-rc.4**; supported range is in `engines.dsh`.

## Privacy and cost

- Audio goes only to the selected recognizer: DeepSeek cloud or local SenseVoice. The plugin does not write audio to disk or keep transcript history.
- Only when you press Tidy (or Auto tidy is on) does it send **text** to the current conversation model: the raw transcript, the current draft and the last 6 user/assistant messages. No audio is sent and no chat message is added; this uses tokens on the current model route.

<details>
<summary>Development and testing</summary>

```sh
npm ci
npm test       # checks generated client.js, then runs Host, UI and manifest tests
npm run build  # rebuild client.js after editing src/
```

Source lives in `src/voice-ui.js` and `index.js`. `src/speech-remote.generated.js` comes from the official speech packages (MIT; see [NOTICE.md](NOTICE.md)). See [CHANGELOG.md](CHANGELOG.md).

</details>

## Credits

- Requirements, experience design and feedback: kan
- Implementation, debugging, tests and release preparation: DeepSeek
- Generated speech Remote and speech infrastructure: DeepSeek Harness (MIT)

---

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information.
