# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-27

First public release.

### Added

- Background-safe continuous dictation in the DSH composer with live waveform
  and elapsed time. Recording survives blur, minimize, paste and shared
  microphone use while other apps are using the input device.
- Click controls and a persistent microphone on tidy previews, with
  `Ctrl+D` toggle and hold-to-talk (`Alt` by default, Right Ctrl / Space / Off
  selectable in Voice settings).
- Optional tidy with the current conversation model: recent user/assistant
  text is used as context to fix ASR errors, remove filler words, stutters,
  repetitions and retracted self-corrections while preserving real negations.
- Word-level diff preview in red strikethrough and green highlight,
  explicit Replace / Keep, normal editor undo, and a microphone that remains
  available to continue dictating. Continued speech is merged with the
  earlier raw transcript for the next combined tidy pass.
- `Enter` confirms / `Esc` keeps on tidy previews, with IME composition kept
  above shortcuts. Empty/silent dictation quietly returns to idle.
- Auto tidy setting in Voice settings (off by default, remembers locally).
  It only previews a suggestion; it never replaces text automatically.
- Microphone picker and speech-recognition settings card on the plugin page.
  Voice settings cover recognizer, language, microphone and hold-to-talk key.
- Chinese README is the default entry point; English is available as
  `README.en.md`.
- The bundle is self-contained on a fresh profile: the patch includes the host
  speech service, DeepSeek/SenseVoice recognizer rows and speech Remote, so
  the optional official Voice input bundle no longer has to be enabled
  manually. When it is already enabled, its original rows are disabled and
  replaced by one copy under this plugin's ids.
- README landing pages are now visual and compact, with a dsh-plugin.org
  badge/listing statement, install command and four PNG screenshots declared
  in `screenshots.json`: recording, tidy diff, shortcut tooltip and settings.
