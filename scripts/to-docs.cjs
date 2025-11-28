const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const docs = path.join(root, 'docs');

if (!fs.existsSync(dist)) {
  console.error('dist folder not found. Run `npm run build` first.');
  process.exit(1);
}

// Clean docs
if (fs.existsSync(docs)) {
  fs.rmSync(docs, { recursive: true, force: true });
}
fs.mkdirSync(docs);

// Copy all dist files to docs
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src)) {
    const srcPath = path.join(src, entry);
    const destPath = path.join(dest, entry);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDir(dist, docs);

// Prefer single-file HTML for local open convenience, but publish normal index.html
// We keep both: index.html (standard) and index.single.html (optional)
console.log('Copied dist -> docs. Ready for GitHub Pages on docs/');
