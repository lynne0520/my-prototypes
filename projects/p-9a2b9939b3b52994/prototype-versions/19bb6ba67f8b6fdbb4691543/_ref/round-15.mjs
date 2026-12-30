const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
// scroll back to top
await page.evaluate(() => { const c = document.querySelector('#webMicroMainRouterBox'); if (c) c.scrollTop = 0; });
await page.evaluate(() => {
  const a = [...document.querySelectorAll('a')].filter(x => x.innerText.trim() === '录入/审校')[0];
  a.click();
});
await page.waitForTimeout(1500);
console.log("drawer open:", await page.evaluate(() => document.querySelectorAll('.ant-drawer-open').length));
// click 提交
await page.click('.ant-drawer-open .question-edit-drawer__title button');
await page.waitForTimeout(1500);
const after = await page.evaluate(() => ({
  msgs: [...document.querySelectorAll('.ant-message-notice, .ant-notification-notice')].map(m => m.innerText),
  drawerOpen: document.querySelectorAll('.ant-drawer-open').length,
  modals: [...document.querySelectorAll('.ant-modal-wrap')].filter(m => m.style.display !== 'none').map(m => ({ title: m.querySelector('.ant-modal-title')?.innerText, text: m.innerText.slice(0, 300) })),
}));
console.log(JSON.stringify(after, null, 2));
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/08-submit-validate.png" });
console.log("SHOT:", shot);
