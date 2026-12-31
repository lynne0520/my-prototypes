const DIR = "F:/07 project/\u4f5c\u6587\u667a\u6279\u9898\u5361\u8bbe\u7f6e";
const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const url = "file:///F:/07%20project/%E4%BD%9C%E6%96%87%E6%99%BA%E6%89%B9%E9%A2%98%E5%8D%A1%E8%AE%BE%E7%BD%AE/index.html";
await page.goto(url);
await page.waitForTimeout(700);
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1778, height: 922, deviceScaleFactor: 1, mobile: false });
await page.waitForTimeout(500);

await page.evaluate(() => { document.getElementById('reviewEntry').click(); });
await page.waitForTimeout(600);
await page.screenshot({ path: DIR + "/_ref/verify-rubric-01-open.png" });

const info = await page.evaluate(() => {
  const panel = document.getElementById('rubricPanel');
  return {
    panel: panel ? { c: panel.clientHeight, s: panel.scrollHeight } : null,
    contFields: document.querySelectorAll('#continuationGrid .rs-cont-field').length,
    checks: document.querySelectorAll('#checksList .rs-check').length,
    bands: document.querySelectorAll('#rubricBands .rubric-band').length,
    status: document.getElementById('rubricStatus').textContent,
    chips: [...document.querySelectorAll('.rs-chip')].map(e => e.textContent),
    editableEditorsLeft: document.querySelectorAll('.editable').length,
  };
});
console.log("INIT", JSON.stringify(info));

await page.evaluate(() => { document.getElementById('toggleBandsBtn').click(); });
await page.waitForTimeout(300);
const bandsInfo = await page.evaluate(() => {
  const b = document.getElementById('rubricBands');
  return {
    display: getComputedStyle(b).display,
    titles: [...b.querySelectorAll('.rubric-band-title')].map(e => e.textContent),
    btn: document.getElementById('toggleBandsBtn').textContent,
    panelScroll: document.getElementById('rubricPanel').scrollHeight,
  };
});
console.log("BANDS", JSON.stringify(bandsInfo));
await page.evaluate(() => { const p = document.getElementById('rubricPanel'); p.scrollTop = p.scrollHeight; });
await page.waitForTimeout(200);
await page.screenshot({ path: DIR + "/_ref/verify-rubric-02-bands.png" });

const afterEdit = await page.evaluate(() => {
  const ta = document.querySelector('#continuationGrid textarea');
  ta.value = 'EDITED-1';
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  const status1 = document.getElementById('rubricStatus').textContent;
  const edited1 = document.getElementById('rubricStatus').classList.contains('edited');
  document.getElementById('addCheckBtn').click();
  const countAfterAdd = document.querySelectorAll('#checksList .rs-check').length;
  const inputs = document.querySelectorAll('#checksList .rs-check-input');
  inputs[inputs.length - 1].value = 'NEW-CHECK';
  inputs[inputs.length - 1].dispatchEvent(new Event('input', { bubbles: true }));
  document.querySelectorAll('#checksList [data-act="del-check"]')[0].click();
  const countAfterDel = document.querySelectorAll('#checksList .rs-check').length;
  const firstAfterDel = document.querySelector('#checksList .rs-check-input').value;
  const lastAfterDel = document.querySelectorAll('#checksList .rs-check-input')[4].value;
  document.getElementById('resetBandsBtn').click();
  return { status1, edited1, countAfterAdd, countAfterDel, firstAfterDel, lastAfterDel };
});
console.log("INTERACT", JSON.stringify(afterEdit));
await page.waitForTimeout(300);

const afterRegen = await page.evaluate(() => {
  const bandTa = document.querySelector('#rubricBands textarea');
  bandTa.value = 'EDITED-BAND';
  bandTa.dispatchEvent(new Event('input', { bubbles: true }));
  document.getElementById('regenBtn').click();
  return {
    status: document.getElementById('rubricStatus').textContent,
    cont0: document.querySelector('#continuationGrid textarea').value.slice(0, 10),
    checks: document.querySelectorAll('#checksList .rs-check').length,
    bandKept: document.querySelector('#rubricBands textarea').value,
  };
});
console.log("REGEN", JSON.stringify(afterRegen));

await page.evaluate(() => {
  document.getElementById('resetBandsBtn').click();
  document.getElementById('toggleBandsBtn').click();
  document.getElementById('rubricPanel').scrollTop = 0;
});
await page.waitForTimeout(300);
await page.screenshot({ path: DIR + "/_ref/verify-rubric-03-final.png" });

const overflow = await page.evaluate(() => {
  const panel = document.getElementById('rubricPanel');
  const cols = [...document.querySelectorAll('.edit-form__column')].map(c => Math.round(c.getBoundingClientRect().height));
  const items = [...document.querySelectorAll('.edit-form__column.criteria .edit-form__item')].map(e => Math.round(e.getBoundingClientRect().height));
  const ef = document.querySelector('.edit-form');
  return { panelVisible: panel.getBoundingClientRect().height, panelScrollH: panel.scrollHeight, cols, items, efClient: ef.clientHeight, efScroll: ef.scrollHeight };
});
console.log("LAYOUT", JSON.stringify(overflow));
console.log("DONE");
