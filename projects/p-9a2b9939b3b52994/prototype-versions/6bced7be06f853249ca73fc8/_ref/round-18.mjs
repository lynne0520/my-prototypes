const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const info = await page.evaluate(() => {
  const el = document.elementFromPoint(40, 850);
  const chain = [];
  let p = el;
  while (p && chain.length < 6) { chain.push(p.tagName + '.' + (typeof p.className === 'string' ? p.className.slice(0, 60) : '') + '#' + p.id); p = p.parentElement; }
  const helpEl = document.elementFromPoint(1728, 880);
  const chain2 = [];
  p = helpEl;
  while (p && chain2.length < 5) { chain2.push(p.tagName + '.' + (typeof p.className === 'string' ? p.className.slice(0, 60) : '') + '#' + p.id); p = p.parentElement; }
  return { bottomLeft: chain, bottomRight: chain2 };
});
console.log(JSON.stringify(info, null, 2));
