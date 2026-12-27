// Reads what an installer drew in a terminal.
import assert from 'node:assert/strict';

// What is on the screen after all of that was drawn: as much of a terminal as the installer uses.
export function screen(raw) {
  const rows = [''];
  let x = 0;
  let y = 0;
  for (const [, count, command, control, text] of raw.matchAll(/\x1b\[([?\d;]*)([A-Za-z])|([\r\n])|([^\x1b\r\n]+)/g)) {
    const n = Number(count || 1);
    if (text) {
      rows[y] = rows[y].padEnd(x).slice(0, x) + text + rows[y].slice(x + text.length);
      x += text.length;
    } else if (control === '\r') x = 0;
    else if (control === '\n') { y += 1; rows[y] ??= ''; }
    else if (command === 'A') y = Math.max(0, y - n);
    else if (command === 'B') y = Math.min(rows.length - 1, y + n);
    else if (command === 'C') x += n;
    else if (command === 'K' || command === 'J') { rows[y] = rows[y].slice(0, x); if (command === 'J') rows.length = y + 1; }
    else assert.ok(command === 'm' || (command === 'h' || command === 'l') && count === '?25', `the terminal here does not know ${count}${command}`);
  }
  return rows.map((row) => row.trimEnd());
}

// How often something is there.
export const count = (rows, part) => rows.join('\n').split(part).length - 1;
