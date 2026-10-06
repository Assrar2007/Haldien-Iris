import fs from 'fs';
import path from 'path';

const BANNED_TERMS = [
  'Apple',
  'MacBook',
  'macOS',
  'iPhone',
  'Liquid Retina',
  'Neural Engine',
  'Think different',
  'M5',
  'Space Black',
];

function checkDir(dir) {
  let violations = [];
  if (!fs.existsSync(dir)) return violations;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      violations = violations.concat(checkDir(fullPath));
    } else if (entry.isFile() && /\.(tsx?|jsx?|css|html|json)$/.test(entry.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const term of BANNED_TERMS) {
        const regex = new RegExp(`\\b${term}\\b`, 'i');
        if (regex.test(content)) {
          violations.push({ file: fullPath, term });
        }
      }
    }
  }
  return violations;
}

const violations = [
  ...checkDir(path.resolve('src')),
  ...checkDir(path.resolve('public')),
];

if (violations.length > 0) {
  console.error('Originality scan FAILED! Banned terms detected:');
  violations.forEach((v) => console.error(`- ${v.file}: "${v.term}"`));
  process.exit(1);
} else {
  console.log('Originality scan PASSED: 0 banned terms found in src/ and public/.');
}
