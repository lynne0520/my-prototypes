const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
// canvas images
const canvases = await page.evaluate(() => [...document.querySelectorAll('.sheet-draw canvas')].map(c => ({ w: c.width, h: c.height })));
console.log("canvases:", JSON.stringify(canvases));
const dataUrls = await page.evaluate(() => {
  const pages = [...document.querySelectorAll('.sheet-draw')];
  return pages.map(p => {
    const cs = [...p.querySelectorAll('canvas')];
    const base = cs[0];
    const merged = document.createElement('canvas');
    merged.width = base.width; merged.height = base.height;
    const ctx = merged.getContext('2d');
    cs.forEach(c => ctx.drawImage(c, 0, 0));
    return merged.toDataURL('image/png');
  });
});
for (let i = 0; i < dataUrls.length; i++) {
  const b64 = dataUrls[i].split(',')[1];
  await fs.writeFile(`F:/07 project/作文智批题卡设置/_ref/sheet-page-${i+1}.png`, Buffer.from(b64, 'base64'));
  console.log("saved page", i + 1, b64.length);
}
// hover tooltips
const results = [];
async function hoverTip(sel, label) {
  const box = await page.evaluate((s) => { const el = document.querySelector(s); if (!el) return null; el.scrollIntoView(); const r = el.getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2 }; }, sel);
  if (!box) { results.push({ label, err: 'not found' }); return; }
  await page.mouse.move(box.x, box.y);
  await page.waitForTimeout(900);
  const tip = await page.evaluate(() => [...document.querySelectorAll('.ant-tooltip, .ant-popover')].filter(t => getComputedStyle(t).display !== 'none' && t.offsetParent !== null || (t.className.includes('ant-tooltip') && getComputedStyle(t).display !== 'none')).map(t => t.innerText).filter(Boolean).join(' | '));
  results.push({ label, tip });
}
await hoverTip('.question-table__actions .anticon-question-circle', 'criteria help icon');
await hoverTip('.question-table th .anticon-sync', 'sync icon');
await hoverTip('.question-table td .anticon-delete', 'delete icon');
await page.mouse.move(900, 500);
await page.waitForTimeout(500);
console.log(JSON.stringify(results, null, 2));
