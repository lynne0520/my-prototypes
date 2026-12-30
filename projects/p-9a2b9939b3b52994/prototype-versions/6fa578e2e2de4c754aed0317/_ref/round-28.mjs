const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const url = "file:///F:/07%20project/%E4%BD%9C%E6%96%87%E6%99%BA%E6%89%B9%E9%A2%98%E5%8D%A1%E8%AE%BE%E7%BD%AE/index.html";
await page.goto(url);
await page.waitForTimeout(800);
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1778, height: 922, deviceScaleFactor: 1, mobile: false });
await page.waitForTimeout(600);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-11-initial-1778.png" });

// toast
await page.evaluate(() => document.getElementById('saveBtn').click());
await page.waitForTimeout(300);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-12-toast.png" });
await page.waitForTimeout(2500);

// modal
await page.evaluate(() => document.getElementById('batchAnswerBtn').click());
await page.waitForTimeout(350);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-13-modal.png" });
await page.evaluate(() => document.querySelector('.modal-close').click());
await page.waitForTimeout(250);

// drawer
await page.evaluate(() => document.getElementById('reviewEntry').click());
await page.waitForTimeout(500);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-14-drawer.png" });

// example pop
await page.evaluate(() => document.getElementById('exampleBtn').click());
await page.waitForTimeout(200);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-15-example.png" });

// tooltip (force show)
await page.evaluate(() => {
  document.getElementById('exampleBtn').click();
  document.getElementById('reviewDrawer').classList.remove('open');
  document.querySelectorAll('.tip-host').forEach(h => h.classList.add('show'));
});
await page.waitForTimeout(200);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-16-tooltips.png" });

// scroll sheet to page 2
await page.evaluate(() => {
  document.querySelectorAll('.tip-host').forEach(h => h.classList.remove('show'));
  const s = document.getElementById('sheetLayout');
  s.scrollTop = s.scrollHeight;
});
await page.waitForTimeout(300);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-17-sheet2.png" });

const info = await page.evaluate(() => ({
  canvases: [...document.querySelectorAll('.sheet-draw canvas')].map(c => c.width + 'x' + c.height),
  tipCount: document.querySelectorAll('.tip').length,
  drawerOpen: document.getElementById('reviewDrawer').classList.contains('open'),
  scrollH: document.getElementById('sheetLayout').scrollHeight,
}));
console.log(JSON.stringify(info));
console.log("DONE");
