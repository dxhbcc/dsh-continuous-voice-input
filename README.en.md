# Continuous voice dictation

[简体中文](README.md)（默认） · English

A DSH Web/Desktop plugin that replaces the official voice-input microphone in the composer with a take that survives switching programs.

## Install

Search for `dsh-continuous-voice-input` in DSH's plugin marketplace/plugin manager, or use the DSH plugin command:

```sh
dsh plugin --profile <profile> add dsh-continuous-voice-input
```

This bundle's patch ships the host speech service, cloud/local recognizers, speech Remote and settings entry used from the DSH installation, so you do **not** need to enable the optional official Voice input bundle separately. If it was already enabled, our patch turns its original rows off and mounts one copy under this plugin's own ids, avoiding duplicates. Tested on **Windows / DSH Desktop 0.3.0-rc.4**.

## Use

After installing and enabling this plugin, the outline microphone beside the model selector is this plugin's button.

1. **Click the microphone** beside the composer. The first time, Windows or DSH may ask for microphone permission.
2. **Speak.** The toolbar shows a red live dot and the elapsed time. You can switch to any other program, minimize DSH, take a screenshot and come back — recording is not cancelled by window blur or page visibility changes.
3. Paste screenshots or edit the draft while recording if you need to.
4. **Click the red Finish button.** The recording is transcribed and inserted at the caret's current position in the draft. When a screenshot was pasted while recording, the text is inserted after it. Inserting places the caret right after the new text, so a later take continues after the previous one.

Dictation never sends the message. Click Finish and wait for the text before sending. If you submit while recording, the take is stopped without inserting text (the submitted message never contained those words); if you submit while a result is already being transcribed, the words are kept and an Insert button lets you decide whether to add them to the new draft — they are never spliced in automatically.

### Dictating during a QQ voice call

You can start dictating while a QQ voice call is running, switch back to QQ and keep talking; DSH does not need to stay in the foreground. Windows microphones normally work in shared mode — if the built-in Sound Recorder can record during the call, another app can usually open the same microphone at the same time. This plugin uses that kind of shared capture and never pauses itself because the window lost focus, was minimized or because another app is using the microphone. If you have several microphones, choose the one the Sound Recorder uses under Microphone in Voice settings (remembered only in this browser). If Windows still reports the microphone as busy, check that the recording device's properties in Windows Sound settings do not enable exclusive control for applications, and that DSH has microphone permission.

### Shortcuts: Ctrl+D and hold Alt

While the DSH window has focus (ordinary inputs, textareas and selects are excluded so typing stays normal):

Hovering over (or keyboard-focusing) the microphone floats a dark hint bubble: **Voice input　Ctrl+D or hold Alt**.

- **Ctrl+D** toggles dictation. Press once to start (red dot, waveform and Finish appear); press again to finish and transcribe. Pressing it while the microphone is starting or while tidying cancels that activity; it is left alone while transcription is running.
- **Hold Alt for about 0.3 seconds** to start dictation; release Alt to finish and transcribe. A short Alt tap does nothing, and key combinations such as Alt+Tab, Alt+F4 or Alt+letter do not trigger it. If switching programs makes DSH lose focus while holding Alt, that held take ends and is transcribed automatically.
- Both use the same capture, insertion and background-recording path as the microphone button. They only work while the DSH window has focus; after switching to QQ or another app, use click to start and Finish — recording continues in the background.

Under **Voice settings → Hold-to-talk key** the long-press key can be changed from Alt to Right Ctrl, Space or Off (the Ctrl+D toggle is always available). Choosing Space takes over spaces typed in the composer; choose it deliberately.

### Tidy (optional)

Speech recognition still inserts the **raw transcript** first. Once it is inserted, an extra sparkle-icon **Tidy** button appears to the left of the microphone. The idle row only shows **Tidy → microphone** (microphone rightmost); no switch is placed in the precious composer space.

The **Auto tidy switch lives on the Voice settings page** (**Voice settings → Auto tidy**). It is off by default and remembered only in this browser:

- When on, every inserted dictation automatically starts the same tidy request and shows the diff preview for your confirmation; it **never replaces text automatically**. Pressing Ctrl+D or Cancel while starting/tidying aborts it without an automatic retry, and closing an error never loops it.
- When off, only the Tidy button is shown; nothing runs until you click it.
- Turning it on in settings applies from the next dictation (or the one currently being recorded): that take will auto-tidy after its text is inserted. It does not reach back to an old untouched transcript already in the draft; use its Tidy button manually for that.

1. Click it and the plugin sends **that transcript + the text of the last 6 user/assistant messages + the current draft** to the **chat model currently selected in this conversation** (for example the OpenCode Go or APIZGO DeepSeek route). This is text only — no audio is sent and no new chat message is added.
2. The model turns spoken wording into clean text ready to send to an AI assistant: it fixes typos, names and punctuation, removes meaningless fillers (um/ah, "那个", "就是", etc.), stutters and repetitions, and handles self-corrections such as "不是不是，我是说…" by dropping the retracted part and keeping the final version. Real negations (for example "这个不是我的问题"), numbers, conditions, names, requests and intent are preserved; when unsure it keeps the original wording.
3. The suggestion appears above the composer as "建议改为：…" with a word-level diff: **red strikethrough is text removed from the raw transcript and green highlight is new or rewritten text** (the hover title explains this). Beside it are **Replace transcript** and **Keep transcript**. Nothing is changed until you click Replace; the replacement is a normal undoable editor edit. Keep leaves the raw transcript untouched.
4. If you edited the draft after dictation, the original range is no longer reliable; the plugin hides Replace and keeps both your edits and the transcript.

On the suggestion preview the buttons are followed by the shortcut hint **`Enter confirm · Esc keep`**: press `Enter` to accept the suggestion and `Esc` to dismiss it and keep the raw transcript, without using the mouse. When a replacement exists, `Enter` does the same as Replace transcript. When the model finds nothing to change, no suggestion page or choice appears: tidying ends quietly and leaves the raw text untouched (for both manual Tidy and Auto tidy). No Ctrl or Alt chord is needed, so this does not collide with hold-Alt-to-talk. IME composition keeps priority: an Enter that commits a pinyin candidate only selects that candidate, and the next Enter confirms the suggestion. If the draft was edited and the suggestion is stale, Enter closes the preview and keeps your edits instead of replacing, with the hint showing only `Esc keep original`. Ordinary inputs and selects are not intercepted.

The **microphone stays on the right of the preview page**: click it, or press Ctrl+D / hold Alt / use the configured hold key, to keep talking. The new transcript is appended after the previous raw text (while the caret is still at its end) and merged with it into one pending transcript: with Auto tidy on, inserting that transcript immediately tidies **the combined earlier + new raw text** again; with Auto tidy off, one click on Tidy does the same combined pass. Starting continued dictation discards the unconfirmed old preview without changing the raw draft.

Tidying is one **extra ordinary text call to the current chat model** and consumes that route's tokens (OpenCode Go / APIZGO, etc.), separate from DeepSeek ASR billing. Context is limited to the most recent few messages. If the model call fails, the plugin shows the error and a Retry tidying button and leaves the inserted transcript alone.

## Recognition backend and Voice settings

The plugin uses the speech packages shipped with DSH: the cloud DeepSeek recognizer and the optional local SenseVoice model. Its `cordis.patch.yml` includes the host rows (speech service, cloud/local recognizers, speech Remote) itself, so **a fresh profile only needs this plugin — no manual enabling of the official optional Voice input bundle**. If that official bundle is also selected, this patch disables its original five rows (`ui-voice-input` and the four speech service rows) and mounts the same four services under this plugin's own row ids, avoiding duplicate services.

The composer's voice seat accepts only one button, so this plugin's patch disables the official microphone row (`ui-voice-input`) and provides its own **Speech recognition** card on its own Plugins detail page (`dsh-continuous-voice-input`), including model preparation and settings:

- Choose the recognizer (Automatic, DeepSeek cloud, or local SenseVoice) and the language.
- Choose the microphone (system default or a specific input device).
- Choose the hold-to-talk key (Alt / Right Ctrl / Space / Off); the Ctrl+D toggle always stays available.
- Turn Auto tidy on or off (off by default; when on, each finished dictation starts a tidy preview, still requiring Replace).
- When the local model is not prepared it offers **Download and prepare local model**, shows download percentage and loading/waking state, and offers to cancel.
- When the cloud recognizer needs a DeepSeek sign-in it offers **Sign in to DeepSeek** (while the account sign-in service is available).
- It refreshes the readiness state periodically; once ready, come back and click the microphone.

When recognition is not ready (for example, not signed in, no API key and no local model), the plugin explains why beside the composer instead of recording. Clicking **Voice settings** opens this plugin's details page with that card. Recognition preferences are saved by the official speech service. Cloud recognition sends the recording to DeepSeek and is billed by audio duration to that account or API key; local recognition keeps the audio on this computer.

## Limits in this first version

- One click starts one take and Finish ends it; captions do not stream while speaking.
- A take is capped by the speech service limits reported to the browser (120 seconds by default). The plugin stops automatically at the limit and keeps the audio inside the size and duration limits the Host accepts. The automatic stop has no extra notice.
- The microphone defaults to the system default; a specific input device can be picked in Voice settings and is remembered in this browser.
- The raw transcript is inserted verbatim, with no added punctuation or spacing. For English, type a space between takes if the recognizer did not add one. Click Tidy and confirm Replace when you want fillers and slips cleaned up.
- A silent, too-short or empty-text transcription quietly returns to the normal idle composer: no "heard nothing" notice and no Retry/Close buttons for that case. Other errors that still need explaining show their reason and can be retried with `Enter` (when retry is offered) or closed with `Esc`.
- Recording belongs to the Session whose composer is showing. Switching DSH sessions, reloading or disabling the plugin discards the current take. If the draft is temporarily not editable when a result arrives, the result is kept and an **Insert** button lets you retry.
- Mouse activation keeps the composer editor focused. Keyboard activation works too: after starting with Enter/Space, focus moves to the current primary control (Finish, retry, or Insert) and returns to the microphone afterwards.
- Shortcuts only work while the DSH window has focus: Ctrl+D toggles, holding Alt (about 0.3 seconds) talks; choosing Space takes over spaces in the composer, and after switching to another app use click to start and Finish.
- UI strings are available in Chinese and English; other locales fall back to English.

## Privacy and storage

Audio stays in the browser tab until the take stops, then is sent once to the Host's configured recognition provider for that take. No audio is written to disk by this plugin and no new settings or transcript history are stored.

## Development

`src/voice-ui.js` is the plugin UI and capture logic. `src/speech-remote.generated.js` is the speech Remote contribution extracted from the installed DSH `@deepseek-ai/dsh-experimental-client-ui-voice-input` v0.3.0-rc.4 bundle (MIT; see `LICENSE` and `NOTICE.md`). Run `node scripts/build.mjs` to assemble `client.js`, the module loaded by DSH's browser `__ModuleLoader__`.

Development and tests:

```sh
npm ci
npm test       # checks client.js is generated from src/, then runs Host and React/jsdom tests
npm run build  # rebuild client.js after editing src/
```

## Credits

- Requirements, experience design and ongoing feedback: kan
- Implementation, debugging and release preparation: DeepSeek
- Generated speech Remote contribution and speech recognition infrastructure: DeepSeek Harness (see [NOTICE.md](NOTICE.md))
