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
  assert.ok(pkg.peerDependencies['@deepseek-ai/dsh-experimental-voice-input-bundle'])
  assert.ok(pkg.files.includes('client.js'))
  assert.ok(pkg.files.includes('LICENSE'))
  assert.ok(pkg.files.includes('LICENSES'))
  assert.equal(pkg.scripts.build, 'node scripts/build.mjs')
  assert.match(pkg.scripts.test, /build\.mjs --check/)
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
})
