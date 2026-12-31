import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

test('manifest is a publishable public package with the supported DSH range', () => {
  assert.equal(pkg.name, 'dsh-continuous-voice-input')
  assert.notEqual(pkg.private, true)
  assert.equal(pkg.version, '1.0.0')
  assert.equal(pkg.license, 'MIT')
  assert.match(pkg.engines.dsh, /0\.3\.0-rc\.4/)
  assert.ok(pkg.files.includes('client.js'))
  assert.ok(pkg.files.includes('LICENSE'))
  assert.ok(pkg.files.includes('LICENSES'))
  assert.ok(pkg.files.includes('README.md'))
  assert.ok(pkg.files.includes('README.en.md'))
  assert.ok(pkg.files.includes('screenshots.json'))
  assert.ok(pkg.files.includes('assets'))
  assert.equal(pkg.files.includes('README.zh.md'), false)
  assert.equal(pkg.scripts.build, 'node scripts/build.mjs')
  assert.match(pkg.scripts.test, /build\.mjs --check/)
})

test('Chinese README is the default and English is an explicit alternative', () => {
  const zh = fs.readFileSync(path.join(root, 'README.md'), 'utf8')
  const en = fs.readFileSync(path.join(root, 'README.en.md'), 'utf8')
  const badge = '[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/dxhbcc/dsh-continuous-voice-input)'
  assert.match(zh, /^# 连续语音听写\n\n/)
  assert.match(en, /^# Continuous voice dictation\n\n/)
  assert.ok(zh.includes(badge))
  assert.ok(en.includes(badge))
  assert.ok(zh.includes('[English](README.en.md)'))
  assert.ok(en.includes('[简体中文](README.md)'))
  for (const text of [zh, en]) {
    assert.ok(text.includes('This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information.'))
    assert.ok(text.includes('dsh plugin --profile desktop add github:dxhbcc/dsh-continuous-voice-input'))
    for (const image of ['assets/recording.png', 'assets/tidy.png', 'assets/idle.png', 'assets/settings.png']) assert.ok(text.includes(image), image)
  }
  assert.equal(fs.existsSync(path.join(root, 'README.zh.md')), false)
})

test('screenshots.json lists existing GitHub-renderable raster assets', () => {
  const shots = JSON.parse(fs.readFileSync(path.join(root, 'screenshots.json'), 'utf8'))
  assert.ok(Array.isArray(shots) && shots.length >= 1 && shots.length <= 8)
  for (const image of shots) {
    assert.match(image, /^assets\/[a-z0-9-]+\.png$/)
    const data = fs.readFileSync(path.join(root, image))
    assert.deepEqual([...data.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], `${image} has a PNG signature`)
    assert.ok(data.length > 10000 && data.length < 1024 * 1024, `${image} is a practical size`)
  }
})

test('all declared package entry files exist and client module id matches the package', () => {
  for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'LICENSE', 'LICENSES/dsh-experimental-client-ui-voice-input-LICENSE.txt', 'CHANGELOG.md', 'NOTICE.md']) {
    assert.equal(fs.existsSync(path.join(root, file)), true, file)
  }
  const client = fs.readFileSync(path.join(root, 'client.js'), 'utf8')
  assert.match(client, /id: 'dsh-continuous-voice-input'/)
  assert.doesNotMatch(client, /@local\//)
  assert.match(fs.readFileSync(path.join(root, 'scripts', 'build.mjs'), 'utf8'), /dsh-continuous-voice-input/)
  assert.match(fs.readFileSync(path.join(root, 'src', 'voice-ui.js'), 'utf8'), /OWN_BUNDLE = 'dsh-continuous-voice-input'/)
  assert.match(fs.readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8'), /name: 'dsh-continuous-voice-input'/)
})

test('bundle patch is self-contained for speech services and replaces the official optional bundle rows', () => {
  const patch = fs.readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8')
  for (const name of [
    '@deepseek-ai/dsh-experimental-speech-to-text',
    '@deepseek-ai/dsh-experimental-speech-to-text-sensevoice',
    '@deepseek-ai/dsh-speech-to-text-deepseek',
    '@deepseek-ai/dsh-experimental-api-speech-to-text',
  ]) assert.ok(patch.includes(`name: '${name}'`), name)
  for (const id of ['speech-to-text', 'speech-to-text-sensevoice', 'speech-to-text-deepseek', 'api-speech-to-text', 'ui-voice-input']) {
    assert.match(patch, new RegExp(`- id: ${id}\\n  disabled: true`))
  }
  for (const id of ['cvi-speech-to-text', 'cvi-speech-to-text-sensevoice', 'cvi-speech-to-text-deepseek', 'cvi-api-speech-to-text']) {
    assert.match(patch, new RegExp(`- id: ${id}\\n`))
  }
  assert.match(patch, /defaultProvider: auto/)
  assert.match(patch, /autoOrder: \[deepseek-asr, sensevoice-local\]/)
  assert.match(patch, /dataRoot: !!js dshHomePath\('speech-to-text', 'sensevoice'\)/)
  assert.equal(pkg.peerDependencies, undefined, 'host speech packages are supplied by DSH, not installed as peers')
})

test('locales are valid JSON and the metadata files carry aligned feature copy', () => {
  const dir = path.join(root, 'locale')
  const names = fs.readdirSync(dir).filter((name) => name.endsWith('.json'))
  assert.ok(names.includes('zh.json') && names.includes('en.json'))
  for (const name of names) JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'))
  const zh = fs.readFileSync(path.join(dir, 'zh.json'), 'utf8')
  const en = fs.readFileSync(path.join(dir, 'en.json'), 'utf8')
  assert.match(zh, /Ctrl\+D/)
  assert.match(zh, /Enter 确认建议/)
  assert.match(en, /Ctrl\+D/)
  assert.match(en, /Enter accepts the suggestion/)
  assert.match(fs.readFileSync(path.join(root, 'NOTICE.md'), 'utf8'), /dsh-experimental-client-ui-voice-input/)
  assert.match(fs.readFileSync(path.join(root, 'LICENSE'), 'utf8'), /Copyright \(c\) 2026 kan and contributors/)
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'README.md'), 'utf8'), /@local\//)
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'README.en.md'), 'utf8'), /@local\//)
})
