# -*- coding: utf-8 -*-
"""
讲评试卷 4.0 · 整合版单文件构建脚本
====================================
把全部视图整合为一个 HTML 入口（一个入口 + 五个同页视图）：

  - 壳（宿主）：index.html —— 全局顶栏 + 两级层级：作业列表为最外层；点「查看详情」进入讲评试卷，
     同页 tab 为讲评工作台 / 班级报告 / 年级报告 / 作文报告。
  - 作业列表（list.js + list.css）、班级 / 年级 / 作文报告（*report.js）全部与宿主同文档内联挂载，
     不再使用 iframe / srcdoc 模板（页面元素可直接选中调整）。
  - 共享 css/js 资源（style.css / report.css / list.js / report-data.js / prd-*.js/css 等）仍以相对路径
     外部引用：file:// 与 http:// 双环境均可解析。

用法：python build_integrated.py
产物：讲评试卷4.0整合版.html（与源文件同目录，双击即可用）
改源页面后需重新运行本脚本再生成整合版。
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'index.html')
OUT = os.path.join(HERE, '讲评试卷4.0整合版.html')


def main():
    with open(SRC, 'r', encoding='utf-8') as fh:
        html = fh.read()
    with open(OUT, 'w', encoding='utf-8', newline='') as fh:
        fh.write(html)
    print('generated:', OUT, os.path.getsize(OUT), 'bytes')


if __name__ == '__main__':
    main()
