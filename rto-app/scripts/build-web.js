// Builds ./www: fully offline copy of the game (local Tailwind CSS, Three.js, fonts)
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const root = path.join(__dirname, '..'), www = path.join(root, 'www');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'fonts'), { recursive: true });
execSync(`npx tailwindcss -c tailwind.config.js -i src/tw.css -o www/tailwind.css --minify`, { cwd: root, stdio: 'inherit' });
fs.copyFileSync(path.join(root, 'node_modules/three/build/three.min.js'), path.join(www, 'three.min.js'));
const faces = [];
for (const [pkg, fam, ws] of [['inter','Inter',[400,500,600,700,800]],['jetbrains-mono','JetBrains Mono',[500,700]]]) {
  for (const w of ws) {
    const f = `${pkg}-latin-${w}-normal.woff2`;
    fs.copyFileSync(path.join(root, `node_modules/@fontsource/${pkg}/files/${f}`), path.join(www, 'fonts', f));
    faces.push(`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;font-display:swap;src:url(fonts/${f}) format('woff2');}`);
  }
}
fs.writeFileSync(path.join(www, 'fonts.css'), faces.join('\n'));
let html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');
html = html
  .replace(/<script src="https:\/\/cdn\.tailwindcss\.com[^"]*"><\/script>/, '<link rel="stylesheet" href="tailwind.css" />')
  .replace(/<script src="https:\/\/cdnjs[^"]*three[^"]*"><\/script>/, '<script src="three.min.js"></script>')
  .replace(/<link rel="preconnect"[^>]*>\s*/g, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts.css" />');
if (/https?:\/\/(cdn|fonts)/.test(html.split('<body')[0])) throw new Error('external reference left in <head>');
fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('www built');
