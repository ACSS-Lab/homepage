// Points git at the hooks kept in .githooks/. Runs as the "prepare" script, so `npm install`
// and `npm ci` turn the hooks on in every clone without a manual step.
// It never fails an install: outside a git checkout (a downloaded archive) or without git
// on the PATH there is nothing to set up.

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const HOOKS_DIR = '.githooks';

// Only when this folder is itself the checkout, so a copy nested in another repository
// does not change that repository's settings. In a linked worktree .git is a file.
if (existsSync(join(root, '.git'))) {
  try {
    execFileSync('git', ['config', 'core.hooksPath', HOOKS_DIR], { cwd: root, stdio: 'ignore' });
  } catch {
    // No usable git: commits cannot happen here either, so the hook is not needed.
  }
}
