const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const info = await page.evaluate(() => {
  const links = [...document.querySelectorAll('link[rel=stylesheet]')].map(l => l.href);
  const scripts = [...document.querySelectorAll('script[src]')].map(s => s.src);
  // find the main app root
  const bodyChildren = [...document.body.children].map(c => c.tagName + '#' + c.id + '.' + (c.className && c.className.toString ? c.className.toString().slice(0,80) : ''));
  const html = document.body.outerHTML;
  return { links, scripts: scripts.slice(0, 40), scriptCount: scripts.length, bodyChildren, htmlLen: html.length };
});
console.log(JSON.stringify(info, null, 2));
const html = await page.evaluate(() => document.body.outerHTML);
const fs = await import('node:fs/promises');
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/page-body.html", html, "utf8");
console.log("saved body html, len", html.length);
