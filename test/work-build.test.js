// Builds a copy of the site in which a case study image is missing: the build must fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');

test('a case study whose image is missing fails the build', (t) => {
  const copy = mkdtempSync(join(tmpdir(), 'work-page-'));
  t.after(() => rmSync(copy, { recursive: true, force: true }));
  for (const entry of ['package.json', 'vite.config.js', 'index.html', 'render', 'src']) {
    cpSync(join(root, entry), join(copy, entry), { recursive: true });
  }
  symlinkSync(join(root, 'node_modules'), join(copy, 'node_modules'));
  rmSync(join(copy, 'src/img/work/shieldview.jpg'));

  const build = spawnSync(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), 'build', '--logLevel', 'error'], {
    cwd: copy,
    encoding: 'utf8',
  });
  assert.notEqual(build.status, 0, 'build succeeded without the image');
  assert.match(build.stdout + build.stderr, /ShieldView AI[\s\S]*shieldview\.jpg/);
});
