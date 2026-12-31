const task = await createTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
await page.goto("https://test.xinjiaoyu.com/autoReview/tool/2653207");
await page.waitForTimeout(3000);
console.log("URL:", await page.url());
console.log("TITLE:", await page.title());
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/01-initial.png" });
console.log("SHOT:", shot);
console.log(await page.snapshot({ scope: "full_page" }));
