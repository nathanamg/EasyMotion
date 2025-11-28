const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '../dist');
const indexPath = path.join(distDir, 'index.html');
const html = fs.readFileSync(indexPath, 'utf-8');

const scriptTagMatch = html.match(/<script\s+type="module"[^>]*src="\.\/assets\/([^"]+)"[^>]*><\/script>/);
if (!scriptTagMatch) {
  console.error('Could not find built module script tag in dist/index.html');
  process.exit(1);
}

const assetFile = scriptTagMatch[1];
const assetPath = path.join(distDir, 'assets', assetFile);
const jsCode = fs.readFileSync(assetPath, 'utf-8');

let newHtml = html.replace(scriptTagMatch[0], `<script type="module">\n${jsCode}\n</script>`);

newHtml = newHtml.replace(/<script\s+type="importmap">[\s\S]*?<\/script>/, '');

const outPath = path.join(distDir, 'index.single.html');
fs.writeFileSync(outPath, newHtml, 'utf-8');
console.log('Wrote single-file HTML to', outPath);
