const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
await page.click('a.question-table__action-item.action-set-answer');
await page.waitForTimeout(1500);
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/02-batch-answer.png" });
console.log("SHOT:", shot);
const modalInfo = await page.evaluate(() => {
  const modals = [...document.querySelectorAll('.ant-modal, .ant-drawer')].map(m => ({
    cls: m.className,
    text: m.innerText.slice(0, 800),
    htmlLen: m.outerHTML.length,
  }));
  return modals;
});
console.log(JSON.stringify(modalInfo, null, 2));
const fs = await import('node:fs/promises');
const html = await page.evaluate(() => {
  const wrap = document.querySelector('.ant-modal-root') || document.querySelector('.ant-drawer') || document.body;
  return wrap.outerHTML;
});
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/modal-01-batch-answer.html", html, "utf8");
console.log("modal html len", html.length);
console.log(await page.snapshot({ scope: "full_page" }));
