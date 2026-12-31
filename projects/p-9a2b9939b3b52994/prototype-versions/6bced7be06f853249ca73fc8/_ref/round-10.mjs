const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
await page.mouse.move(400, 500);
await page.waitForTimeout(500);
// close drawer
await page.click('.ant-drawer-close');
await page.waitForTimeout(1200);
console.log("drawers after close:", await page.evaluate(() => document.querySelectorAll('.ant-drawer-open').length));
// click 答题卡下载
await page.click('button:has-text("答题卡下载")');
await page.waitForTimeout(1800);
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/06-download-modal.png" });
console.log("SHOT:", shot);
const info = await page.evaluate(() => ({
  modals: [...document.querySelectorAll('.ant-modal-wrap')].filter(m => m.style.display !== 'none').map(m => ({ title: m.querySelector('.ant-modal-title')?.innerText, width: m.querySelector('.ant-modal')?.style.width, text: m.innerText.slice(0, 1200) })),
  drawers: [...document.querySelectorAll('.ant-drawer-open')].map(d => d.querySelector('.ant-drawer-title')?.innerText),
  msgs: [...document.querySelectorAll('.ant-message, .ant-notification')].map(m => m.innerText),
}));
console.log(JSON.stringify(info, null, 2));
const html = await page.evaluate(() => [...document.querySelectorAll('.ant-modal-wrap')].filter(m => m.style.display !== 'none').map(w => w.outerHTML).join('\n') + [...document.querySelectorAll('.ant-drawer-open')].map(d => d.outerHTML).join('\n'));
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/modal-04-download.html", html, "utf8");
console.log("html len", html.length);
console.log(await page.snapshot({ scope: "full_page" }));
