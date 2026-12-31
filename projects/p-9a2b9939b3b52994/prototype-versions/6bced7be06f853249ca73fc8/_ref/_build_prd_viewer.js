/* 把 PRD.md + 生成prd 技能模板合入 index.html（幂等：有标记则原位替换）
   用法：node _ref/_build_prd_viewer.js */
var fs = require('fs');
var path = require('path');

var ROOT = path.join(__dirname, '..');
var HTML = path.join(ROOT, 'index.html');
var MD = path.join(ROOT, 'PRD.md');
var TPL = 'C:/Users/Kang/.qoder/skills/生成prd/templates/';

var html = fs.readFileSync(HTML, 'utf8');
var md = fs.readFileSync(MD, 'utf8');

/* ---------- 1. 解析 PRD.md ---------- */
function parseMd(text) {
  var lines = text.replace(/\r\n/g, '\n').split('\n');
  var groups = [];
  var sections = [];
  var cur = null;
  lines.forEach(function (line) {
    var gm = /^#\s+(.+?)（([A-Z]{2,4})）\s*$/.exec(line);
    if (gm) { groups.push({ key: gm[2], name: gm[1] }); cur = null; return; }
    var sm = /^##\s+([A-Z]{2,4}-\d{2})[\s　]+(.+?)\s*$/.exec(line);
    if (sm) { cur = { id: sm[1], prefix: sm[1].split('-')[0], title: sm[2], body: [] }; sections.push(cur); return; }
    if (/^#\s+/.test(line)) { cur = null; return; }     // 其他一级标题（验收场景）结束当前章
    if (cur) cur.body.push(line);
  });
  sections.forEach(function (s) {
    var b = s.body;
    while (b.length && (/^\s*$/.test(b[0]) || /^---\s*$/.test(b[0]))) b.shift();
    while (b.length && (/^\s*$/.test(b[b.length - 1]) || /^---\s*$/.test(b[b.length - 1]))) b.pop();
    s.group = s.prefix;
    delete s.prefix;
  });
  return { groups: groups, sections: sections };
}

var parsed = parseMd(md);

// 只保留确实挂有章节的分组（排除文档标题后的（PRD）与（AC）验收表）
var usedGroups = {};
parsed.sections.forEach(function (s) { usedGroups[s.group] = true; });
parsed.groups = parsed.groups.filter(function (g) { return usedGroups[g.key]; });

function sq(s) {
  return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
}

function jsLines(arr) {
  return arr.map(function (l) {
    return '                ' + sq(l);
  }).join(',\n');
}

var dataBlock = '    var PRD_GROUPS = [\n' +
  parsed.groups.map(function (g) {
    return '        { key: ' + sq(g.key) + ', name: ' + sq(g.name) + ' }';
  }).join(',\n') + '\n    ];\n\n' +
  '    var PRD_SECTIONS = [\n' +
  parsed.sections.map(function (s) {
    return '        {\n' +
      '            id: ' + sq(s.id) + ', group: ' + sq(s.group) + ', title: ' + sq(s.title) + ',\n' +
      '            body: [\n' + jsLines(s.body) + '\n            ].join(\'\\n\')\n' +
      '        }';
  }).join(',\n') + '\n    ];\n\n';

/* ---------- 2. 读取模板并定制 ---------- */
var css = fs.readFileSync(TPL + 'viewer.css', 'utf8')
  .replace(/#4f6ef7/g, '#004fff')
  .replace(/rgba\(79,\s*110,\s*247/g, 'rgba(0, 79, 255')
  .replace(/#6a5cf0/g, '#2f6bff');

var dom = fs.readFileSync(TPL + 'viewer-dom.html', 'utf8')
  .replace('项目名 · v1.0', '作文智批题卡设置 · v1.0');

var js = fs.readFileSync(TPL + 'viewer.js', 'utf8');

function setVar(src, name, value) {
  var re = new RegExp('(var ' + name + ' = )[^;]*;');
  if (!re.test(src)) throw new Error('未找到配置项 ' + name);
  return src.replace(re, '$1' + value + ';');
}

js = setVar(js, 'PRD_STORAGE_KEY', "'zwTkPrdOverrides_v1'");
js = setVar(js, 'PRD_APP_NAME', "'作文智批题卡设置'");
js = setVar(js, 'PRD_HOME_SECTION', "'SH-01'");
js = setVar(js, 'PRD_EXPORT_NAME', "'作文智批题卡设置-PRD'");
js = setVar(js, 'PRD_DRAWER_WIDTH_KEY', "'zwTkPrdWidth_v1'");
js = setVar(js, 'PRD_FAB_POS_KEY', "'zwTkPrdFabPos_v1'");
js = setVar(js, 'PRD_BADGE_POS_KEY', "'zwTkPrdBadgePos_v1'");
js = setVar(js, 'PRD_STRUCT_KEY', "'zwTkPrdStruct_v1'");
js = setVar(js, 'PRD_VIEW_MODE', "'demo'");
js = setVar(js, 'PRD_MODE_KEY', "'zwTkPrdMode_v1'");
js = setVar(js, 'PRD_MODE_SWITCH', 'true');

var ov = "        return !!document.querySelector('.modal-overlay.show, .modal.show, .drawer.open:not(#prdDrawer)');";
if (js.indexOf(ov) === -1) throw new Error('未找到 prdAnyOverlayOpen 选择器行');
js = js.replace(ov, "        return !!document.querySelector('#batchModal.open, #reviewDrawer.open');");

var dBegin = js.indexOf('    var PRD_GROUPS = [');
var dEnd = js.indexOf('    /* ---------- 以下为通用逻辑，无需修改 ---------- */');
if (dBegin === -1 || dEnd === -1) throw new Error('未找到数据区边界');
js = js.slice(0, dBegin) + dataBlock + js.slice(dEnd);

/* ---------- 3. 注入 index.html ---------- */
var CSS_START = '/* ==== PRD-VIEWER-CSS-START ==== */';
var CSS_END = '/* ==== PRD-VIEWER-CSS-END ==== */';
var DOM_START = '<!-- ==== PRD-VIEWER-START ==== -->';
var DOM_END = '<!-- ==== PRD-VIEWER-END ==== -->';

var cssBlock = CSS_START + '\n' + css + '\n' + CSS_END + '\n';
var domBlock = DOM_START + '\n' + dom + '\n<script id="prdViewerScript">\n' + js + '\n</script>\n' + DOM_END + '\n';

// 标记串含 * / 等正则元字符，必须整体转义
function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

if (html.indexOf(CSS_START) !== -1) {
  // 容忍 CRLF：旧块结尾可能是 END + \r\n
  html = html.replace(new RegExp(escRe(CSS_START) + '[\\s\\S]*?' + escRe(CSS_END) + '\\r?\\n?'), function () { return cssBlock; });
} else {
  var i = html.lastIndexOf('</style>');
  if (i === -1) throw new Error('未找到 </style>');
  html = html.slice(0, i) + cssBlock + html.slice(i);
}

if (html.indexOf(DOM_START) !== -1) {
  html = html.replace(new RegExp(escRe(DOM_START) + '[\\s\\S]*?' + escRe(DOM_END) + '\\r?\\n?'), function () { return domBlock; });
} else {
  var j = html.lastIndexOf('</body>');
  if (j === -1) throw new Error('未找到 </body>');
  html = html.slice(0, j) + domBlock + html.slice(j);
}

fs.writeFileSync(HTML, html, 'utf8');
console.log('OK groups=' + parsed.groups.length + ' sections=' + parsed.sections.length +
  ' ids=' + parsed.sections.map(function (s) { return s.id; }).join(','));
