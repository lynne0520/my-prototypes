/* 续写段首句 1~2 句灵活增删实测：node _ref/_verify_openings.js */
var path = require('path');
var puppeteer = require('puppeteer');
var URL = 'file:///' + path.join(__dirname, '..', 'index.html').replace(/\\/g, '/');
var OUT = path.join(__dirname, '..', '_ref');
var fails = [];
function ok(c, m) { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails.push(m); }

(async function () {
  var browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--allow-file-access-from-files'] });
  var page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });
  var errs = [];
  page.on('pageerror', function (e) { errs.push('pageerror: ' + e.message); });
  page.on('console', function (m) { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await page.evaluateOnNewDocument(function () { try { localStorage.clear(); } catch (e) {} });
  await page.goto(URL, { waitUntil: 'load' });
  await page.click('a.link[data-entry="continuation"]');
  await new Promise(function (r) { setTimeout(r, 600); });

  var state = function () {
    return page.evaluate(function () {
      function rows() {
        return Array.prototype.map.call(document.querySelectorAll('#openingList .rs-opening-row'), function (row) {
          var lab = row.querySelector('label');
          var ta = row.querySelector('textarea');
          var del = row.querySelector('.rs-open-del');
          return { label: lab ? lab.innerText.trim() : '', value: ta ? ta.value : '', delDisabled: del ? del.disabled : null, delTitle: del ? del.title : '' };
        });
      }
      var add = document.getElementById('addOpeningBtn');
      var focused = document.activeElement && document.activeElement.getAttribute ? document.activeElement.getAttribute('data-open-index') : null;
      return { rows: rows(), addDisabled: add.disabled, addTitle: add.title, focusedOpen: focused };
    });
  };

  /* 1. 初始：六项固定字段 + 两句段首句 */
  var s0 = await page.evaluate(function () {
    var fields = Array.prototype.map.call(document.querySelectorAll('#continuationGrid .rs-cont-field label'), function (l) { return l.innerText.trim(); });
    return { fields: fields };
  });
  ok(s0.fields.length === 6 && s0.fields.join('/') === '主要人物/核心冲突/情感基调/关键意象/词汇/题材要素/因果锚点'.replace('关键意象/词汇', '关键意象/词汇'), '固定结构字段 6 项：' + s0.fields.join(' / '));
  ok(s0.fields.join('/').indexOf('段首句') === -1, '固定区不再含段首句字段');
  var st = await state();
  ok(st.rows.length === 2, '默认 2 句段首句');
  ok(st.rows[0].label === '段首句1' && st.rows[1].label === '段首句2', '标签为 段首句1 / 段首句2');
  ok(st.rows[0].value === 'Sally started daydreaming about joining other school clubs.' && st.rows[1].value.indexOf('Recalling her mother') === 0, '默认文案回填正确');
  ok(st.addDisabled === true && st.addTitle.indexOf('最多两句') !== -1, '2 条时「+ 添加段首句」置灰并提示：' + st.addTitle);
  ok(st.rows[0].delDisabled === false, '2 条时删除按钮可用');
  await page.evaluate(function () { document.querySelector('#rubricPanel').scrollTop = 99999; });
  await new Promise(function (r) { setTimeout(r, 200); });
  await page.screenshot({ path: path.join(OUT, '_shot_opening_2.png') });

  /* 2. 改第 1 句 → 删第 2 句：写入保留、标签剩 1 条、按钮态翻转 */
  await page.evaluate(function () {
    var ta = document.querySelector('#openingList textarea[data-open-index="0"]');
    ta.value = 'AAA-EDITED';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.click('#openingList .rs-opening-row:nth-child(2) .rs-open-del');
  await new Promise(function (r) { setTimeout(r, 200); });
  st = await state();
  ok(st.rows.length === 1, '删除后只剩 1 句：' + st.rows.map(function (x) { return x.label; }).join(','));
  ok(st.rows[0].label === '段首句1' && st.rows[0].value === 'AAA-EDITED', '删后重排标签为段首句1且改动保留：' + st.rows[0].value);
  ok(st.rows[0].delDisabled === true && st.rows[0].delTitle.indexOf('至少保留') !== -1, '仅 1 句时删除按钮置灰：' + st.rows[0].delTitle);
  ok(st.addDisabled === false && st.addTitle.indexOf('第二段') !== -1, '仅 1 句时「+ 添加段首句」可用：' + st.addTitle);
  /* 置灰的 × 再点也删不掉 */
  await page.evaluate(function () { document.querySelector('#openingList .rs-open-del').click(); });
  await new Promise(function (r) { setTimeout(r, 150); });
  st = await state();
  ok(st.rows.length === 1, '置灰删除按钮点击无效，仍为 1 句');
  await page.screenshot({ path: path.join(OUT, '_shot_opening_1.png') });

  /* 3. 添加段首句：追加空白、获焦、按钮再次置灰 */
  await page.click('#addOpeningBtn');
  await new Promise(function (r) { setTimeout(r, 200); });
  st = await state();
  ok(st.rows.length === 2 && st.rows[1].label === '段首句2' && st.rows[1].value === '', '添加后出现空白段首句2');
  ok(st.focusedOpen === '1', '新段首句文本框获焦：data-open-index=' + st.focusedOpen);
  ok(st.addDisabled === true, '回到 2 句后添加按钮再次置灰');

  /* 4. 删第 1 句：原第 2 句变段首句1 */
  await page.evaluate(function () {
    var ta = document.querySelector('#openingList textarea[data-open-index="1"]');
    ta.value = 'BBB-SECOND';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.click('#openingList .rs-opening-row:nth-child(1) .rs-open-del');
  await new Promise(function (r) { setTimeout(r, 200); });
  st = await state();
  ok(st.rows.length === 1 && st.rows[0].label === '段首句1' && st.rows[0].value === 'BBB-SECOND', '删第1句后原第2句顺延为段首句1：' + st.rows[0].label + '=' + st.rows[0].value);

  /* 5. 重新生成：恢复两句默认 + 提示 */
  await page.click('#regenBtn');
  await new Promise(function (r) { setTimeout(r, 300); });
  st = await state();
  var toast = await page.evaluate(function () { var t = document.getElementById('toastText'); return t ? t.textContent : ''; });
  ok(st.rows.length === 2 && st.rows[0].value.indexOf('Sally started daydreaming') === 0 && st.rows[1].value.indexOf('Recalling her mother') === 0, '重新生成恢复默认两句段首句');
  ok(toast.indexOf('已按题目重新生成续写结构') !== -1, '提示文案：' + toast);

  /* 6. 题型切换不串扰：切到应用文再切回续写，段首句仍在 */
  await page.click('.drawer-header .drawer-close');
  await new Promise(function (r) { setTimeout(r, 400); });
  await page.click('a.link[data-entry="practical"]');
  await new Promise(function (r) { setTimeout(r, 400); });
  var hiddenCont = await page.evaluate(function () { return document.getElementById('rsContSection').hidden; });
  ok(hiddenCont === true, '切到应用文时续写面板隐藏');
  await page.click('.drawer-header .drawer-close');
  await new Promise(function (r) { setTimeout(r, 400); });
  await page.click('a.link[data-entry="continuation"]');
  await new Promise(function (r) { setTimeout(r, 400); });
  st = await state();
  ok(st.rows.length === 2 && st.rows[0].label === '段首句1', '切回续写段首句仍为 2 句');

  ok(errs.length === 0, '控制台零报错' + (errs.length ? ' | ' + errs.join(' ; ') : ''));
  await browser.close();
  console.log(fails.length ? 'RESULT FAIL x' + fails.length + '\n' + fails.join('\n') : 'RESULT ALL PASS');
  process.exit(fails.length ? 1 : 0);
})();
