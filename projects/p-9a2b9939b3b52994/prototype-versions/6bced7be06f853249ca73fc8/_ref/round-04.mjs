const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
// close existing modal
await page.click('button.ant-modal-close');
await page.waitForTimeout(800);
console.log("after close modals:", await page.evaluate(() => document.querySelectorAll('.ant-modal-wrap').length));
// click 录入/审校
await page.evaluate(() => {
  const anchors = [...document.querySelectorAll('a')].filter(a => a.innerText.trim() === '录入/审校');
  if (anchors.length) anchors[0].click();
});
await page.waitForTimeout(2000);
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/03-review-entry.png" });
console.log("SHOT:", shot);
const info = await page.evaluate(() => ({
  modals: [...document.querySelectorAll('.ant-modal-wrap')].filter(m => m.style.display !== 'none').map(m => ({ title: m.querySelector('.ant-modal-title')?.innerText, cls: m.querySelector('.ant-modal')?.className, width: m.querySelector('.ant-modal')?.style.width })),
  drawers: [...document.querySelectorAll('.ant-drawer')].map(d => ({ cls: d.className, title: d.querySelector('.ant-drawer-title')?.innerText })),
  url: location.href,
}));
console.log(JSON.stringify(info, null, 2));
const html = await page.evaluate(() => {
  const w = [...document.querySelectorAll('.ant-modal-wrap')].filter(m => m.style.display !== 'none')[0];
  const d = document.querySelector('.ant-drawer-open');
  return (w ? w.outerHTML : '') + (d ? d.outerHTML : '');
});
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/modal-02-review.html", html, "utf8");
console.log("html len", html.length);
console.log(await page.snapshot({ scope: "full_page" }));
