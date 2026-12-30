const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
const info = await page.evaluate(() => {
  const hasKonva = typeof window.Konva !== 'undefined';
  let res = { hasKonva };
  if (hasKonva) {
    const stages = window.Konva.stages || [];
    res.stageCount = stages.length;
    res.stages = stages.map(s => ({ w: s.width(), h: s.height(), scaleX: s.scaleX(), children: s.getChildren().map(c => c.className + ':' + c.getChildren().length) }));
  }
  // try vue instance data
  const appEl = document.querySelector('.canvasCom');
  res.hasVue = !!(appEl && appEl.__vue__);
  if (appEl && appEl.__vue__) {
    let v = appEl.__vue__;
    res.vueKeys = Object.keys(v.$data || {}).slice(0, 30);
  }
  return res;
});
console.log(JSON.stringify(info, null, 2));
if (info.hasKonva) {
  const json = await page.evaluate(() => {
    const stages = window.Konva.stages || [];
    return stages.map(s => s.toJSON().slice(0, 3000));
  });
  await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/konva-stage.json", JSON.stringify(json, null, 1), "utf8");
  console.log("konva json saved, sizes", json.map(j => j.length));
  console.log(json[0] && json[0].slice(0, 1500));
}
