const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const url = "file:///F:/07%20project/%E4%BD%9C%E6%96%87%E6%99%BA%E6%89%B9%E9%A2%98%E5%8D%A1%E8%AE%BE%E7%BD%AE/index.html";
await page.goto(url);
await page.waitForTimeout(700);
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1778, height: 922, deviceScaleFactor: 1, mobile: false });
await page.waitForTimeout(500);

// trigger white tooltip
await page.evaluate(() => {
  const hosts = [...document.querySelectorAll('.tip-host')];
  hosts[0].dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
});
await page.waitForTimeout(200);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-21-tip-white.png" });

await page.evaluate(() => {
  const hosts = [...document.querySelectorAll('.tip-host')];
  hosts[0].dispatchEvent(new MouseEvent('mouseleave', { bubbles: false }));
  hosts[1].dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
});
await page.waitForTimeout(200);
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-22-tip-dark.png" });

// drawer scroll check
const drawerInfo = await page.evaluate(() => {
  document.getElementById('reviewEntry').click();
  return true;
});
await page.waitForTimeout(500);
const info = await page.evaluate(() => {
  const ef = document.querySelector('.edit-form');
  const panel = document.querySelector('.drawer-panel');
  const cols = [...document.querySelectorAll('.edit-form__column')].map(c => c.getBoundingClientRect().height);
  return {
    efClient: ef.clientHeight, efScroll: ef.scrollHeight,
    panelH: panel.getBoundingClientRect().height,
    cols,
    editableScroll: [...document.querySelectorAll('.editable')].map(e => ({ c: e.clientHeight, s: e.scrollHeight })),
  };
});
console.log(JSON.stringify(info));
await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/local-23-drawer.png" });
console.log("DONE");
