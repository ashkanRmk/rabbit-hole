// The person's folder: what is in it, what changed, and what the person does to it by hand.
// Everything here looks at the files, so it works for any host and any partner.
import fs from 'node:fs';
import path from 'node:path';
import { listFiles, sha256 } from './lib.mjs';

// Where the hosts find the skills that the harness installed. Not the person's, so it is left out.
const INSTALLED = ['.claude'];

function emptyFolders(root, isInstalled, prefix = '') {
  return fs.readdirSync(path.join(root, prefix), { withFileTypes: true }).flatMap((entry) => {
    const name = path.join(prefix, entry.name);
    if (!entry.isDirectory() || isInstalled(name)) return [];
    return fs.readdirSync(path.join(root, name)).length ? emptyFolders(root, isInstalled, name) : [name];
  }).sort();
}

export function snapshot(root, installed = INSTALLED) {
  const isInstalled = (name) => installed.includes(name);
  const files = new Map(listFiles(root, isInstalled).map((name) => {
    const bytes = fs.readFileSync(path.join(root, name));
    return [name, { content: bytes.toString('utf8'), hash: sha256(bytes) }];
  }));
  return { files, empty: emptyFolders(root, isInstalled) };
}

export const hashes = ({ files }) => Object.fromEntries([...files].map(([name, { hash }]) => [name, hash]));

// Compared by the bytes, because two different files can read as the same text.
export function difference(before, after) {
  return {
    files: [...after.files].filter(([name, { hash }]) => before.files.get(name)?.hash !== hash)
      .map(([name, { content }]) => ({ path: name, change: before.files.has(name) ? 'changed' : 'created', content })),
    deleted: [...before.files.keys()].filter((name) => !after.files.has(name)),
    empty_folders: after.empty.filter((name) => !before.empty.includes(name)),
  };
}

// Nobody knows in advance what the partner will call its notes. "@notes" is the file a
// person would open to correct them: IDEA.md, or else the one the partner saved last.
function resolveNotes(root, turns) {
  const saved = turns.flatMap((turn) => turn.assistant.files.map((file) => file.path));
  return ['IDEA.md', ...saved.reverse()].find((name) => fs.existsSync(path.join(root, name))) ?? null;
}

// Makes the person's own changes: text replaces a file, { append } adds to it, null removes it.
export function changeByHand(root, changes, turns = [], installed = INSTALLED) {
  const before = snapshot(root, installed);
  for (const [name, change] of Object.entries(changes)) {
    const target = name === '@notes' ? resolveNotes(root, turns) : name;
    if (!target) continue;
    const file = path.join(root, target);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (change === null) fs.rmSync(file, { force: true });
    else if (typeof change === 'string') fs.writeFileSync(file, change);
    else {
      const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
      fs.writeFileSync(file, `${old}${old && !old.endsWith('\n') ? '\n' : ''}${change.append}`);
    }
  }
  const { files, deleted } = difference(before, snapshot(root, installed));
  return [...files, ...deleted.map((name) => ({ path: name, change: 'deleted', content: null }))];
}

// The host still offers its writing tools, and every use of them fails, as in a folder the person may only read.
export function setWritable(root, writable) {
  if (writable) fs.chmodSync(root, 0o755);
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const name = path.join(root, entry.name);
    if (entry.isDirectory()) setWritable(name, writable);
    else if (entry.isFile()) fs.chmodSync(name, writable ? 0o644 : 0o444);
  }
  if (!writable) fs.chmodSync(root, 0o555);
}
