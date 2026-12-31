const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
await page.evaluate(() => {
  const b = [...document.querySelectorAll('.ant-drawer-open button')].find(b => b.innerText.includes('评分标准示例'));
  b && b.click();
});
await page.waitForTimeout(1500);
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/04-criteria-example.png" });
console.log("SHOT:", shot);
const info = await page.evaluate(() => ({
  modals: [...document.querySelectorAll('.ant-modal-wrap')].filter(m => m.style.display !== 'none').map(m => ({ title: m.querySelector('.ant-modal-title')?.innerText, width: m.querySelector('.ant-modal')?.style.width, text: m.innerText.slice(0, 600) })),
  drawers: [...document.querySelectorAll('.ant-drawer')].map(d => d.querySelector('.ant-drawer-title')?.innerText),
}));
console.log(JSON.stringify(info, null, 2));
const html = await page.evaluate(() => {
  const ws = [...document.querySelectorAll('.ant-modal-wrap')].filter(m => m.style.display !== 'none');
  return ws.map(w => w.outerHTML).join('\n');
});
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/modal-03-criteria-example.html", html, "utf8");
console.log("html len", html.length);
console.log(await page.snapshot({ scope: "full_page" }));
