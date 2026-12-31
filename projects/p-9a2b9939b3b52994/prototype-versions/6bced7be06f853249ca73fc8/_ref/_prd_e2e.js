/* PRD 查看器接入实测：node _ref/_prd_e2e.js */
var path = require('path');
var puppeteer = require('puppeteer');

var URL = 'file:///' + path.join(__dirname, '..', 'index.html').replace(/\\/g, '/');
var OUT = path.join(__dirname, '..', '_ref');
var fails = [];
function ok(cond, msg) {
  console.log((cond ? 'PASS ' : 'FAIL ') + msg);
  if (!cond) fails.push(msg);
}

(async function () {
  var browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--allow-file-access-from-files', '--window-size=1600,1000']
  });
  var page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });
  var errs = [];
  page.on('pageerror', function (e) { errs.push('pageerror: ' + e.message); });
  page.on('console', function (m) { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await page.evaluateOnNewDocument(function () { try { localStorage.clear(); } catch (e) {} });
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForSelector('#prdFab');

  /* 1. 初始态：演示版、抽屉关闭、无 dock */
  var init = await page.evaluate(function () {
    return {
      dock: document.documentElement.classList.contains('prd-dock'),
      open: document.getElementById('prdDrawer').classList.contains('open'),
      fab: (function () { var r = document.getElementById('prdFab').getBoundingClientRect(); return r.width > 0 && r.height > 0; })(),
      modeBtn: !!document.getElementById('prdModeBtn'),
      bodyMr: getComputedStyle(document.body).marginRight
    };
  });
  ok(!init.dock, '初始为演示版：html 无 prd-dock');
  ok(!init.open, '初始抽屉关闭');
  ok(init.fab, '#prdFab 可见');
  ok(init.modeBtn, '版式切换胶囊存在（两版可切换）');
  ok(init.bodyMr === '0px', '演示版不占位：body margin-right=' + init.bodyMr);

  /* 2. 打开审校抽屉后点抽屉头部徽章 SH-01：查看器打开且不打断原型 */
  await page.click('a.link[data-entry="continuation"]');
  await new Promise(function (r) { setTimeout(r, 600); });
  await page.evaluate(function () { document.querySelector('.drawer-header .prd-badge').click(); });
  await new Promise(function (r) { setTimeout(r, 400); });
  var afterBadge = await page.evaluate(function () {
    var toc = document.querySelectorAll('#prdToc .prd-toc-item');
    var gnames = Array.prototype.map.call(document.querySelectorAll('#prdToc .prd-toc-gname'), function (el) { return el.innerText.trim(); });
    return {
      open: document.getElementById('prdDrawer').classList.contains('open'),
      review: document.getElementById('reviewDrawer').classList.contains('open'),
      tocCount: toc.length,
      gnames: gnames,
      hometext: (document.querySelector('#prdToc .prd-toc-item.active') || { innerText: '' }).innerText.slice(0, 30),
      tocText: document.getElementById('prdToc').innerText.replace(/\s+/g, ' ').slice(0, 200)
    };
  });
  ok(afterBadge.open && afterBadge.review, '点徽章开查看器且不关闭审校抽屉');
  ok(afterBadge.tocCount === 7, '目录 7 章，实际 ' + afterBadge.tocCount + ' | ' + afterBadge.tocText);
  ok(afterBadge.gnames.length === 1 && afterBadge.gnames[0].indexOf('题目录入审校抽屉') !== -1, '仅一个分组「题目录入审校抽屉」：' + afterBadge.gnames.join(' / '));
  ok(afterBadge.hometext.indexOf('SH-01') !== -1, '首页定位 SH-01：' + afterBadge.hometext.replace(/\s+/g, ' '));

  /* 3. 章节正文渲染：表格 / 标记 / 无裸 Markdown */
  var render = await page.evaluate(function () {
    var c = document.getElementById('prdContent');
    return {
      tables: c.querySelectorAll('table').length,
      bold: c.querySelectorAll('strong').length,
      hasHiddenMark: c.querySelectorAll('.prd-hidden-tag').length > 0,
      hasDemoMark: c.querySelectorAll('.prd-demo-tag').length > 0,
      rawStars: /\*\*/.test(c.innerText),
      rawPipe: /\|\s*---/.test(c.innerText)
    };
  });
  ok(render.tables > 0, '正文渲染出表格 ' + render.tables + ' 个');
  ok(render.bold > 0, '正文渲染出加粗 ' + render.bold + ' 处');
  ok(render.hasHiddenMark && render.hasDemoMark, '【隐藏】/【演示】标记渲染为标签');
  ok(!render.rawStars && !render.rawPipe, '无裸 Markdown 残字');

  /* 4. 目录点 SH-05 定位 */
  await page.evaluate(function () {
    var el = document.querySelector('#prdToc .prd-toc-item[data-sec="SH-05"]');
    if (el) el.click();
  });
  await new Promise(function (r) { setTimeout(r, 500); });
  var loc = await page.evaluate(function () {
    var el = document.getElementById('prd-sec-SH-05');
    if (!el) return { found: false };
    var r = el.getBoundingClientRect(), cr = document.getElementById('prdContent').getBoundingClientRect();
    return { found: true, inView: r.top >= cr.top - 80 && r.top < cr.bottom, text: el.innerText.slice(0, 60).replace(/\s+/g, ' ') };
  });
  ok(loc.found && loc.inView, '目录定位 SH-05 成功：' + (loc.text || ''));

  /* 5. 搜索 */
  await page.type('#prdSearch', '三档判定');
  await new Promise(function (r) { setTimeout(r, 500); });
  var sr = await page.evaluate(function () {
    var res = document.getElementById('prdSearchRes');
    return { hidden: res.hidden, n: res.querySelectorAll('.prd-res-item').length, txt: res.innerText.replace(/\s+/g, ' ').slice(0, 120) };
  });
  ok(!sr.hidden && sr.n > 0, '搜索有结果：' + sr.txt);
  await page.evaluate(function () { var b = document.getElementById('prdSearchClear'); if (b) b.click(); });

  /* 6. 章节编辑（标题改写并还原） */
  var editOk = await page.evaluate(function () {
    var el = document.getElementById('prd-sec-SH-05');
    var t = el && el.querySelector('.prd-sec-t');
    return !!t && t.innerText.trim().indexOf('应用文内容要点') === 0;
  });
  ok(editOk, '章节标题节点存在（可增删改目录的锚点）');

  /* 7. 切开发版：页面让位 */
  await page.click('#prdModeBtn');
  await new Promise(function (r) { setTimeout(r, 700); });
  var dev = await page.evaluate(function () {
    return {
      dock: document.documentElement.classList.contains('prd-dock'),
      bw: getComputedStyle(document.documentElement).getPropertyValue('--prd-dock-w').trim(),
      bom: document.body.style.marginRight,
      shrink: getComputedStyle(document.getElementById('reviewDrawer')).right,
      helpRight: getComputedStyle(document.querySelector('.help-ball')).right,
    };
  });
  ok(dev.dock && dev.bw, '开发版：html.prd-dock + --prd-dock-w=' + dev.bw);
  ok(parseFloat(dev.bom) > 100, '开发版 body 让位 margin-right=' + dev.bom);
  ok(parseFloat(dev.shrink) > 100, '开发版 .prd-dock-shrink 让位：审校抽屉 right=' + dev.shrink + ' 帮助球 right=' + dev.helpRight);
  await page.screenshot({ path: path.join(OUT, '_shot_dev.png') });

  /* 8. 切回演示版 + 关抽屉 */
  await page.click('#prdModeBtn');
  await new Promise(function (r) { setTimeout(r, 700); });
  var back = await page.evaluate(function () {
    return { dock: document.documentElement.classList.contains('prd-dock'), bom: document.body.style.marginRight };
  });
  ok(!back.dock && (parseFloat(back.bom || '0') === 0), '切回演示版：无 dock、body 无让位');
  await page.click('#prdClose');
  await new Promise(function (r) { setTimeout(r, 400); });

  /* 9. 审校抽屉仍开着：徽章不裁剪、rubric-panel 视觉位置 */
  var lay = await page.evaluate(function () {
    var rp = document.getElementById('rubricPanel');
    var ch = document.getElementById('criteriaHeader');
    var cs = getComputedStyle(rp);
    var rpr = rp.getBoundingClientRect();
    var b1 = ch.querySelector('.prd-badge').getBoundingClientRect();
    var chr = ch.getBoundingClientRect();
    var b2 = document.querySelector('.drawer-header .prd-badge');
    var r2 = b2.getBoundingClientRect(), dr = document.querySelector('.drawer-header').getBoundingClientRect();
    var secs = ['rsContSection', 'rsPointSection', 'rsYuwenSection'].map(function (id) {
      var sec = document.getElementById(id);
      if (sec.hidden) return { id: id, hidden: true };
      var b = sec.querySelector(':scope > .prd-badge').getBoundingClientRect();
      return { id: id, hidden: false, rect: b, inside: b.top >= rpr.top && b.top >= 0, vis: visible(b) };
    });
    /* 徽章中心点是否真的可见（未被裁剪/遮挡） */
    function visible(r) {
      var el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!el && el.classList && el.classList.contains('prd-badge');
    }
    return {
      padTop: cs.paddingTop, marTop: cs.marginTop,
      chTop: Math.round(chr.top), rpTop: Math.round(rpr.top),
      badgeMain: visible(b1),
      badgeDrawer: visible(r2) && r2.top >= 0 && r2.right <= window.innerWidth + 1,
      secs: secs
    };
  });
  var shown = lay.secs.filter(function (s) { return !s.hidden; });
  ok(lay.padTop === '12px' && lay.marTop === '-12px', 'rubric-panel 垫负边距：' + lay.padTop + ' / ' + lay.marTop);
  ok(lay.badgeMain, '评分标准标题行徽章可见（未被裁剪/遮挡）');
  ok(lay.badgeDrawer, '抽屉头部徽章可见未被裁剪');
  ok(shown.length === 1 && shown[0].inside && shown[0].vis, '当前题型评分标准面板首徽章未被滚动容器裁剪：' + JSON.stringify(shown));
  await page.screenshot({ path: path.join(OUT, '_shot_demo_drawer.png') });

  /* 10. 抽屉内点评分标准徽章：查看器打开、原型交互不受影响 */
  await page.evaluate(function () { document.querySelector('#rsContSection > .prd-badge').click(); });
  await new Promise(function (r) { setTimeout(r, 400); });
  var inDrawer = await page.evaluate(function () {
    return { prdOpen: document.getElementById('prdDrawer').classList.contains('open'), review: document.getElementById('reviewDrawer').classList.contains('open') };
  });
  ok(inDrawer.prdOpen && inDrawer.review, '抽屉内点徽章：查看器打开且审校抽屉未被关闭');

  /* 11. 原型交互回归：应用文要点编辑仍正常 */
  await page.click('#prdClose');
  await new Promise(function (r) { setTimeout(r, 300); });
  await page.click('.drawer-header .drawer-close');
  await new Promise(function (r) { setTimeout(r, 400); });
  await page.click('a.link[data-entry="practical"]');
  await new Promise(function (r) { setTimeout(r, 500); });
  var point = await page.evaluate(function () {
    var before = document.querySelectorAll('#rubricPoints .rs-point').length;
    var addBtn = document.getElementById('addPointBtn');
    if (addBtn) addBtn.click();
    var after = document.querySelectorAll('#rubricPoints .rs-point').length;
    return { before: before, after: after, scoreInputs: document.querySelectorAll('#rsPointSection .rs-score').length };
  });
  ok(point.after === point.before + 1, '应用文新增内容点正常：' + point.before + ' → ' + point.after);

  ok(errs.length === 0, '控制台零报错' + (errs.length ? ' | ' + errs.join(' ; ') : ''));
  await page.screenshot({ path: path.join(OUT, '_shot_point.png') });

  await browser.close();
  console.log(fails.length ? 'RESULT FAIL x' + fails.length + '\n' + fails.join('\n') : 'RESULT ALL PASS');
  process.exit(fails.length ? 1 : 0);
})();
