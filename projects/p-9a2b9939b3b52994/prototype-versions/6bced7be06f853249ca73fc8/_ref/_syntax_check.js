var fs = require('fs');
var path = require('path');
var dir = path.join(__dirname, '..');
var h = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
var m = h.match(/<script id="prdViewerScript">([\s\S]*?)<\/script>/);
if (!m) { console.log('NO_VIEWER_SCRIPT'); process.exit(1); }
try {
  new Function(m[1]);
  console.log('VIEWER_JS_SYNTAX_OK len=' + m[1].length);
} catch (e) {
  console.log('VIEWER_JS_SYNTAX_ERR: ' + e.message);
  process.exit(1);
}
var all = h.match(/<script>([\s\S]*?)<\/script>/g) || [];
console.log('inline_scripts=' + all.length);
