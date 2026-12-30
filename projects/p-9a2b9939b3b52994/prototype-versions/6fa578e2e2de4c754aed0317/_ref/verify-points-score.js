const path = require('path');
const puppeteer = require('puppeteer');

(async () => {
  const dir = 'F:/07 project/作文智批题卡设置';
  const url = 'file:///' + encodeURI(path.join(dir, 'index.html').replace(/\\/g, '/'));
  const browser = await puppeteer.launch({ headless: 'new', executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  await page.setViewport({ width: 1778, height: 950 });
  await page.goto(url, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 400));

  await page.click('[data-entry="practical"]');
  await new Promise(r => setTimeout(r, 400));

  const snap = () => page.evaluate(() => {
    const rows = [...document.querySelectorAll('#rubricPoints .rs-point')];
    const scores = rows.map(r => r.querySelector('.rs-score').value);
    const nums = scores.map(s => parseFloat(s)).filter(n => !isNaN(n));
    return {
      count: rows.length,
      scores,
      sum: Math.round(nums.reduce((a, b) => a + b, 0) * 100) / 100,
      chip: document.getElementById('rubricTotalChip').textContent,
      chipWarn: document.getElementById('rubricTotalChip').classList.contains('warn'),
    };
  });

  console.log('INIT ' + JSON.stringify(await snap()));
  await page.screenshot({ path: dir + '/_ref/verify-points-01-init.png' });

  // 教师修改第 1 点分值为 3.5：其余点不应被联动改写
  const edit = await page.evaluate(() => {
    const first = document.querySelector('#rubricPoints .rs-score');
    first.value = '3.5';
    first.dispatchEvent(new Event('input', { bubbles: true }));
    const rows = [...document.querySelectorAll('#rubricPoints .rs-score')];
    return {
      scores: rows.map(i => i.value),
      toastChip: document.getElementById('rubricTotalChip').textContent,
      warn: document.getElementById('rubricTotalChip').classList.contains('warn'),
    };
  });
  console.log('EDIT_SCORE ' + JSON.stringify(edit));

  // 清空第 2 点分值
  const blank = await page.evaluate(() => {
    const s = document.querySelectorAll('#rubricPoints .rs-score')[1];
    s.value = '';
    s.dispatchEvent(new Event('input', { bubbles: true }));
    return { chip: document.getElementById('rubricTotalChip').textContent, warn: document.getElementById('rubricTotalChip').classList.contains('warn') };
  });
  console.log('BLANK ' + JSON.stringify(blank));

  // 删除第 3 点：其余点分值原样保留
  await page.evaluate(() => document.querySelectorAll('#rubricPoints .rs-del')[2].click());
  console.log('DEL ' + JSON.stringify(await snap()));

  // 新增一点：默认空，提示未填分值
  await page.evaluate(() => document.getElementById('addPointBtn2').click());
  console.log('ADD ' + JSON.stringify(await snap()));
  await page.screenshot({ path: dir + '/_ref/verify-points-02-add.png' });

  // 给新点填 2.0，再把第 2 点填 0.5 → 合计 6.0 无告警
  const fill = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('#rubricPoints .rs-score')];
    rows[1].value = '0.5'; rows[1].dispatchEvent(new Event('input', { bubbles: true }));
    rows[rows.length - 1].value = '2.0'; rows[rows.length - 1].dispatchEvent(new Event('input', { bubbles: true }));
    return { chip: document.getElementById('rubricTotalChip').textContent, warn: document.getElementById('rubricTotalChip').classList.contains('warn') };
  });
  console.log('FILL ' + JSON.stringify(fill));

  // 重新生成：回到大模型默认分值 2.0 ×3
  const regen = await page.evaluate(() => {
    document.getElementById('regenPointsBtn').click();
    const rows = [...document.querySelectorAll('#rubricPoints .rs-score')];
    return { scores: rows.map(i => i.value), chip: document.getElementById('rubricTotalChip').textContent };
  });
  console.log('REGEN ' + JSON.stringify(regen));
  await page.screenshot({ path: dir + '/_ref/verify-points-03-regen.png' });

  const layout = await page.evaluate(() => {
    const sec = document.getElementById('rsPointSection');
    const over = [...sec.querySelectorAll('*')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'auto').map(e => e.className || e.tagName).slice(0, 6);
    return { secClientW: sec.clientWidth, secScrollW: sec.scrollWidth, overflowEls: over };
  });
  console.log('LAYOUT ' + JSON.stringify(layout));
  console.log('ERRORS ' + JSON.stringify(errors));

  await browser.close();
})();
