const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const data = await page.evaluate(() => {
  const v = document.querySelector('.canvasCom').__vue__;
  const out = {};
  for (const k of ['resourceImgList', 'imgScale', 'imgPage', 'imageWidth', 'imageHeight', 'DOMWidth', 'bgImgConfig', 'stageConfig', 'rectangles']) {
    try {
      let val = v.$data[k];
      if (k === 'resourceImgList') val = Array.isArray(val) ? val.map(x => (typeof x === 'string' ? x : JSON.stringify(x).slice(0, 300))) : String(val).slice(0, 500);
      if (typeof val === 'object' && val !== null && k !== 'resourceImgList') val = JSON.parse(JSON.stringify(val));
      out[k] = val;
    } catch (e) { out[k] = 'ERR ' + e; }
  }
  return out;
});
console.log(JSON.stringify(data, null, 2));
