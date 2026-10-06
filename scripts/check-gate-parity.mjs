import fs from 'fs';
import path from 'path';

const CANONICAL_GATE = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

const hookFile = fs.readFileSync(path.resolve('src/hooks/useSceneGate.ts'), 'utf8');
const motionFile = fs.readFileSync(path.resolve('src/lib/motion/gate.ts'), 'utf8');

let failed = false;

if (!hookFile.includes(CANONICAL_GATE)) {
  console.error('Parity check FAILED: src/hooks/useSceneGate.ts does not match CANONICAL_GATE');
  failed = true;
}

if (!motionFile.includes(CANONICAL_GATE)) {
  console.error('Parity check FAILED: src/lib/motion/gate.ts does not match CANONICAL_GATE');
  failed = true;
}

if (failed) {
  process.exit(1);
} else {
  console.log('Gate parity check PASSED: SCENE_MQ definition matches exactly across hooks and motion lib.');
}
