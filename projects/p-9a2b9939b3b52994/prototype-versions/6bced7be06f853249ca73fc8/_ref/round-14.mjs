const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const results = [];
async function hoverTip(sel, label) {
  const box = await page.evaluate((s) => { const el = document.querySelector(s); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2 }; }, sel);
  if (!box) { results.push({ label, err: 'not found' }); return; }
  await page.mouse.move(box.x, box.y);
  await page.waitForTimeout(1000);
  const tip = await page.evaluate(() => [...document.querySelectorAll('.ant-tooltip')].filter(t => getComputedStyle(t).display !== 'none' && t.getBoundingClientRect().width > 0 && t.getBoundingClientRect().x > -1000).map(t => t.innerText).filter(Boolean).join(' | '));
  results.push({ label, tip });
  const shot = await page.screenshot({ path: `F:/07 project/作文智批题卡设置/_ref/tip-${label}.png` });
}
await hoverTip('.question-table__actions .anticon-question-circle', 'criteria-help');
await page.mouse.move(700, 500);
await page.waitForTimeout(400);
await hoverTip('.question-table th .anticon-sync', 'sync-icon');
await page.mouse.move(700, 500);
await page.waitForTimeout(400);
await hoverTip('.question-table td .anticon-delete', 'delete-icon');
await page.mouse.move(700, 500);
await page.waitForTimeout(400);
console.log(JSON.stringify(results, null, 2));
