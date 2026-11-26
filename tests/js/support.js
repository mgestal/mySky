// Fixtures compartidos para tests JS (node:test, sin dependencias npm).
// Los scripts del proyecto son de navegador (globales en `window`): se cargan en un
// contexto `vm` aislado con un `window` falso que el test puede ampliar con stubs.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const REPO_ROOT = path.resolve(__dirname, '..', '..');

function loadBrowserScript(relPath, extraGlobals = {}) {
  const window = { ...extraGlobals };
  const context = vm.createContext({ window, console, Math, Date, JSON, ...extraGlobals });
  context.window = window;
  const code = fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8');
  vm.runInContext(code, context, { filename: relPath });
  return context;
}

module.exports = { REPO_ROOT, loadBrowserScript };
