const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const url = "file:///F:/07%20project/%E4%BD%9C%E6%96%87%E6%99%BA%E6%89%B9%E9%A2%98%E5%8D%A1%E8%AE%BE%E7%BD%AE/index.html";
await page.goto(url);
await page.waitForTimeout(1200);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-01-initial.png" });

// open batch modal
await page.evaluate(() => document.getElementById('batchAnswerBtn').click());
await page.waitForTimeout(500);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-02-batch.png" });
await page.evaluate(() => document.querySelector('[data-close-modal]').click());
await page.waitForTimeout(300);

// open drawer
await page.evaluate(() => document.getElementById('reviewEntry').click());
await page.waitForTimeout(600);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-03-drawer.png" });
console.log("DONE");
