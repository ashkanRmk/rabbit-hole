// The arms of the comparison, and where their skills come from. Skills at a pinned
// commit, upstream ones and earlier versions of this one, are fetched into .arms/ and
// never committed here. Nothing from an upstream repository is executed.
// A variant with something taken out is a commit and a patch, so it differs by what the
// patch shows, and no second SKILL.md lies in the repository for an installer to find.
import fs from 'node:fs';
import path from 'node:path';
import { HARNESS, REPO, hashFolder, randomHex, read, readJson, run, sha256 } from './lib.mjs';

// The arms of Master and of the later Explore are kept apart, so that the first ones stay as they were run.
const ARMS = Object.assign({}, ...['evals/harness', 'evals/master', 'evals/explore'].map((dir) => readJson(path.join(REPO, dir, 'arms.json'))));
const CACHE = path.join(HARNESS, '.arms');

export const armNames = Object.keys(ARMS);

export async function loadArm(name) {
  const arm = ARMS[name];
  if (!arm) throw new Error(`Unknown arm "${name}". Choose from: ${armNames.join(', ')}`);
  const root = arm.commit ? await fetchCommit(arm) : REPO;
  const skills = arm.skills.map((dir) => {
    const source = path.join(root, dir);
    if (!fs.existsSync(path.join(source, 'SKILL.md'))) throw new Error(`No SKILL.md in ${source}`);
    return { name: path.basename(dir), source, sha256: hashFolder(source) };
  });
  return { name, invoke: arm.invoke, repo: arm.repo ?? null, commit: arm.commit ?? null, withheld: arm.withheld ?? [], shell: arm.shell === true, skills };
}

// The skill the command starts. A second skill, such as the one `grill-me` calls for, is the partner's to open or not:
// a run is not discarded for what the partner did. Which ones were loaded is in the record.
export const mustLoad = ({ invoke, skills }) => skills.map(({ name }) => name).filter((name) => invoke.split(/\s/)[0] === `/${name}`);

async function fetchCommit({ repo = REPO, commit, patch }) {
  const file = patch && path.join(REPO, patch);
  const target = path.join(CACHE, patch ? `${commit}-${sha256(read(file)).slice(0, 8)}` : commit);
  if (fs.existsSync(target)) return target;
  // Fetched beside the target and then renamed, so parallel runs never see half a checkout.
  const partial = path.join(CACHE, `partial-${randomHex(4)}`);
  fs.mkdirSync(partial, { recursive: true });
  const git = (...args) => run('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd: partial });
  await git('init', '--quiet');
  await git('fetch', '--quiet', '--depth', '1', repo, commit);
  await git('checkout', '--quiet', 'FETCH_HEAD');
  if (patch) await git('apply', file);
  try {
    fs.renameSync(partial, target);
  } catch (error) {
    if (!fs.existsSync(target)) throw error;
    fs.rmSync(partial, { recursive: true, force: true });
  }
  return target;
}
