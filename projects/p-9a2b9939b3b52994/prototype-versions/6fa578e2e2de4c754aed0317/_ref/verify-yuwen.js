const path = require('path');
const puppeteer = require('puppeteer');

(async () => {
  const dir = 'F:/07 project/作文智批题卡设置';
  const url = 'file:///' + encodeURI(path.join(dir, 'index.html').replace(/\\/g, '/'));
  const browser = await puppeteer.launch({ headless: 'new', executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  await page.setViewport({ width: 1778, height: 950 });
  await page.goto(url, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 500));

  // 打开语文作文抽屉
  await page.click('[data-entry="chinese"]');
  await new Promise(r => setTimeout(r, 500));

  const info = await page.evaluate(() => {
    const vis = id => { const el = document.getElementById(id); return el ? !el.hidden : null; };
    const panel = document.getElementById('rubricPanel');
    return {
      drawerOpen: document.getElementById('reviewDrawer').classList.contains('open'),
      infoNo: document.getElementById('infoNo').textContent,
      infoScore: document.getElementById('infoScore').textContent,
      infoTag: document.getElementById('infoTag').textContent,
      contVisible: vis('rsContSection'), pointVisible: vis('rsPointSection'), yuwenVisible: vis('rsYuwenSection'),
      stemHead: document.getElementById('stemEditor').textContent.slice(0, 40),
      modelEmpty: document.getElementById('modelEditor').innerHTML.trim() === '',
      bands: document.querySelectorAll('#ywBody .yw-band').length,
      bandNames: [...document.querySelectorAll('#ywBody .yw-band-name')].map(e => e.textContent),
      bandRanges: [...document.querySelectorAll('#ywBody .yw-band-range')].map(e => e.textContent),
      bandPoints: [...document.querySelectorAll('#ywBody .yw-band')].map(b => b.querySelectorAll('.yw-item').length),
      lists: [...document.querySelectorAll('#ywBody .yw-list')].map(u => u.querySelectorAll('.yw-item').length),
      words: document.querySelector('#ywBody [data-yset="words"]').value,
      coreLen: document.querySelector('#ywBody [data-yset="core"]').value.length,
      panel: { client: panel.clientHeight, scroll: panel.scrollHeight },
      examplePop: document.getElementById('examplePop').textContent.slice(0, 18),
    };
  });
  console.log('INIT ' + JSON.stringify(info, null, 1));
  await page.screenshot({ path: dir + '/_ref/verify-yuwen-01-open.png' });

  // 交互：改材料核心、添加/删除条目、改判词、重新生成
  const act = await page.evaluate(() => {
    const body = document.getElementById('ywBody');
    const core = body.querySelector('[data-yset="core"]');
    core.value = 'EDITED-CORE';
    core.dispatchEvent(new Event('input', { bubbles: true }));

    const judge = body.querySelector('[data-yset="bands.0.judge"]');
    judge.value = 'EDITED-JUDGE';
    judge.dispatchEvent(new Event('input', { bubbles: true }));

    // 添加观点方向到第 1 档
    body.querySelector('[data-yadd="bands.0.points"]').click();
    const b0 = body.querySelectorAll('.yw-list')[0];
    const added = b0.querySelectorAll('.yw-item').length;

    // 编辑新增（空）项
    const items0 = b0.querySelectorAll('.yw-item-text');
    const lastText = items0[items0.length - 1];
    lastText.textContent = 'NEW-POINT';
    lastText.dispatchEvent(new Event('input', { bubbles: true }));

    // 删除第 2 档第一条
    const del2 = body.querySelectorAll('.yw-band')[1].querySelector('.yw-del');
    del2.click();
    const b1AfterDel = body.querySelectorAll('.yw-band')[1].querySelectorAll('.yw-item').length;

    // 第 1 档新增项是否保留
    const b0First = body.querySelectorAll('.yw-band')[0].querySelectorAll('.yw-item-text')[0].textContent;
    const b0Last = body.querySelectorAll('.yw-band')[0].querySelectorAll('.yw-item-text')[3].textContent;

    // 顺手验证：增删后 core / judge 未被重置
    const coreAfter = body.querySelector('[data-yset="core"]').value;
    const judgeAfter = body.querySelector('[data-yset="bands.0.judge"]').value;

    // 字数
    const words = body.querySelector('[data-yset="words"]');
    words.value = '850';
    words.dispatchEvent(new Event('input', { bubbles: true }));

    return { added, b1AfterDel, b0First, b0Last, coreAfter, judgeAfter };
  });
  console.log('ACT ' + JSON.stringify(act));

  // 重新生成应回到默认值
  const regen = await page.evaluate(() => {
    document.getElementById('regenYuwenBtn').click();
    const body = document.getElementById('ywBody');
    return {
      core: body.querySelector('[data-yset="core"]').value.slice(0, 12),
      b0Count: body.querySelectorAll('.yw-band')[0].querySelectorAll('.yw-item').length,
      b1Count: body.querySelectorAll('.yw-band')[1].querySelectorAll('.yw-item').length,
      words: body.querySelector('[data-yset="words"]').value,
      toast: document.getElementById('toastText').textContent,
    };
  });
  console.log('REGEN ' + JSON.stringify(regen));

  // 切回续写/应用文，确认互不串扰
  const switchBack = await page.evaluate(() => {
    document.getElementById('reviewDrawer').classList.remove('open');
    document.querySelector('[data-entry="continuation"]').click();
    const a = { cont: !document.getElementById('rsContSection').hidden, yuwen: !document.getElementById('rsYuwenSection').hidden, no: document.getElementById('infoNo').textContent };
    document.getElementById('reviewDrawer').classList.remove('open');
    document.querySelector('[data-entry="practical"]').click();
    const b = { point: !document.getElementById('rsPointSection').hidden, yuwen: !document.getElementById('rsYuwenSection').hidden };
    document.getElementById('reviewDrawer').classList.remove('open');
    document.querySelector('[data-entry="chinese"]').click();
    const c = { yuwen: !document.getElementById('rsYuwenSection').hidden, cont: !document.getElementById('rsContSection').hidden, point: !document.getElementById('rsPointSection').hidden };
    return { a, b, c };
  });
  console.log('SWITCH ' + JSON.stringify(switchBack));
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: dir + '/_ref/verify-yuwen-02-reopen.png' });

  // 滚到下方截取立意分层/亮点等
  await page.evaluate(() => { document.getElementById('rubricPanel').scrollTop = 420; });
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: dir + '/_ref/verify-yuwen-03-bands.png' });
  await page.evaluate(() => { const p = document.getElementById('rubricPanel'); p.scrollTop = p.scrollHeight; });
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: dir + '/_ref/verify-yuwen-04-bottom.png' });

  // 布局溢出检查
  const layout = await page.evaluate(() => {
    const panel = document.getElementById('rubricPanel');
    const sec = document.getElementById('rsYuwenSection');
    const over = [...sec.querySelectorAll('*')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'auto').map(e => e.className || e.tagName).slice(0, 6);
    return { panelH: panel.clientHeight, panelScroll: panel.scrollHeight, secScrollW: sec.scrollWidth, secClientW: sec.clientWidth, overflowEls: over };
  });
  console.log('LAYOUT ' + JSON.stringify(layout));
  console.log('ERRORS ' + JSON.stringify(errors));

  await browser.close();
})();
