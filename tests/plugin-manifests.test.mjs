import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile, readdir, stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const manifests = {
  claude: '.claude-plugin/plugin.json',
  codex: '.codex-plugin/plugin.json',
  antigravity: '.antigravity-plugin/plugin.json',
  npm: 'package.json',
}

async function readJson(relative) {
  return JSON.parse(await readFile(join(ROOT, relative), 'utf8'))
}

test('platform manifests share version and reference root skills without copying', async () => {
  const [claude, codex, antigravity, pkg] = await Promise.all(
    Object.values(manifests).map(readJson),
  )
  assert.equal(claude.name, 'agentforge')
  assert.equal(codex.name, 'agentforge')
  assert.equal(antigravity.name, 'agentforge')
  assert.equal(claude.version, pkg.version)
  assert.equal(codex.version, pkg.version)
  assert.equal(antigravity.version, pkg.version)

  assert.equal(codex.skills, './skills/')
  assert.equal('skills' in antigravity, false, 'Antigravity 默认使用插件根 skills/，不应另列或复制')
  assert.equal(antigravity.$schema, 'https://antigravity.google/schemas/v1/plugin.json')
  assert.equal(antigravity.displayName, 'AgentForge')
  assert.ok(Array.isArray(antigravity.suggestedPrompts) && antigravity.suggestedPrompts.length <= 3)
  assert.ok(Array.isArray(antigravity.keywords) && antigravity.keywords.length > 0)

  for (const dir of ['.claude-plugin', '.codex-plugin', '.antigravity-plugin']) {
    await assert.rejects(stat(join(ROOT, dir, 'skills')), { code: 'ENOENT' }, `${dir} 不应包含技能副本`)
  }
  for (const manifestDir of ['.claude-plugin', '.codex-plugin', '.antigravity-plugin']) {
    if (manifestDir === '.claude-plugin') continue
    const entries = await readdir(join(ROOT, manifestDir))
    assert.deepEqual(entries, ['plugin.json'], `${manifestDir} 只放平台元数据，避免资产分叉`)
  }

  for (const needed of ['.claude-plugin', '.codex-plugin', '.antigravity-plugin']) {
    assert.ok(pkg.files.includes(needed), `npm files 缺少 ${needed}`)
  }

  const skillDirs = (await readdir(join(ROOT, 'skills'), { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_') && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort()
  assert.equal(skillDirs.length, 14)
  for (const name of skillDirs) {
    const text = await readFile(join(ROOT, 'skills', name, 'SKILL.md'), 'utf8')
    assert.match(text, new RegExp(`^name:\\s*${name}\\s*$`, 'm'), `skills/${name}/SKILL.md 的 name 不一致`)
  }
})
