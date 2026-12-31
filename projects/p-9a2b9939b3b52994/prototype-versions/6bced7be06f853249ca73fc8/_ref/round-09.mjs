const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
const before = await page.evaluate(() => ({ bodyChildren: document.body.children.length, modals: document.querySelectorAll('.ant-modal-wrap').length, drawers: document.querySelectorAll('.ant-drawer').length }));
console.log("before", JSON.stringify(before));
const popupPromise = page.waitForEvent("popup", { timeout: 4000 }).catch(e => ({ err: String(e) }));
await page.click('button:has-text("评分标准示例")');
const popup = await popupPromise;
console.log("popup:", popup && popup.err ? popup.err : (popup ? ("PAGE " + await popup.url().catch(()=>'?')) : 'none'));
await page.waitForTimeout(1500);
const after = await page.evaluate(() => ({
  bodyChildren: document.body.children.length,
  modals: [...document.querySelectorAll('.ant-modal-wrap')].map(m => ({ title: m.querySelector('.ant-modal-title')?.innerText, disp: m.style.display, cls: m.className, text: m.innerText.slice(0,1500), htmlLen: m.outerHTML.length })),
  drawers: document.querySelectorAll('.ant-drawer').length,
  lastBody: [...document.body.children].slice(-6).map(c => c.tagName + '.' + (typeof c.className === 'string' ? c.className.slice(0,40) : '')),
}));
console.log(JSON.stringify(after, null, 2));
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/05-example-clicked.png" });
console.log("SHOT:", shot);
const tabs = await task.tabs();
console.log("tabs:", tabs.map(t => t.label + ' ' + t.url).join(' | '));
