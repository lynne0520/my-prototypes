
/* ============================================================
   学科学情分析系统 - 逻辑层（合并版）
   功能来源：index.html(app.js) + 学科学情_独立版.html
   ============================================================ */

/* ---------------- Mock Data ---------------- */

// 知识体系树 / 能力体系树（三级层级）
const AppData = {
    kpTree: {
        id: 'root', name: '高中数学知识体系', mastery: 72, gradeMastery: 70, unmasteredCount: 45, level: 0,
        children: [
            {
                id: 'c1', name: '集合与逻辑', mastery: 85, gradeMastery: 80, unmasteredCount: 12, level: 1, children: [
                    {
                        id: 'c1-1', name: '集合运算', mastery: 92, gradeMastery: 88, unmasteredCount: 5, level: 2, children: [
                            { id: 'c1-1-1', name: '并集与交集', mastery: 95, gradeMastery: 92, unmasteredCount: 2, level: 3 },
                            { id: 'c1-1-2', name: '补集', mastery: 88, gradeMastery: 85, unmasteredCount: 3, level: 3 },
                            { id: 'c1-1-3', name: '子集与真子集', mastery: 90, gradeMastery: 87, unmasteredCount: 2, level: 3 }
                        ]
                    },
                    {
                        id: 'c1-2', name: '常用逻辑用语', mastery: 72, gradeMastery: 75, unmasteredCount: 18, level: 2, children: [
                            { id: 'c1-2-1', name: '充分与必要条件', mastery: 70, gradeMastery: 74, unmasteredCount: 9, level: 3 },
                            { id: 'c1-2-2', name: '全称与存在量词', mastery: 68, gradeMastery: 71, unmasteredCount: 8, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c2', name: '函数基础', mastery: 55, gradeMastery: 62, unmasteredCount: 36, level: 1, children: [
                    {
                        id: 'c2-1', name: '函数的概念', mastery: 58, gradeMastery: 60, unmasteredCount: 20, level: 2, children: [
                            { id: 'c2-1-1', name: '定义域值域', mastery: 62, gradeMastery: 65, unmasteredCount: 15, level: 3 },
                            { id: 'c2-1-2', name: '对应关系与解析式', mastery: 60, gradeMastery: 62, unmasteredCount: 12, level: 3 },
                            { id: 'c2-1-3', name: '分段函数', mastery: 55, gradeMastery: 58, unmasteredCount: 14, level: 3 }
                        ]
                    },
                    {
                        id: 'c2-2', name: '函数性质', mastery: 52, gradeMastery: 56, unmasteredCount: 24, level: 2, children: [
                            { id: 'c2-2-1', name: '单调性', mastery: 45, gradeMastery: 50, unmasteredCount: 21, level: 3 },
                            { id: 'c2-2-2', name: '奇偶性', mastery: 58, gradeMastery: 60, unmasteredCount: 12, level: 3 },
                            { id: 'c2-2-3', name: '最值', mastery: 50, gradeMastery: 54, unmasteredCount: 16, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c3', name: '指数与对数', mastery: 42, gradeMastery: 50, unmasteredCount: 40, level: 1, children: [
                    {
                        id: 'c3-1', name: '指数运算', mastery: 48, gradeMastery: 52, unmasteredCount: 20, level: 2, children: [
                            { id: 'c3-1-1', name: '指数幂运算', mastery: 50, gradeMastery: 55, unmasteredCount: 10, level: 3 },
                            { id: 'c3-1-2', name: '指数函数', mastery: 46, gradeMastery: 50, unmasteredCount: 12, level: 3 }
                        ]
                    },
                    {
                        id: 'c3-2', name: '对数运算', mastery: 40, gradeMastery: 48, unmasteredCount: 22, level: 2, children: [
                            { id: 'c3-2-1', name: '对数运算法则', mastery: 42, gradeMastery: 47, unmasteredCount: 11, level: 3 },
                            { id: 'c3-2-2', name: '对数函数', mastery: 38, gradeMastery: 44, unmasteredCount: 13, level: 3 },
                            { id: 'c3-2-3', name: '换底公式', mastery: 45, gradeMastery: 49, unmasteredCount: 9, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c4', name: '三角函数', mastery: 78, gradeMastery: 72, unmasteredCount: 10, level: 1, children: [
                    {
                        id: 'c4-1', name: '任意角与弧度制', mastery: 85, gradeMastery: 82, unmasteredCount: 4, level: 2, children: [
                            { id: 'c4-1-1', name: '角度与弧度互化', mastery: 88, gradeMastery: 85, unmasteredCount: 2, level: 3 },
                            { id: 'c4-1-2', name: '象限角判断', mastery: 82, gradeMastery: 79, unmasteredCount: 3, level: 3 }
                        ]
                    },
                    {
                        id: 'c4-2', name: '三角恒等变换', mastery: 72, gradeMastery: 70, unmasteredCount: 8, level: 2, children: [
                            { id: 'c4-2-1', name: '同角基本关系', mastery: 78, gradeMastery: 75, unmasteredCount: 4, level: 3 },
                            { id: 'c4-2-2', name: '诱导公式', mastery: 70, gradeMastery: 69, unmasteredCount: 6, level: 3 },
                            { id: 'c4-2-3', name: '和差角公式', mastery: 65, gradeMastery: 66, unmasteredCount: 8, level: 3 },
                            { id: 'c4-2-4', name: '二倍角公式', mastery: 68, gradeMastery: 67, unmasteredCount: 7, level: 3 }
                        ]
                    },
                    {
                        id: 'c4-3', name: '三角函数图像', mastery: 75, gradeMastery: 71, unmasteredCount: 6, level: 2, children: [
                            { id: 'c4-3-1', name: '正弦函数图像与性质', mastery: 78, gradeMastery: 74, unmasteredCount: 3, level: 3 },
                            { id: 'c4-3-2', name: '余弦函数图像与性质', mastery: 76, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c4-3-3', name: '正切函数图像与性质', mastery: 70, gradeMastery: 69, unmasteredCount: 5, level: 3 },
                            { id: 'c4-3-4', name: '图像变换', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c5', name: '平面向量', mastery: 74, gradeMastery: 71, unmasteredCount: 12, level: 1, children: [
                    {
                        id: 'c5-1', name: '向量的概念', mastery: 82, gradeMastery: 78, unmasteredCount: 4, level: 2, children: [
                            { id: 'c5-1-1', name: '向量的模', mastery: 85, gradeMastery: 81, unmasteredCount: 2, level: 3 },
                            { id: 'c5-1-2', name: '相等向量与共线向量', mastery: 80, gradeMastery: 76, unmasteredCount: 3, level: 3 },
                            { id: 'c5-1-3', name: '单位向量', mastery: 84, gradeMastery: 80, unmasteredCount: 2, level: 3 }
                        ]
                    },
                    {
                        id: 'c5-2', name: '向量的运算', mastery: 70, gradeMastery: 68, unmasteredCount: 8, level: 2, children: [
                            { id: 'c5-2-1', name: '向量加减法', mastery: 75, gradeMastery: 72, unmasteredCount: 4, level: 3 },
                            { id: 'c5-2-2', name: '数乘运算', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 3 },
                            { id: 'c5-2-3', name: '数量积运算', mastery: 65, gradeMastery: 63, unmasteredCount: 7, level: 3 }
                        ]
                    },
                    {
                        id: 'c5-3', name: '向量的应用', mastery: 68, gradeMastery: 66, unmasteredCount: 7, level: 2, children: [
                            { id: 'c5-3-1', name: '向量法解几何', mastery: 66, gradeMastery: 64, unmasteredCount: 4, level: 3 },
                            { id: 'c5-3-2', name: '解三角形', mastery: 70, gradeMastery: 68, unmasteredCount: 5, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c6', name: '数列', mastery: 65, gradeMastery: 62, unmasteredCount: 16, level: 1, children: [
                    {
                        id: 'c6-1', name: '数列的概念', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 2, children: [
                            { id: 'c6-1-1', name: '通项公式', mastery: 75, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c6-1-2', name: '递推关系', mastery: 68, gradeMastery: 66, unmasteredCount: 5, level: 3 }
                        ]
                    },
                    {
                        id: 'c6-2', name: '等差数列', mastery: 66, gradeMastery: 63, unmasteredCount: 8, level: 2, children: [
                            { id: 'c6-2-1', name: '等差数列通项与求和', mastery: 70, gradeMastery: 67, unmasteredCount: 4, level: 3 },
                            { id: 'c6-2-2', name: '等差数列性质应用', mastery: 62, gradeMastery: 60, unmasteredCount: 6, level: 3 }
                        ]
                    },
                    {
                        id: 'c6-3', name: '等比数列', mastery: 58, gradeMastery: 57, unmasteredCount: 10, level: 2, children: [
                            { id: 'c6-3-1', name: '等比数列通项与求和', mastery: 60, gradeMastery: 58, unmasteredCount: 6, level: 3 },
                            { id: 'c6-3-2', name: '等比数列性质应用', mastery: 56, gradeMastery: 55, unmasteredCount: 7, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c7', name: '不等式', mastery: 70, gradeMastery: 68, unmasteredCount: 14, level: 1, children: [
                    { id: 'c7-1', name: '不等式性质', mastery: 78, gradeMastery: 75, unmasteredCount: 5, level: 2 },
                    {
                        id: 'c7-2', name: '一元二次不等式', mastery: 72, gradeMastery: 70, unmasteredCount: 6, level: 2, children: [
                            { id: 'c7-2-1', name: '一元二次不等式解法', mastery: 74, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c7-2-2', name: '恒成立问题', mastery: 66, gradeMastery: 64, unmasteredCount: 6, level: 3 }
                        ]
                    },
                    {
                        id: 'c7-3', name: '基本不等式', mastery: 62, gradeMastery: 60, unmasteredCount: 8, level: 2, children: [
                            { id: 'c7-3-1', name: '均值不等式应用', mastery: 60, gradeMastery: 58, unmasteredCount: 7, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c8', name: '立体几何', mastery: 68, gradeMastery: 66, unmasteredCount: 15, level: 1, children: [
                    {
                        id: 'c8-1', name: '空间几何体', mastery: 75, gradeMastery: 72, unmasteredCount: 5, level: 2, children: [
                            { id: 'c8-1-1', name: '表面积与体积', mastery: 78, gradeMastery: 75, unmasteredCount: 3, level: 3 },
                            { id: 'c8-1-2', name: '三视图与直观图', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 3 }
                        ]
                    },
                    {
                        id: 'c8-2', name: '位置关系', mastery: 65, gradeMastery: 63, unmasteredCount: 8, level: 2, children: [
                            { id: 'c8-2-1', name: '线面平行', mastery: 68, gradeMastery: 66, unmasteredCount: 4, level: 3 },
                            { id: 'c8-2-2', name: '线面垂直', mastery: 62, gradeMastery: 61, unmasteredCount: 6, level: 3 },
                            { id: 'c8-2-3', name: '面面平行与垂直', mastery: 60, gradeMastery: 59, unmasteredCount: 7, level: 3 }
                        ]
                    },
                    {
                        id: 'c8-3', name: '空间向量', mastery: 60, gradeMastery: 58, unmasteredCount: 8, level: 2, children: [
                            { id: 'c8-3-1', name: '空间向量运算', mastery: 58, gradeMastery: 57, unmasteredCount: 5, level: 3 },
                            { id: 'c8-3-2', name: '法向量求法', mastery: 61, gradeMastery: 59, unmasteredCount: 4, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c9', name: '解析几何', mastery: 63, gradeMastery: 61, unmasteredCount: 18, level: 1, children: [
                    {
                        id: 'c9-1', name: '直线与方程', mastery: 72, gradeMastery: 69, unmasteredCount: 6, level: 2, children: [
                            { id: 'c9-1-1', name: '斜率与倾斜角', mastery: 75, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c9-1-2', name: '直线方程', mastery: 70, gradeMastery: 68, unmasteredCount: 4, level: 3 },
                            { id: 'c9-1-3', name: '距离公式', mastery: 73, gradeMastery: 70, unmasteredCount: 3, level: 3 }
                        ]
                    },
                    {
                        id: 'c9-2', name: '圆与方程', mastery: 68, gradeMastery: 66, unmasteredCount: 6, level: 2, children: [
                            { id: 'c9-2-1', name: '圆的方程', mastery: 70, gradeMastery: 68, unmasteredCount: 3, level: 3 },
                            { id: 'c9-2-2', name: '直线与圆位置关系', mastery: 66, gradeMastery: 64, unmasteredCount: 5, level: 3 }
                        ]
                    },
                    {
                        id: 'c9-3', name: '圆锥曲线', mastery: 55, gradeMastery: 54, unmasteredCount: 12, level: 2, children: [
                            { id: 'c9-3-1', name: '椭圆', mastery: 60, gradeMastery: 58, unmasteredCount: 6, level: 3 },
                            { id: 'c9-3-2', name: '双曲线', mastery: 52, gradeMastery: 52, unmasteredCount: 8, level: 3 },
                            { id: 'c9-3-3', name: '抛物线', mastery: 56, gradeMastery: 55, unmasteredCount: 7, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c10', name: '概率统计', mastery: 73, gradeMastery: 70, unmasteredCount: 10, level: 1, children: [
                    {
                        id: 'c10-1', name: '统计', mastery: 76, gradeMastery: 73, unmasteredCount: 4, level: 2, children: [
                            { id: 'c10-1-1', name: '抽样方法', mastery: 80, gradeMastery: 77, unmasteredCount: 2, level: 3 },
                            { id: 'c10-1-2', name: '频率分布直方图', mastery: 74, gradeMastery: 71, unmasteredCount: 3, level: 3 },
                            { id: 'c10-1-3', name: '均值与方差', mastery: 72, gradeMastery: 70, unmasteredCount: 4, level: 3 }
                        ]
                    },
                    {
                        id: 'c10-2', name: '概率', mastery: 70, gradeMastery: 67, unmasteredCount: 6, level: 2, children: [
                            { id: 'c10-2-1', name: '排列组合', mastery: 62, gradeMastery: 61, unmasteredCount: 6, level: 3 },
                            { id: 'c10-2-2', name: '古典概型', mastery: 74, gradeMastery: 71, unmasteredCount: 3, level: 3 },
                            { id: 'c10-2-3', name: '事件关系与独立性', mastery: 66, gradeMastery: 64, unmasteredCount: 5, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c11', name: '导数及其应用', mastery: 58, gradeMastery: 56, unmasteredCount: 20, level: 1, children: [
                    {
                        id: 'c11-1', name: '导数概念', mastery: 64, gradeMastery: 62, unmasteredCount: 6, level: 2, children: [
                            { id: 'c11-1-1', name: '导数的定义', mastery: 66, gradeMastery: 64, unmasteredCount: 3, level: 3 },
                            { id: 'c11-1-2', name: '导数的几何意义', mastery: 62, gradeMastery: 60, unmasteredCount: 4, level: 3 }
                        ]
                    },
                    {
                        id: 'c11-2', name: '导数运算', mastery: 60, gradeMastery: 58, unmasteredCount: 8, level: 2, children: [
                            { id: 'c11-2-1', name: '基本初等函数导数', mastery: 63, gradeMastery: 61, unmasteredCount: 4, level: 3 },
                            { id: 'c11-2-2', name: '复合函数求导', mastery: 55, gradeMastery: 54, unmasteredCount: 6, level: 3 }
                        ]
                    },
                    {
                        id: 'c11-3', name: '导数应用', mastery: 52, gradeMastery: 51, unmasteredCount: 12, level: 2, children: [
                            { id: 'c11-3-1', name: '单调性与极值', mastery: 50, gradeMastery: 50, unmasteredCount: 8, level: 3 },
                            { id: 'c11-3-2', name: '最值问题', mastery: 54, gradeMastery: 52, unmasteredCount: 6, level: 3 },
                            { id: 'c11-3-3', name: '恒成立与零点', mastery: 48, gradeMastery: 49, unmasteredCount: 9, level: 3 }
                        ]
                    }
                ]
            }
        ]
    },
    abilityTree: {
        id: 'root-a', name: '高中数学核心素养', mastery: 65, gradeMastery: 62, unmasteredCount: 28, level: 0,
        children: [
            {
                id: 'a1', name: '数学运算', mastery: 72, gradeMastery: 70, unmasteredCount: 10, level: 1, children: [
                    {
                        id: 'a1-1', name: '代数计算', mastery: 75, gradeMastery: 72, unmasteredCount: 4, level: 2, children: [
                            { id: 'a1-1-1', name: '整式加减', mastery: 90, gradeMastery: 85, unmasteredCount: 1, level: 3 },
                            { id: 'a1-1-2', name: '分式化简', mastery: 60, gradeMastery: 65, unmasteredCount: 3, level: 3 }
                        ]
                    },
                    { id: 'a1-2', name: '估值计算', mastery: 68, gradeMastery: 65, unmasteredCount: 6, level: 2 }
                ]
            },
            {
                id: 'a2', name: '逻辑推理', mastery: 48, gradeMastery: 55, unmasteredCount: 15, level: 1, children: [
                    { id: 'a2-1', name: '归纳推理', mastery: 50, gradeMastery: 52, unmasteredCount: 8, level: 2 },
                    { id: 'a2-2', name: '演绎推理', mastery: 45, gradeMastery: 58, unmasteredCount: 7, level: 2 }
                ]
            },
            { id: 'a3', name: '直观想象', mastery: 88, gradeMastery: 82, unmasteredCount: 3, level: 1 },
            { id: 'a4', name: '数学建模', mastery: 65, gradeMastery: 60, unmasteredCount: 5, level: 1 }
        ]
    }
};

// 知识点 -> 作业考试明细（type: exam 考试 / assignment 作业）
const mockKPRawData = {
    "集合与逻辑": [
        { name: "2025-26学年第一次月考", qno: "1、3、7", rate: 95, gradeRate: 90, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "2、5", rate: 90, gradeRate: 88, type: 'assignment' }
    ],
    "集合运算": [
        { name: "2025-26学年第一次月考", qno: "1、3", rate: 95, gradeRate: 90, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "2", rate: 90, gradeRate: 88, type: 'assignment' }
    ],
    "并集与交集": [
        { name: "2025-26学年第一次月考", qno: "1", rate: 98, gradeRate: 92, type: 'exam' }
    ],
    "补集": [
        { name: "2025-26学年第一次月考", qno: "7", rate: 85, gradeRate: 80, type: 'exam' }
    ],
    "常用逻辑用语": [
        { name: "十一月期中联考", qno: "4、9", rate: 72, gradeRate: 75, type: 'exam' }
    ],
    "函数基础": [
        { name: "十一月期中联考", qno: "12、15", rate: 55, gradeRate: 60, type: 'exam' },
        { name: "期末模拟冲刺卷 (一)", qno: "10", rate: 58, gradeRate: 62, type: 'exam' },
        { name: "高中数学必修一同步作业 (五)", qno: "3、6", rate: 62, gradeRate: 64, type: 'assignment' }
    ],
    "三角函数": [
        { name: "2025-26学年第一次月考", qno: "18、20", rate: 80, gradeRate: 74, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "8、11", rate: 76, gradeRate: 71, type: 'assignment' }
    ],
    "指数与对数": [
        { name: "十一月期中联考", qno: "13、16", rate: 42, gradeRate: 50, type: 'exam' },
        { name: "高中数学必修一同步作业 (七)", qno: "5", rate: 48, gradeRate: 53, type: 'assignment' }
    ]
};

// 能力 -> 作业考试明细
const mockAbilityRawData = {
    "数学运算": [
        { name: "2025-26学年第一次月考", qno: "2、6", rate: 72, gradeRate: 70, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "4", rate: 68, gradeRate: 66, type: 'assignment' }
    ],
    "逻辑推理": [
        { name: "十一月期中联考", qno: "14、19", rate: 48, gradeRate: 55, type: 'exam' },
        { name: "单元检测试卷", qno: "9", rate: 52, gradeRate: 57, type: 'exam' }
    ],
    "直观想象": [
        { name: "2025-26学年第一次月考", qno: "17", rate: 88, gradeRate: 82, type: 'exam' },
        { name: "高中数学必修一同步作业 (四)", qno: "7、10", rate: 84, gradeRate: 80, type: 'assignment' }
    ],
    "数学建模": [
        { name: "期末模拟冲刺卷 (一)", qno: "21", rate: 65, gradeRate: 60, type: 'exam' },
        { name: "高中数学必修一同步作业 (八)", qno: "6", rate: 60, gradeRate: 58, type: 'assignment' }
    ]
};

// 筛选列表（作业 / 考试）——内容随学科切换，见下方 SUBJECT_SOURCE_POOLS
const ModalData = {
    assignments: [
        { id: 'a1', name: '2025年09月09日数学作业', date: '2025-09-09', checked: true },
        { id: 'a2', name: '2025年09月08日数学作业', date: '2025-09-08', checked: true },
        { id: 'a3', name: '2025年09月07日数学作业', date: '2025-09-07', checked: true },
        { id: 'a4', name: '2025年09月06日数学作业', date: '2025-09-06', checked: true },
        { id: 'a5', name: '2025年09月05日数学作业', date: '2025-09-05', checked: true },
        { id: 'a6', name: '2025年09月04日数学作业', date: '2025-09-04', checked: true },
        { id: 'a7', name: '2025年09月03日数学作业', date: '2025-09-03', checked: true },
        { id: 'a8', name: '2025年09月02日数学作业', date: '2025-09-02', checked: true },
        { id: 'a9', name: '2025年09月01日数学作业', date: '2025-09-01', checked: true },
        { id: 'a10', name: '2025年08月31日数学作业', date: '2025-08-31', checked: true },
        { id: 'a11', name: '2025年08月30日数学作业', date: '2025-08-30', checked: true },
        { id: 'a12', name: '2025年08月29日数学作业', date: '2025-08-29', checked: true }
    ],
    exams: [
        { id: 'e1', name: '2025年09月期中调研考试', date: '2025-09-20', checked: true },
        { id: 'e2', name: '2025年09月第一次月考', date: '2025-09-28', checked: true },
        { id: 'e3', name: '2025年09月单元摸底卷', date: '2025-09-12', checked: true },
        { id: 'e4', name: '2026年1月统考', date: '2026-01-15', checked: true },
        { id: 'e5', name: '高一数学入园测试', date: '2025-09-01', checked: true },
        { id: 'e6', name: '高一数学第一次周练', date: '2025-09-05', checked: true },
        { id: 'e7', name: '高一数学第二次周练', date: '2025-09-12', checked: true },
        { id: 'e8', name: '高一数学第三次周练', date: '2025-09-19', checked: true },
        { id: 'e9', name: '高一数学第四次周练', date: '2025-09-26', checked: true },
        { id: 'e10', name: '九月名校联考(1)', date: '2025-09-22', checked: true },
        { id: 'e11', name: '九月名校联考(2)', date: '2025-09-23', checked: true },
        { id: 'e12', name: '九月名校联考(3)', date: '2025-09-24', checked: true }
    ]
};

// 学情来源按学科分池：切学科时只把 ModalData 的两栏重新挂到该学科的池上，
// 勾选 / 配额 / 列表渲染 / 已选份数回显一行不用改。三学科刻意给不同的量，对应三级空态里的两种：
//   数学 24 份（默认最近 20 份）　→ 正常出图
//   语文  2 份（有任务、有批改，但题库未接入其知识体系）→ 无知识点 E1
//   英语  0 份（时间范围内没有任何作业或考试）→ 无数据 E0
// 池子各自独立持有勾选状态，切回来仍是上次的选法，不互相污染
const MATH_SOURCE_POOL = { assignments: ModalData.assignments, exams: ModalData.exams };
const SUBJECT_SOURCE_POOLS = {
    语文: {
        assignments: [
            { id: 'c-a1', name: '语文同步作业(一)', date: '2025-10-11', checked: true }
        ],
        exams: [
            { id: 'c-e1', name: '语文学科周测', date: '2025-10-25', checked: true }
        ]
    },
    英语: { assignments: [], exams: [] }
};

// 切换学科时重挂学情来源（数学没有独立池，回到它自己的两份数组）
function bindSourcePool(subject) {
    const pool = SUBJECT_SOURCE_POOLS[subject] || MATH_SOURCE_POOL;
    ModalData.assignments = pool.assignments;
    ModalData.exams = pool.exams;
}

// 统计份数上限：作业 + 考试合计最多 20 份（两栏共用一个配额，不是每栏 20）。
// 默认选中「最近 20 份」：两栏合并后按日期从新到旧取前 20，同日按列表原序（作业列在前，稳定排序）
const SOURCE_MAX_SELECT = 20;
const sourceDateDesc = (a, b) => String(b.date || '').localeCompare(String(a.date || ''));

// 年级 / 班级二级菜单
const gradeClassData = {
    '高一': ['全部班级', '1班', '2班'],
    '高二': ['全部班级', '1班', '2班'],
    '高三': ['全部班级', '1班']
};
const cascadeState = { grade: '高二', class: '1班' };   // 默认选中高二1班
let browseGrade = cascadeState.grade;                    // 面板中正在浏览的年级

// 教师任教学年（演示）：下拉只渲染学年标签；grade/cls 是该学年该班学生群体所在的年级班级，
// 仅用于按学年回查数据，页面不呈现（查询口径见 PRD XK-02）
const TEACHER_AUTH_YEARS = [
    { label: '2025-2026学年', grade: '高二', cls: '1班', current: true },
    { label: '2024-2025学年', grade: '高三', cls: '1班' },
    { label: '2023-2024学年', grade: '高一', cls: '2班' }
];

// 主模块轻量 toast（复用学生追踪的全局 #stToast 元素）
let mainToastTimer = null;
function mainToast(msg) {
    const t = document.getElementById('stToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(mainToastTimer);
    mainToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// 共性错题（带知识体系 / 维度 / 知识点 / 来源标签）
const mistakeData = [
    { id: "一、1", content: "已知集合 A = {x|x^2-3x+2=0}, B={x|1<x<3}, 则 A∩B = ?", classRate: 42, gradeRate: 45, system: 'sync', dimension: 'kp', kp: '集合与逻辑', source: '2025-26学年第一次月考' },
    { id: "二、4", content: "已知函数 f(x) = sin(wx + φ) 的部分图像如图所示，求 w 和 φ 的值。", classRate: 38, gradeRate: 40, system: 'sync', dimension: 'kp', kp: '三角函数', source: '高中数学必修一同步作业(三)' },
    { id: "三、5", content: "设 f(x) 是定义在 R 上的奇函数，当 x>0 时 f(x) = 2^x - 1，则 f(-1) = ?", classRate: 55, gradeRate: 58, system: 'sync', dimension: 'kp', kp: '函数基础', source: '单元检测试卷' },
    { id: "四、2", content: "在直角坐标系中，直线 l 过点 (1,2) 且与圆 x^2+y^2=5 相切，则 l 的方程为？", classRate: 32, gradeRate: 35, system: 'exam', dimension: 'kp', kp: '指数与对数', source: '高考模拟卷 A' }
];

const abilityMistakeData = [
    { id: "三、2", content: "利用导数证明不等式：ln(x+1) < x (x>0)。", classRate: 25, gradeRate: 30, system: 'sync', dimension: 'ability', kp: '逻辑推理', source: '同步作业(十二)' },
    { id: "四、1", content: "求四面体 ABCD 中点 E 到平面 BCD 的距离。", classRate: 52, gradeRate: 50, system: 'exam', dimension: 'ability', kp: '直观想象', source: '高考复习题册' }
];

// 知识点标签配色（错题筛选面板用）
const kpTagColors = {
    '集合与逻辑': '#3b82f6', '函数基础': '#ef4444', '指数与对数': '#f59e0b',
    '三角函数': '#10b981', '平面向量': '#f97316', '数列': '#8b5cf6',
    '不等式': '#14b8a6', '立体几何': '#06b6d4', '解析几何': '#ec4899',
    '概率统计': '#84cc16', '导数及其应用': '#6366f1',
    '数学运算': '#3b82f6', '逻辑推理': '#ef4444', '直观想象': '#10b981', '数学建模': '#f59e0b'
};

/* ---------------- 周期分析数据（整合自班级周期分析报告） ---------------- */

// 纳入统计的任务序列（时间正序，名称与学情来源 / 明细数据保持一致）
// chapter/score/submitted 为任务清单演示字段（已交口径与顶部提交率 288/276 自洽）；
// 「首要薄弱点」不在此预置：由该场题目挂接的末级知识点得分率派生（见 periodTaskWeakAtoms）
// classRate 为 null = 本班无成绩（未批改 / 缺考 / 本班未参加），不画点、不进均分（见 taskHasClassScore）
const periodTasks = [
    { name: '第一次月考', full: '2025-26学年第一次月考', date: '2025-09-28', type: 'exam', classRate: 72.4, gradeRate: 70.2, chapter: '集合与逻辑', score: 100, submitted: 48 },
    { name: '同步作业(三)', full: '高中数学必修一同步作业 (三)', date: '2025-10-09', type: 'assignment', classRate: 68.1, gradeRate: 66.8, chapter: '函数基础', score: 50, submitted: 46 },
    { name: '同步作业(五)', full: '高中数学必修一同步作业 (五)', date: '2025-10-16', type: 'assignment', classRate: 74.6, gradeRate: 72.1, chapter: '指数与对数', score: 50, submitted: 48 },
    { name: '期中联考', full: '十一月期中联考', date: '2025-11-13', type: 'exam', classRate: 63.4, gradeRate: 65.9, chapter: '函数基础', score: 100, submitted: 44 },
    { name: '同步作业(七)', full: '高中数学必修一同步作业 (七)', date: '2025-11-20', type: 'assignment', classRate: 71.3, gradeRate: 69.8, chapter: '指数与对数', score: 50, submitted: 45 },
    { name: '冲刺卷(一)', full: '期末模拟冲刺卷 (一)', date: '2025-12-11', type: 'exam', classRate: 76.8, gradeRate: 75.4, chapter: '综合测试', score: 100, submitted: 45 }
];

/* 本班「有成绩」判定与任务集合筛选（口径唯一出处）
   无成绩：得分率不是有效数字（null / undefined / 非数字），或实交 0 人（本班未参加 / 全班未交）。
   这类场次不得当作 0 分画点，也不得进入均值 / 极值 / 趋势判定 / 年级对比——
   否则一条空线会把整段结论拉偏，且在图上看起来像「本班考了 0 分」。 */
function taskHasClassScore(t) {
    return !!t && typeof t.classRate === 'number' && isFinite(t.classRate)
        && (t.submitted === undefined || t.submitted === null || t.submitted > 0);
}

// 「本班得分率」口径的唯一任务来源：趋势图 / 均值 / 极值 / 趋势判定 / 年级对比全部取此集合，
// 无成绩场次整场剔除（x 轴不占位）——各处必须同源，否则图上 5 点、卡片写 6 次均值，同一屏自相矛盾
function periodScoredTasks() {
    return periodTasks.filter(taskHasClassScore);
}

// 错因体系（仅名称 + 配色；干预文案不在此预置，统一走 causeAdviceOf 的通用指标模板，
// 保证错因种类随学科扩展时无需逐名补文案）
const CAUSE_DEFS = [
    { name: '计算失误', color: '#ef4444' },
    { name: '概念混淆', color: '#f59e0b' },
    { name: '审题不清', color: '#f97316' },
    { name: '方法选择', color: '#8b5cf6' },
    { name: '书写规范', color: '#3b82f6' },
    { name: '未作答', color: '#94a3b8' }
];

// 错因配色兜底：错因种类随学科/题目动态扩展（CAUSE_DEFS 仅为当前演示集），未预置颜色的错因按色板循环取色；
// 引用处一律走 causeColorOf，不直接读 def.color，保证任意错因集合下图表 / 图例 / tooltip 配色一致
const CAUSE_PALETTE = ['#ef4444', '#f59e0b', '#f97316', '#8b5cf6', '#3b82f6', '#94a3b8', '#10b981', '#ec4899', '#06b6d4', '#84cc16'];
function causeColorOf(def, idx) {
    return (def && def.color) || CAUSE_PALETTE[idx % CAUSE_PALETTE.length];
}
// 错因干预文案：与错因名称 / 学科完全解耦，只由「方向 + 幅度 + 末次占比 + 逐场单调性」四个通用指标驱动。
// 错因名只出现在条目头部（数据展示），不进入文案模板；任意学科新增错因种类无需补文案。
// 阈值：急升 Δ≥6 个百分点；高位末次占比 ≥30%；低位末次占比 ≤10%。优先级：急升 > 高位 > 常规；低位 > 常规。
const CAUSE_ADVICE_HIGH_SHARE = 30;
const CAUSE_ADVICE_LOW_SHARE = 10;
const CAUSE_ADVICE_SURGE = 6;
function causeAdviceOf(d) {
    const up = d.delta > 0;
    const series = d.series || [];
    const mono = series.length > 1 && series.every((v, i) => i === 0 || (up ? v >= series[i - 1] : v <= series[i - 1]));
    const dir = up
        ? (mono ? '占比逐场持续上升' : '占比波动上行')
        : (mono ? '占比逐场稳步下降' : '占比波动回落');
    if (up) {
        if (d.delta >= CAUSE_ADVICE_SURGE) return `${dir}，升幅达 ${d.delta} 个百分点：建议先复盘近期任务中该错因的典型题、定位共性触发条件，再安排专项干预`;
        if (d.to >= CAUSE_ADVICE_HIGH_SHARE) return `${dir}且末次占比已 ≥${CAUSE_ADVICE_HIGH_SHARE}%：建议列为本周期首要干预错因，短时高频专项讲练 + 下周期复测验证`;
        return `${dir}：建议安排短时、高频率的针对性讲练，并在下周期复测验证是否退出上升名单`;
    }
    if (d.to <= CAUSE_ADVICE_LOW_SHARE) return `${dir}且末次占比已 ≤${CAUSE_ADVICE_LOW_SHARE}%：干预见效，转为滚动观察，把课时让给上升错因`;
    return `${dir}：保持当前干预节奏并持续观察，防止反弹`;
}

// 每次任务的错因占比（行 = 任务，列 = CAUSE_DEFS 顺序）
const causeMatrix = [
    [28, 26, 16, 14, 10, 6],
    [30, 24, 15, 14, 11, 6],
    [32, 23, 14, 14, 11, 6],
    [33, 21, 13, 15, 12, 6],
    [35, 20, 13, 15, 11, 6],
    [37, 19, 12, 14, 12, 6]
];

/* ================= 末级知识点图谱 · 题目挂接 · 周期派生引擎 =================
   数据基座：《维度标签数据-高中数学.xlsx》「同步知识点」表。每条末级知识点记录三项元数据：
   ① 目录 id（表内原始 id，可与教研标签体系回查）、② 末级知识点名称（表内目录名）、
   ③ kp 归属（该末级知识点挂在 kpTree 的哪个末级节点下，即页面「考核项」）。
   题目按「一题多标签」组织：每道题可同时挂接多个末级知识点与多项能力素养（题库第 3/4 字段），
   于是节点得分率、达标率、顽固薄弱、提交率全部由作答数据聚合派生（见 buildPeriodModel），
   页面不再出现硬编码的结果数字。链路：题目失分率 → 末级知识点 → 考核项（kpTree 末级节点）→ 父节点回算。
   达标线取「掌握」档下限（3 档 / 4 档均为 80%），见 MASTERY_PRESETS。 */

// 末级知识点：[xlsx 目录 id, 末级知识点, 归属 kpTree 末级节点, 模块]
const KP_ATOM_ROWS = [
    /* —— 集合与常用逻辑用语 —— */
    ['9902', '集合间的基本关系', '子集与真子集', '集合与逻辑'],
    ['302548', '集合的子集、真子集个数', '子集与真子集', '集合与逻辑'],
    ['302484', '并集的运算', '并集与交集', '集合与逻辑'],
    ['302489', '交集的运算', '并集与交集', '集合与逻辑'],
    ['302496', '并集交集的混合运算', '并集与交集', '集合与逻辑'],
    ['302560', '集合的基本运算的新定义题', '并集与交集', '集合与逻辑'],
    ['302504', '全集与补集', '补集', '集合与逻辑'],
    ['302508', '交、并、补混合运算', '补集', '集合与逻辑'],
    ['302513', '充分条件、必要条件的判断', '充分与必要条件', '集合与逻辑'],
    ['302520', '利用充分、必要条件求参数范围', '充分与必要条件', '集合与逻辑'],
    ['302526', '充要条件的相关证明', '充分与必要条件', '集合与逻辑'],
    ['302528', '全称量词命题及真假判断', '全称与存在量词', '集合与逻辑'],
    ['302533', '全称量词命题的否定', '全称与存在量词', '集合与逻辑'],
    ['302536', '存在量词命题的否定', '全称与存在量词', '集合与逻辑'],
    /* —— 函数的概念与性质 —— */
    ['302698', '函数概念的理解', '对应关系与解析式', '函数基础'],
    ['302745', '待定系数法求函数解析式', '对应关系与解析式', '函数基础'],
    ['302749', '换元法求函数解析式', '对应关系与解析式', '函数基础'],
    ['302714', '求具体函数的定义域', '定义域值域', '函数基础'],
    ['302715', '求抽象函数的定义域', '定义域值域', '函数基础'],
    ['302728', '观察法求函数的值域', '定义域值域', '函数基础'],
    ['302731', '换元法求函数的值域', '定义域值域', '函数基础'],
    ['302770', '分段函数求函数值', '分段函数', '函数基础'],
    ['302772', '分段函数求参数值或范围', '分段函数', '函数基础'],
    ['302787', '判断函数的单调性', '单调性', '函数基础'],
    ['302790', '用定义判断及证明函数的单调性', '单调性', '函数基础'],
    ['302797', '由解析式求函数的单调区间', '单调性', '函数基础'],
    ['302801', '根据函数单调性比较大小', '单调性', '函数基础'],
    ['302850', '利用定义判断(证明)函数的奇偶性', '奇偶性', '函数基础'],
    ['302863', '利用奇偶性求函数值', '奇偶性', '函数基础'],
    ['302858', '利用奇偶性求参数值', '奇偶性', '函数基础'],
    ['302821', '利用函数的单调性求最值(值域)', '最值', '函数基础'],
    ['302827', '换元法求函数的最值(值域)', '最值', '函数基础'],
    ['302828', '分类讨论求函数的最值(值域)', '最值', '函数基础'],
    /* —— 指数函数与对数函数 —— */
    ['303017', '根式化简求值', '指数幂运算', '指数与对数'],
    ['303023', '根式与分数指数幂的互化', '指数幂运算', '指数与对数'],
    ['303024', '利用分数指数幂的运算性质化简求值', '指数幂运算', '指数与对数'],
    ['303032', '指数函数的判断', '指数函数', '指数与对数'],
    ['303040', '与指数函数有关的定义域问题', '指数函数', '指数与对数'],
    ['303041', '与指数函数有关的值域问题', '指数函数', '指数与对数'],
    ['303053', '指数函数的单调性', '指数函数', '指数与对数'],
    ['303051', '指数函数的应用（比较大小）', '指数函数', '指数与对数'],
    ['303075', '对数的运算', '对数运算法则', '指数与对数'],
    ['303076', '对数运算性质的应用', '对数运算法则', '指数与对数'],
    ['303071', '利用对数式性质求值', '对数运算法则', '指数与对数'],
    ['303079', '利用换底公式计算求值', '换底公式', '指数与对数'],
    ['303093', '求对数函数的定义域', '对数函数', '指数与对数'],
    ['303105', '对数型函数单调性的判断', '对数函数', '指数与对数'],
    ['303115', '与对数函数有关的奇偶性问题', '对数函数', '指数与对数'],
    /* —— 三角函数 —— */
    ['303236', '角度制化成弧度制', '角度与弧度互化', '三角函数'],
    ['303237', '弧度制化成角度制', '角度与弧度互化', '三角函数'],
    ['303219', '判断角在哪个象限', '象限角判断', '三角函数'],
    ['303266', '已知函数值，求其他的三角函数值', '同角基本关系', '三角函数'],
    ['303268', '利用同角三角函数的关系，化简三角函数式', '同角基本关系', '三角函数'],
    ['303289', '利用诱导公式，求已知角的三角函数值', '诱导公式', '三角函数'],
    ['303299', '利用诱导公式进行化简求值', '诱导公式', '三角函数'],
    ['303405', '根据两角和的正弦公式求函数值', '和差角公式', '三角函数'],
    ['303441', '二倍角的余弦公式', '二倍角公式', '三角函数'],
    ['25917', '正弦函数的单调性及应用', '正弦函数图像与性质', '三角函数'],
    ['26282', '求余弦（型）函数的周期', '余弦函数图像与性质', '三角函数'],
    ['303381', '求正切(型)函数的单调区间', '正切函数图像与性质', '三角函数'],
    ['303497', '当 ω=1 时，正弦型函数x轴平移问题', '图像变换', '三角函数']
];

// 周期题库：[满分, 预期失分率, 挂接末级知识点[], 挂接能力素养[]]；一组 = 一次任务，顺序与 periodTasks 一致
// 预期失分率为虚拟作答数据的设计值，构建时按 δ 整体平移校准，使「整卷分值加权得分率 = 任务表得分率」
const PERIOD_QUESTION_BANK = [
    [   // 第一次月考 · 集合与逻辑 · 100 分 · 得分率 72.4
        [5, 18, ['并集的运算'], ['演绎推理']],
        [5, 22, ['交集的运算'], ['演绎推理']],
        [5, 30, ['集合的子集、真子集个数'], ['归纳推理']],
        [10, 25, ['全集与补集'], ['演绎推理']],
        [10, 38, ['并集交集的混合运算'], ['整式加减', '演绎推理']],
        [10, 32, ['交、并、补混合运算'], ['分式化简']],
        [12, 34, ['充分条件、必要条件的判断'], ['归纳推理', '演绎推理']],
        [13, 48, ['利用充分、必要条件求参数范围'], ['演绎推理']],
        [15, 24, ['全称量词命题及真假判断'], ['归纳推理']],
        [15, 35, ['全称量词命题的否定'], ['归纳推理', '演绎推理']]
    ],
    [   // 同步作业(三) · 函数基础 · 50 分 · 得分率 68.1
        [5, 10, ['函数概念的理解'], ['整式加减']],
        [5, 12, ['求具体函数的定义域'], ['分式化简']],
        [4, 8, ['待定系数法求函数解析式'], ['整式加减']],
        [5, 50, ['观察法求函数的值域'], ['估值计算']],
        [6, 58, ['换元法求函数的值域'], ['分式化简', '估值计算']],
        [7, 44, ['判断函数的单调性'], ['演绎推理']],
        [7, 42, ['用定义判断及证明函数的单调性'], ['演绎推理']],
        [5, 20, ['求抽象函数的定义域'], ['演绎推理']],
        [6, 46, ['利用函数的单调性求最值(值域)'], ['估值计算', '演绎推理']]
    ],
    [   // 同步作业(五) · 指数与对数 · 50 分 · 得分率 74.6
        [5, 10, ['根式化简求值'], ['分式化简']],
        [5, 12, ['根式与分数指数幂的互化'], ['分式化简']],
        [5, 14, ['利用分数指数幂的运算性质化简求值'], ['分式化简', '整式加减']],
        [5, 16, ['对数的运算'], ['整式加减']],
        [5, 18, ['指数函数的判断'], ['估值计算']],
        [8, 40, ['指数函数的应用（比较大小）'], ['估值计算']],
        [8, 46, ['与指数函数有关的值域问题'], ['估值计算']],
        [9, 58, ['求对数函数的定义域'], ['分式化简', '演绎推理']]
    ],
    [   // 期中联考 · 函数基础 · 100 分 · 得分率 63.4
        [5, 18, ['函数概念的理解'], ['整式加减']],
        [4, 22, ['求具体函数的定义域'], ['分式化简']],
        [13, 56, ['换元法求函数的值域'], ['分式化简', '估值计算']],
        [12, 50, ['利用函数的单调性求最值(值域)'], ['估值计算', '演绎推理']],
        [12, 50, ['用定义判断及证明函数的单调性'], ['演绎推理']],
        [10, 48, ['由解析式求函数的单调区间'], ['演绎推理']],
        [10, 50, ['利用定义判断(证明)函数的奇偶性'], ['演绎推理', '直观想象']],
        [10, 54, ['对数型函数单调性的判断'], ['演绎推理', '直观想象']],
        [12, 38, ['指数函数的单调性'], ['演绎推理']],
        [12, 32, ['利用奇偶性求函数值'], ['整式加减', '演绎推理']]
    ],
    [   // 同步作业(七) · 指数与对数 · 50 分 · 得分率 71.3
        [5, 12, ['指数函数的判断'], ['估值计算']],
        [5, 14, ['与指数函数有关的定义域问题'], ['分式化简']],
        [8, 46, ['与指数函数有关的值域问题'], ['估值计算']],
        [8, 50, ['指数函数的应用（比较大小）'], ['估值计算', '演绎推理']],
        [6, 16, ['对数的运算'], ['整式加减']],
        [6, 18, ['利用对数式性质求值'], ['整式加减', '分式化简']],
        [6, 20, ['求对数函数的定义域'], ['分式化简']],
        [6, 52, ['对数型函数单调性的判断'], ['演绎推理']]
    ],
    [   // 期末模拟冲刺卷(一) · 综合测试 · 100 分 · 得分率 76.8
        [5, 10, ['集合间的基本关系'], ['演绎推理']],
        [5, 12, ['并集的运算'], ['演绎推理']],
        [5, 14, ['交集的运算'], ['演绎推理']],
        [8, 16, ['充分条件、必要条件的判断'], ['归纳推理', '演绎推理']],
        [10, 48, ['判断函数的单调性'], ['演绎推理']],
        [10, 30, ['利用定义判断(证明)函数的奇偶性'], ['演绎推理', '直观想象']],
        [12, 22, ['指数函数的应用（比较大小）'], ['估值计算']],
        [15, 24, ['对数的运算'], ['整式加减']],
        [18, 20, ['正弦函数的单调性及应用'], ['直观想象']],
        [12, 50, ['利用函数的单调性求最值(值域)'], ['估值计算', '演绎推理']]
    ]
];


// 考核项 × 任务 失分率矩阵（null = 该场未考查，与「无失分」区分）；由 buildPeriodModel 从题库派生填充
let heatData = { kp: [], ability: [] };

const CLASS_SIZE = 48;   // 班级人数（每场任务应交人次 = 班级人数）
const PERIOD_HALF_LIFE = 30;   // 半衰期（天）：周期知识点得分率的时间衰减参数

const PERIOD_MODEL = {
    built: false,
    atoms: [],          // 末级知识点（含派生失分率 / 掌握度 / 顽强场次）
    atomByName: {},
    mSet: [],           // 本周期题目挂接集合（达标率分母）：kpTree 末级节点
    ability: [],        // 能力维度考核项（由题目能力标签聚合派生）
    tasks: [],          // 每场任务校准后的题目
    submit: null,       // 提交率
    prev: null,         // 上一周期对比
    reach: null         // 达标分布
};

// 半衰权重 w = 0.5^(距锚点天数 / H)，锚点 = 周期内最后一次任务日期
function periodWeight(dateStr, anchor) {
    const days = Math.max(0, (anchor - new Date(dateStr + 'T00:00:00')) / 86400000);
    return Math.pow(0.5, days / PERIOD_HALF_LIFE);
}

// 失分率校准：整体平移 δ，使「整卷分值加权得分率 = 任务表得分率」，避免页面出现两套整卷口径
function calibrateLoss(bank, targetLoss) {
    if (!bank || !bank.length) return [];
    const wsum = bank.reduce((a, q) => a + q[0], 0) || 1;
    const mean = bank.reduce((a, q) => a + q[0] * q[1], 0) / wsum;
    const delta = targetLoss - mean;
    return bank.map(q => ({
        score: q[0],
        loss: Math.round(Math.min(96, Math.max(2, q[1] + delta)) * 10) / 10,
        atoms: q[2] || [],
        abilities: q[3] || []
    }));
}

// 掌握度 = 100 − Σ(w·失分率)/Σw；无有效场次数返回 null（不猜值）
function masteryFrom(values, taskDates, anchor) {
    let ws = 0, acc = 0, cnt = 0;
    values.forEach((v, i) => {
        if (v === null || v === undefined) return;
        const w = periodWeight(taskDates[i], anchor);
        ws += w; acc += w * (100 - v); cnt++;
    });
    return { mastery: ws ? Math.round(acc / ws * 10) / 10 : null, cnt };
}

// 叶子失分率：同一场挂接该节点的全部题目按分值加权
function leafLossMatrix(tasks, atomByName) {
    const out = {};
    tasks.forEach((qs, ti) => {
        const acc = {};
        qs.forEach(q => {
            (q.atoms || []).forEach(nm => {
                const a = atomByName[nm];
                if (!a) return;
                const o = acc[a.kp] || (acc[a.kp] = { w: 0, s: 0 });
                o.w += q.score; o.s += q.score * q.loss;
            });
        });
        Object.keys(acc).forEach(kp => {
            if (!out[kp]) out[kp] = new Array(tasks.length).fill(null);
            out[kp][ti] = Math.round(acc[kp].s / acc[kp].w * 10) / 10;
        });
    });
    return out;
}

// 能力失分率：同一场挂接该能力标签的全部题目按分值加权（能力素养题内独立标注）
function abilityLossMatrix(tasks, names) {
    const idx = {};
    names.forEach((n, i) => (idx[n] = i));
    const values = names.map(() => new Array(tasks.length).fill(null));
    tasks.forEach((qs, ti) => {
        const acc = {};
        qs.forEach(q => {
            (q.abilities || []).forEach(nm => {
                if (idx[nm] === undefined) return;
                const o = acc[nm] || (acc[nm] = { w: 0, s: 0 });
                o.w += q.score; o.s += q.score * q.loss;
            });
        });
        Object.keys(acc).forEach(nm => { values[idx[nm]][ti] = Math.round(acc[nm].s / acc[nm].w * 10) / 10; });
    });
    return values;
}

// 由一张「考核项 × 任务」矩阵得出考核项统计行
function periodRowsOf(names, matrix, pathOf, taskDates, anchor) {
    return names.map((nm, i) => {
        const values = matrix[i] || matrix[nm];
        const valid = values.filter(v => v !== null);
        const m = masteryFrom(values, taskDates, anchor);
        return {
            name: nm,
            values,
            mastery: m.mastery,
            nTask: m.cnt,
            covered: m.cnt > 0,
            avgLoss: valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length * 10) / 10 : null,
            heavyCnt: values.filter(v => v !== null && v >= 40).length,
            path: pathOf(nm)
        };
    });
}

// 周期派生模型：一次构建，全局复用（幂等）
function buildPeriodModel() {
    if (PERIOD_MODEL.built) return PERIOD_MODEL;
    PERIOD_MODEL.built = true;

    const dates = periodTasks.map(t => t.date);
    // 锚点取「最后一个本班有成绩的场次」：末尾若挂了未出分的任务，不能把整段半衰权重一并推远
    const scoredDates = periodScoredTasks().map(t => t.date);
    const anchor = new Date((scoredDates[scoredDates.length - 1] || dates[dates.length - 1]) + 'T00:00:00');
    // 无本班成绩的场次不建题目：calibrateLoss 拿不到有效目标得分率（100 − null = 100），
    // 会把该场每道题的失分率都拉到 96% 灌进热力矩阵
    const tasks = periodTasks.map((t, i) => taskHasClassScore(t)
        ? calibrateLoss(PERIOD_QUESTION_BANK[i] || [], Math.round((100 - t.classRate) * 10) / 10)
        : []);
    PERIOD_MODEL.tasks = tasks;

    /* ① 末级知识点：题目挂接即证据；未挂接的本期无数据，不给掌握度 */
    PERIOD_MODEL.atomByName = {};
    PERIOD_MODEL.atoms = KP_ATOM_ROWS.map(r => {
        const atom = { id: r[0], name: r[1], kp: r[2], module: r[3], values: new Array(tasks.length).fill(null) };
        PERIOD_MODEL.atomByName[atom.name] = atom;
        return atom;
    });
    tasks.forEach((qs, ti) => {
        const acc = {};
        qs.forEach(q => {
            (q.atoms || []).forEach(nm => {
                const a = PERIOD_MODEL.atomByName[nm];
                if (!a) return;
                const o = acc[nm] || (acc[nm] = { w: 0, s: 0, c: 0 });
                o.w += q.score; o.s += q.score * q.loss; o.c++;
            });
        });
        Object.keys(acc).forEach(nm => {
            const a = PERIOD_MODEL.atomByName[nm];
            a.values[ti] = Math.round(acc[nm].s / acc[nm].w * 10) / 10;
            a.qCnt = (a.qCnt || 0) + acc[nm].c;
        });
    });
    PERIOD_MODEL.atoms.forEach(a => {
        const m = masteryFrom(a.values, dates, anchor);
        const valid = a.values.filter(v => v !== null);
        a.mastery = m.mastery;
        a.nTask = m.cnt;
        a.covered = m.cnt > 0;
        a.qCnt = a.qCnt || 0;
        a.avgLoss = valid.length ? Math.round(valid.reduce((x, y) => x + y, 0) / valid.length * 10) / 10 : null;
        a.heavyCnt = a.values.filter(v => v !== null && v >= 40).length;
        a.path = a.module + ' / ' + a.kp + ' / ' + a.name;
    });

    /* ② 考核项（kpTree 末级节点）= 达标率统计单元：失分率由所辖末级知识点按题次聚合 */
    const kpLeaves = flattenTree(AppData.kpTree, true).filter(n => !n.children || !n.children.length);
    const leafLoss = leafLossMatrix(tasks, PERIOD_MODEL.atomByName);
    const kpModuleOf = nm => {
        const a = PERIOD_MODEL.atoms.find(x => x.kp === nm && x.covered) || PERIOD_MODEL.atoms.find(x => x.kp === nm);
        return a ? a.module : '';
    };
    const kpPathOf = nm => kpModuleOf(nm) + ' / ' + nm;
    const kpNames = kpLeaves.map(n => n.name).filter(nm => leafLoss[nm]);
    PERIOD_MODEL.mSet = periodRowsOf(kpNames, kpNames.map(nm => leafLoss[nm]), kpPathOf, dates, anchor);

    /* ③ 把派生掌握度写回体系树：末级节点取派生值，父节点只由「有派生值的子节点」回算
       （未覆盖子树保留静态基线，避免把「暂无证据」当成「已掌握/未掌握」） */
    const derived = new Set();
    PERIOD_MODEL.mSet.forEach(r => {
        derived.add(r.name);
        const node = kpLeaves.find(n => n.name === r.name);
        if (node) { node.mastery = r.mastery; node.derived = true; node.nTask = r.nTask; }
    });
    const rollUp = (n) => {
        if (!n.children || !n.children.length) return;
        n.children.forEach(rollUp);
        const kids = n.children.filter(c => derived.has(c.name));
        if (!kids.length) return;
        n.mastery = Math.round(kids.reduce((a, c) => a + c.mastery, 0) / kids.length * 10) / 10;
        n.derived = true;
        derived.add(n.name);
    };
    rollUp(AppData.kpTree);

    /* ④ 能力维度：题目能力标签 → 能力叶子掌握度；父节点同样只由有值子节点回算 */
    const abLeaves = flattenTree(AppData.abilityTree, true).filter(n => !n.children || !n.children.length);
    const abNames = abLeaves.map(n => n.name);
    const abMatrix = abilityLossMatrix(tasks, abNames);
    PERIOD_MODEL.ability = periodRowsOf(abNames, abMatrix, nm => '高中数学核心素养 / ' + nm, dates, anchor)
        .filter(r => r.covered);
    const abDerived = new Set(PERIOD_MODEL.ability.map(r => r.name));
    PERIOD_MODEL.ability.forEach(r => {
        const node = abLeaves.find(n => n.name === r.name);
        if (node) { node.mastery = r.mastery; node.derived = true; }
    });
    const abRollUp = (n) => {
        if (!n.children || !n.children.length) return;
        n.children.forEach(abRollUp);
        const kids = n.children.filter(c => abDerived.has(c.name));
        if (!kids.length) return;
        n.mastery = Math.round(kids.reduce((a, c) => a + c.mastery, 0) / kids.length * 10) / 10;
        n.derived = true;
        abDerived.add(n.name);
    };
    abRollUp(AppData.abilityTree);

    /* ⑤ 热力演进矩阵：考核项 = 本周期实际挂接到题目的节点（未考查项不进矩阵） */
    heatData = {
        kp: PERIOD_MODEL.mSet.map(r => ({ name: r.name, module: kpModuleOf(r.name), path: r.path, values: r.values })),
        ability: PERIOD_MODEL.ability.map(r => ({ name: r.name, module: '高中数学核心素养', path: r.path, values: r.values }))
    };

    /* ⑥ 提交率：实交人次 ÷ 应交人次（应交 = 班级人数 × 任务数） */
    const should = CLASS_SIZE * periodTasks.length;
    const done = periodTasks.reduce((a, t) => a + (t.submitted || 0), 0);
    PERIOD_MODEL.submit = { should, done, missing: should - done, rate: should ? Math.round(done / should * 1000) / 10 : 0 };
    return PERIOD_MODEL;
}

// 懒构建：任何消费入口先调用，避免与后续 const 定义的初始化顺序冲突
function ensurePeriodModel() {
    if (!PERIOD_MODEL.built) buildPeriodModel();
    return PERIOD_MODEL;
}

/* ---------------- 知识点关联图谱数据 ---------------- */

// 关系类型定义：颜色 / 线型 / 是否有向（结构边为树状父子，单独开关控制）
const KP_RELATION_DEFS = {
    prerequisite: { name: '前置 / 后续知识', short: '前置', color: '#3b82f6', lineType: 'solid', width: 1.6, directed: true },
    confusable: { name: '易混淆知识点', short: '易混', color: '#f59e0b', lineType: 'dashed', width: 1.4, directed: false },
    examAbility: { name: '考查能力', short: '考查', color: '#8b5cf6', lineType: 'dotted', width: 1.2, directed: true },
    requireAbility: { name: '依赖能力', short: '依赖', color: '#d946ef', lineType: 'dotted', width: 1.2, directed: true },
    questionType: { name: '考查题型', short: '题型', color: '#10b981', lineType: 'dotted', width: 1.1, directed: true },
    method: { name: '常用方法', short: '方法', color: '#f97316', lineType: 'dashed', width: 1.2, directed: true },
    errorPoint: { name: '易错点', short: '易错', color: '#ef4444', lineType: 'dashed', width: 1.2, directed: true },
    structure: { name: '树状结构', short: '结构', color: '#cbd5e1', lineType: 'solid', width: 1, directed: false }
};

// 关联节点池（能力 / 题型 / 方法 / 易错点）：形状与颜色定义
// 【现仅作类型元数据】这四类关联节点已不在画布渲染（不再占节点、不再连边），仅在知识点详情面板的
// 分类清单中可见；其中能力是另一个维度的考核单元（自身有周期得分率），题型 / 方法 / 易错点是题库标签
const KG_EXTRA_NODE_DEFS = {
    ability: { kindLabel: '能力', symbol: 'roundRect', size: [46, 22], color: '#6366f1', rels: ['examAbility', 'requireAbility'] },
    question: { kindLabel: '题型', symbol: 'rect', size: [34, 17], color: '#10b981', rels: ['questionType'] },
    method: { kindLabel: '方法', symbol: 'diamond', size: 17, color: '#f97316', rels: ['method'] },
    error: { kindLabel: '易错点', symbol: 'triangle', size: 15, color: '#ef4444', rels: ['errorPoint'] }
};

// 画布可见关系：只有知识点 ↔ 知识点（前置/后续、易混淆）会画成连线；
// 能力 / 题型 / 方法 / 易错点类关系不进画布，仅在知识点详情面板呈现；
// 最终哪些关系存在、何类型，以题库实际标注为准（未标注则图上无边、面板无该项）
const KG_CANVAS_RELATIONS = ['prerequisite', 'confusable'];

// 说明：图谱节点 / 左侧目录不再按模块类型着色（原 KG_MODULE_COLORS 模块色板、ABILITY_MODULE_COLORS 能力色板已移除），
// 知识点颜色统一由掌握情况决定（statusOf → masteryTierHex；暂无作答证据恒灰），见 kpHexOf

// 知识点关联数据：prerequisite 前置 / confusable 易混淆 / examAbility 考查能力 /
// requireAbility 依赖能力 / questionType 考查题型 / methods 常用方法 / errorPoints 易错点
// 后续知识由前置关系自动反向推导，不重复维护
const kpRelations = {
    /* —— 集合与逻辑 —— */
    '集合运算': { prerequisite: [], confusable: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '并集与交集': { prerequisite: ['子集与真子集'], confusable: ['补集'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '补集': { prerequisite: ['并集与交集'], confusable: ['并集与交集'], examAbility: ['数学运算'], questionType: ['选择题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '子集与真子集': { prerequisite: [], examAbility: ['逻辑推理'], questionType: ['选择题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '常用逻辑用语': { prerequisite: ['集合运算'], examAbility: ['逻辑推理'], questionType: ['选择题'] },
    '充分与必要条件': { prerequisite: ['常用逻辑用语'], confusable: ['全称与存在量词'], examAbility: ['逻辑推理'], questionType: ['选择题'], errorPoints: ['混淆充分与必要方向'] },
    '全称与存在量词': { prerequisite: ['常用逻辑用语'], confusable: ['充分与必要条件'], examAbility: ['逻辑推理'], questionType: ['选择题'] },

    /* —— 函数基础 —— */
    '函数的概念': { prerequisite: ['集合运算'], confusable: [], examAbility: ['数学运算', '数学建模'], requireAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'] },
    '定义域值域': { prerequisite: ['函数的概念', '集合运算'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['忽略定义域限制'] },
    '对应关系与解析式': { prerequisite: ['函数的概念'], examAbility: ['数学运算'], questionType: ['填空题'], methods: ['待定系数法'] },
    '分段函数': { prerequisite: ['函数的概念', '对应关系与解析式'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['分类讨论'], errorPoints: ['分类讨论遗漏'] },
    '函数性质': { prerequisite: ['函数的概念'], requireAbility: ['逻辑推理', '直观想象'] },
    '单调性': { prerequisite: ['函数的概念'], examAbility: ['逻辑推理'], requireAbility: ['直观想象'], questionType: ['选择题', '解答题'], methods: ['数形结合'], errorPoints: ['忽略定义域限制', '分类讨论遗漏'] },
    '奇偶性': { prerequisite: ['函数的概念'], examAbility: ['逻辑推理', '直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '最值': { prerequisite: ['单调性'], examAbility: ['数学运算'], questionType: ['填空题', '解答题'], methods: ['数形结合', '分类讨论'], errorPoints: ['忽略定义域限制'] },

    /* —— 指数与对数 —— */
    '指数运算': { prerequisite: ['函数的概念'], examAbility: ['数学运算'] },
    '指数幂运算': { prerequisite: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '指数函数': { prerequisite: ['函数的概念', '指数幂运算'], confusable: ['对数函数'], examAbility: ['直观想象', '数学运算'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['忽略底数取值范围讨论'] },
    '对数运算': { prerequisite: ['指数运算'], examAbility: ['数学运算'] },
    '对数运算法则': { prerequisite: ['指数幂运算'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '对数函数': { prerequisite: ['函数的概念', '对数运算法则'], confusable: ['指数函数'], examAbility: ['直观想象', '数学运算'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['忽略真数取值范围'] },
    '换底公式': { prerequisite: ['对数运算法则'], examAbility: ['数学运算'], questionType: ['选择题'], errorPoints: ['运算符号错误'] },

    /* —— 三角函数 —— */
    '任意角与弧度制': { prerequisite: [] },
    '角度与弧度互化': { prerequisite: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['弧度与角度混用'] },
    '象限角判断': { prerequisite: ['角度与弧度互化'], examAbility: ['直观想象', '逻辑推理'], questionType: ['选择题'], errorPoints: ['弧度与角度混用'] },
    '三角恒等变换': { prerequisite: ['任意角与弧度制'], examAbility: ['数学运算'] },
    '同角基本关系': { prerequisite: ['象限角判断'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '诱导公式': { prerequisite: ['同角基本关系'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'], errorPoints: ['运算符号错误'] },
    '和差角公式': { prerequisite: ['诱导公式'], examAbility: ['数学运算'], questionType: ['选择题', '解答题'], methods: ['转化与化归'] },
    '二倍角公式': { prerequisite: ['和差角公式'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['转化与化归'] },
    '三角函数图像': { prerequisite: ['任意角与弧度制', '三角恒等变换'], examAbility: ['直观想象'] },
    '正弦函数图像与性质': { prerequisite: ['同角基本关系'], examAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '余弦函数图像与性质': { prerequisite: ['正弦函数图像与性质'], confusable: ['正弦函数图像与性质'], examAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '正切函数图像与性质': { prerequisite: ['诱导公式'], confusable: ['正弦函数图像与性质'], examAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['忽略定义域限制'] },
    '图像变换': { prerequisite: ['正弦函数图像与性质', '余弦函数图像与性质'], examAbility: ['直观想象'], requireAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['图像平移方向记反'] },

    /* —— 平面向量 —— */
    '向量的概念': { prerequisite: [] },
    '向量的模': { prerequisite: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'] },
    '相等向量与共线向量': { prerequisite: ['向量的模'], examAbility: ['逻辑推理'], questionType: ['选择题'] },
    '单位向量': { prerequisite: ['向量的模'], examAbility: ['数学运算'], questionType: ['选择题'] },
    '向量的运算': { prerequisite: ['向量的概念'], examAbility: ['数学运算'] },
    '向量加减法': { prerequisite: ['相等向量与共线向量'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['运算符号错误'] },
    '数乘运算': { prerequisite: ['向量加减法'], examAbility: ['数学运算'], questionType: ['选择题'], methods: ['数形结合'] },
    '数量积运算': { prerequisite: ['数乘运算', '同角基本关系'], examAbility: ['数学运算'], requireAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'], errorPoints: ['夹角范围误判'] },
    '向量的应用': { prerequisite: ['向量的运算', '三角恒等变换'] },
    '向量法解几何': { prerequisite: ['数量积运算'], examAbility: ['直观想象', '逻辑推理'], requireAbility: ['逻辑推理', '直观想象'], questionType: ['解答题', '证明题'], methods: ['坐标法', '转化与化归'] },
    '解三角形': { prerequisite: ['数量积运算', '正弦函数图像与性质'], examAbility: ['数学运算', '数学建模'], questionType: ['解答题', '应用题'], methods: ['转化与化归'], errorPoints: ['分类讨论遗漏'] },

    /* —— 数列 —— */
    '数列的概念': { prerequisite: ['函数的概念'] },
    '通项公式': { prerequisite: ['函数的概念'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['归纳法'] },
    '递推关系': { prerequisite: ['通项公式'], examAbility: ['逻辑推理'], questionType: ['选择题'], methods: ['归纳法', '构造法'] },
    '等差数列': { prerequisite: ['数列的概念'], examAbility: ['数学运算'] },
    '等差数列通项与求和': { prerequisite: ['通项公式'], examAbility: ['数学运算'], questionType: ['选择题', '解答题'], methods: ['转化与化归'] },
    '等差数列性质应用': { prerequisite: ['等差数列通项与求和'], examAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], errorPoints: ['忽略数列首项检验'] },
    '等比数列': { prerequisite: ['等差数列'], examAbility: ['数学运算'] },
    '等比数列通项与求和': { prerequisite: ['等差数列通项与求和'], examAbility: ['数学运算'], questionType: ['选择题', '解答题'], errorPoints: ['忽略公比为 1 的讨论'] },
    '等比数列性质应用': { prerequisite: ['等比数列通项与求和'], confusable: ['等差数列性质应用'], examAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], errorPoints: ['忽略公比为 1 的讨论'] },

    /* —— 不等式 —— */
    '不等式性质': { prerequisite: [], examAbility: ['逻辑推理'], questionType: ['选择题'] },
    '一元二次不等式': { prerequisite: ['函数的概念'], examAbility: ['数学运算', '直观想象'] },
    '一元二次不等式解法': { prerequisite: ['函数的概念'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['区间端点取舍错误'] },
    '恒成立问题': { prerequisite: ['一元二次不等式解法', '单调性'], examAbility: ['逻辑推理', '数学运算'], requireAbility: ['逻辑推理', '数学建模'], questionType: ['选择题', '解答题'], methods: ['分类讨论', '构造法'], errorPoints: ['分类讨论遗漏'] },
    '基本不等式': { prerequisite: ['不等式性质'], examAbility: ['数学运算'] },
    '均值不等式应用': { prerequisite: ['不等式性质'], examAbility: ['数学运算'], questionType: ['选择题', '填空题', '解答题'], methods: ['转化与化归'], errorPoints: ['忽略取等条件'] },

    /* —— 立体几何 —— */
    '空间几何体': { prerequisite: [] },
    '三视图与直观图': { prerequisite: [], examAbility: ['直观想象'], requireAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '表面积与体积': { prerequisite: ['三视图与直观图'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'] },
    '位置关系': { prerequisite: ['空间几何体'] },
    '线面平行': { prerequisite: ['三视图与直观图'], examAbility: ['逻辑推理'], requireAbility: ['逻辑推理'], questionType: ['解答题', '证明题'], methods: ['转化与化归'] },
    '线面垂直': { prerequisite: ['线面平行'], examAbility: ['逻辑推理'], requireAbility: ['逻辑推理', '直观想象'], questionType: ['解答题', '证明题'], methods: ['转化与化归'] },
    '面面平行与垂直': { prerequisite: ['线面垂直'], examAbility: ['逻辑推理'], requireAbility: ['逻辑推理'], questionType: ['解答题', '证明题'], methods: ['转化与化归'] },
    '空间向量': { prerequisite: ['向量的运算', '位置关系'] },
    '空间向量运算': { prerequisite: ['数量积运算'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'] },
    '法向量求法': { prerequisite: ['空间向量运算', '线面垂直'], examAbility: ['数学运算', '逻辑推理'], questionType: ['解答题'], methods: ['坐标法', '转化与化归'], errorPoints: ['运算符号错误'] },

    /* —— 解析几何 —— */
    '直线与方程': { prerequisite: ['三角函数图像'], examAbility: ['数学运算'] },
    '斜率与倾斜角': { prerequisite: ['正切函数图像与性质'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['忽略斜率不存在的情况'] },
    '直线方程': { prerequisite: ['斜率与倾斜角'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['待定系数法'], errorPoints: ['忽略斜率不存在的情况'] },
    '距离公式': { prerequisite: ['直线方程'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['坐标法'] },
    '圆与方程': { prerequisite: ['直线与方程'], examAbility: ['数学运算'] },
    '圆的方程': { prerequisite: ['距离公式'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['待定系数法', '数形结合'] },
    '直线与圆位置关系': { prerequisite: ['圆的方程', '直线方程'], examAbility: ['直观想象', '数学运算'], questionType: ['选择题', '填空题'], methods: ['数形结合', '坐标法'] },
    '圆锥曲线': { prerequisite: ['圆与方程'], examAbility: ['数学运算', '直观想象'] },
    '椭圆': { prerequisite: ['距离公式'], examAbility: ['数学运算', '直观想象'], requireAbility: ['数学运算'], questionType: ['选择题', '解答题'], methods: ['待定系数法', '坐标法'], errorPoints: ['焦点位置漏讨论'] },
    '双曲线': { prerequisite: ['椭圆'], confusable: ['椭圆'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], errorPoints: ['焦点位置漏讨论'] },
    '抛物线': { prerequisite: ['椭圆'], confusable: ['双曲线'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], errorPoints: ['焦点位置漏讨论'] },

    /* —— 概率统计 —— */
    '统计': { prerequisite: [], examAbility: ['数学建模'] },
    '抽样方法': { prerequisite: [], examAbility: ['数学建模'], questionType: ['选择题'] },
    '频率分布直方图': { prerequisite: ['抽样方法'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '解答题'], methods: ['数形结合'] },
    '均值与方差': { prerequisite: ['频率分布直方图'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '概率': { prerequisite: ['统计'], examAbility: ['数学运算', '数学建模'] },
    '排列组合': { prerequisite: [], examAbility: ['逻辑推理', '数学运算'], requireAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], methods: ['分类讨论'], errorPoints: ['分类讨论遗漏'] },
    '古典概型': { prerequisite: ['排列组合'], examAbility: ['数学运算', '数学建模'], questionType: ['选择题', '填空题'], methods: ['分类讨论'] },
    '事件关系与独立性': { prerequisite: ['古典概型'], confusable: ['古典概型'], examAbility: ['逻辑推理'], questionType: ['选择题'], errorPoints: ['混淆互斥与独立事件'] },

    /* —— 导数及其应用 —— */
    '导数概念': { prerequisite: ['函数的概念', '函数性质'] },
    '导数的定义': { prerequisite: ['函数的概念'], examAbility: ['逻辑推理', '数学运算'], questionType: ['选择题'] },
    '导数的几何意义': { prerequisite: ['导数的定义'], examAbility: ['直观想象', '数学运算'], requireAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '导数运算': { prerequisite: ['导数概念'], examAbility: ['数学运算'] },
    '基本初等函数导数': { prerequisite: ['导数的定义'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '复合函数求导': { prerequisite: ['基本初等函数导数'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'], errorPoints: ['链式求导漏层'] },
    '导数应用': { prerequisite: ['导数运算', '基本不等式'] },
    '单调性与极值': { prerequisite: ['导数的几何意义', '单调性'], examAbility: ['逻辑推理', '数学运算'], requireAbility: ['逻辑推理', '数学建模'], questionType: ['解答题', '选择题'], methods: ['分类讨论', '数形结合'], errorPoints: ['极值判定条件遗漏'] },
    '最值问题': { prerequisite: ['单调性与极值', '最值'], examAbility: ['数学运算', '数学建模'], questionType: ['解答题', '应用题'], methods: ['分类讨论'] },
    '恒成立与零点': { prerequisite: ['最值问题', '恒成立问题'], examAbility: ['逻辑推理', '数学建模'], requireAbility: ['逻辑推理', '数学建模'], questionType: ['解答题', '选择题'], methods: ['构造法', '分类讨论', '数形结合'], errorPoints: ['分类讨论遗漏', '忽略定义域限制'] }
};

/* ---------------- 图谱诊断补充数据（迁移自校级学情报告平台 · data-kg.js） ---------------- */

// 题库易混关系演示：每对仅含同级 A/B 两端点；没有题目级命中、选项映射或阅卷标注数据。
// 页面只读取双端本周期独立得分率，用于确定辨析优先级，不判定学生已发生混淆。
const confusionData = [
    {
        pairId: 'conf-logic-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c1-2-1', a: '充分与必要条件', bId: 'c1-2-2', b: '全称与存在量词'
    },
    {
        pairId: 'conf-function-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c3-1-2', a: '指数函数', bId: 'c3-2-2', b: '对数函数'
    },
    {
        pairId: 'conf-sequence-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c6-2', a: '等差数列', bId: 'c6-3', b: '等比数列'
    },
    {
        pairId: 'conf-conic-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c9-3-1', a: '椭圆', bId: 'c9-3-2', b: '双曲线'
    },
    {
        pairId: 'conf-probability-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c10-2-2', a: '古典概型', bId: 'c10-2-3', b: '事件关系与独立性'
    },
    {
        pairId: 'conf-trigonometry-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c4-3-1', a: '正弦函数图像与性质', bId: 'c4-3-2', b: '余弦函数图像与性质'
    }
];

// 题库易错关系演示：易错点使用自身 ID 与本周期独立得分率，不含命中人次或命中率。
// 同一知识点可关联多个易错点：每条「知识点 × 易错点」关系独立记录，页面过滤后按知识点合并为一卡。
// qts 只描述关系的主要题型情境，不参与出卡、归一、计数或排序。
const pitfallRelationData = [
    { pitId: 'pit-case-discussion', kp: '恒成立与零点', pit: '分类讨论遗漏', pitRate: 46, qts: ['解答题', '填空题'] },
    { pitId: 'pit-case-discussion', kp: '单调性', pit: '分类讨论遗漏', pitRate: 46, qts: ['解答题'] },
    { pitId: 'pit-operator-sign', kp: '诱导公式', pit: '运算符号错误', pitRate: 52, qts: ['填空题'] },
    { pitId: 'pit-domain', kp: '单调性', pit: '忽略定义域限制', pitRate: 38, qts: ['选择题'] },
    { pitId: 'pit-focus-position', kp: '椭圆', pit: '焦点位置漏讨论', pitRate: 44, qts: ['解答题'] },
    { pitId: 'pit-condition-direction', kp: '充分与必要条件', pit: '混淆充分与必要方向', pitRate: 35, qts: ['选择题'] },
    { pitId: 'pit-equality-condition', kp: '均值不等式应用', pit: '忽略取等条件', pitRate: 48, qts: ['填空题'] },
    { pitId: 'pit-chain-rule', kp: '复合函数求导', pit: '链式求导漏层', pitRate: 50, qts: ['解答题'] },
    { pitId: 'pit-angle-unit', kp: '象限角判断', pit: '弧度与角度混用', pitRate: 55, qts: ['选择题'] },
    { pitId: 'pit-interval-endpoint', kp: '一元二次不等式解法', pit: '区间端点取舍错误', pitRate: 42, qts: ['填空题'] }
];

/* ---------------- 前序/后序关联诊断与分目的加练（F14 · 同步自讲评试卷3.0方案，适配周期汇总数据源）
   单次作业内无法获取前序/后序知识点的作答数据；本模块基于周期内多份作业、考试的汇总证据。 ---------------- */

// 证据状态定义（周期版四态）
const REL_EVIDENCE_DEFS = {
    period: { label: '周期内考查', cls: 'ev-period', color: '#3b82f6' },
    history: { label: '历史证据', cls: 'ev-history', color: '#06b6d4' },
    none: { label: '暂无证据', cls: 'ev-none', color: '#f59e0b' },
    unlearned: { label: '未学·仅衔接', cls: 'ev-unlearned', color: '#94a3b8' }
};

// 证据例外表：默认有 mastery 的节点视为周期内考查；此表显式覆盖节点证据状态（真实接入按「场次×题目命中」实时推导）
// 演示口径（高二上学期：必修一复习 + 综合训练周期的 6 次任务，无数据 46/111 ≈ 41%，已检测 63/111）：
//   history   高一已有检测、本期未考（保留历史得分率与来源线索）；
//   none      已学但本期任务未覆盖（平面向量整模块 / 立体几何非向量部分 / 统计 / 零散前置）；
//   unlearned 教学进度未到（圆锥曲线、导数、空间向量），仅课堂衔接、不诊断不加练。
// 覆盖分布（period x/y）：集合与逻辑 8/8 · 函数基础 8/9 · 指数与对数 6/8 · 三角函数 13/14 · 平面向量 0/12 ·
//   数列 9/10 · 不等式 6/7 · 立体几何 0/11 · 解析几何 8/12 · 概率统计 5/9 · 导数及其应用 0/11
const KG_EVIDENCE_EXCEPTIONS = {
    /* —— history：周期外历史证据（青） —— */
    '任意角与弧度制': { state: 'history', rate: 85, source: '高一上学期期末考' },
    '不等式性质': { state: 'history', rate: 78, source: '高一上学期期末考' },

    /* —— none：已学 · 本期暂无作答证据（未知 ≠ 未掌握） —— */
    '分段函数': { state: 'none' },
    '指数幂运算': { state: 'none' },
    '换底公式': { state: 'none' },
    '递推关系': { state: 'none' },
    '平面向量': { state: 'none' },
    '向量的概念': { state: 'none' }, '向量的模': { state: 'none' }, '相等向量与共线向量': { state: 'none' }, '单位向量': { state: 'none' },
    '向量的运算': { state: 'none' }, '向量加减法': { state: 'none' }, '数乘运算': { state: 'none' }, '数量积运算': { state: 'none' },
    '向量的应用': { state: 'none' }, '向量法解几何': { state: 'none' }, '解三角形': { state: 'none' },
    '立体几何': { state: 'none' },
    '空间几何体': { state: 'none' }, '表面积与体积': { state: 'none' }, '三视图与直观图': { state: 'none' },
    '位置关系': { state: 'none' }, '线面平行': { state: 'none' }, '线面垂直': { state: 'none' }, '面面平行与垂直': { state: 'none' },
    '统计': { state: 'none' }, '抽样方法': { state: 'none' }, '频率分布直方图': { state: 'none' }, '均值与方差': { state: 'none' },

    /* —— unlearned：未学 · 仅衔接（灰） —— */
    '空间向量': { state: 'unlearned' }, '空间向量运算': { state: 'unlearned' }, '法向量求法': { state: 'unlearned' },
    '圆锥曲线': { state: 'unlearned' }, '椭圆': { state: 'unlearned' }, '双曲线': { state: 'unlearned' }, '抛物线': { state: 'unlearned' },
    '导数及其应用': { state: 'unlearned' }, '导数概念': { state: 'unlearned' }, '导数的定义': { state: 'unlearned' },
    '导数的几何意义': { state: 'unlearned' }, '导数运算': { state: 'unlearned' }, '基本初等函数导数': { state: 'unlearned' },
    '复合函数求导': { state: 'unlearned' }, '导数应用': { state: 'unlearned' }, '单调性与极值': { state: 'unlearned' },
    '最值问题': { state: 'unlearned' }, '恒成立与零点': { state: 'unlearned' }
};

// 学生名单池（原型模拟；真实数据按学生粒度作答证据生成，支持教师手工增删）
const KG_STUDENT_POOL = ['赵雨', '王笑天', '李墨白', '杨静云', '段问薇', '丁曼容', '周乐心', '傅彭薄', '潘夏彤', '张启航', '林疏影', '沈砚秋'];

// 显式分组样例：只保存演示名单，分组理由由 relGroupReason 按命中规则实时生成
const KG_STUDENT_GROUPS = {
    '对数函数': {
        diag: [],
        pre: ['赵雨', '丁曼容', '周乐心', '沈砚秋'],
        solid: ['王笑天', '杨静云', '段问薇', '潘夏彤', '张启航'],
        next: ['李墨白']
    },
    '指数函数': {
        diag: ['傅彭薄', '林疏影'],
        pre: ['赵雨', '周乐心'],
        solid: ['王笑天', '杨静云', '段问薇', '丁曼容', '潘夏彤', '张启航'],
        next: ['李墨白', '沈砚秋']
    },
    '单调性': {
        diag: [],
        pre: ['赵雨', '杨静云', '沈砚秋'],
        solid: ['王笑天', '段问薇', '丁曼容', '周乐心', '傅彭薄', '潘夏彤'],
        next: ['李墨白', '张启航', '林疏影']
    }
};

// 六类教学建议目的元数据（仅描述教学动作，不包含题量、题型或组卷参数）
const DRILL_PURPOSE_META = {
    diag: { label: '前置诊断', color: '#f59e0b', desc: '前置暂无证据 → 先通过课堂提问、既有作答或面谈确认基础情况' },
    pre: { label: '前置补练', color: '#0891b2', desc: '直接前置周期内汇总 <70% → 先补齐当前学习所需的基础' },
    confuse: { label: '概念辨析', color: '#ec4899', desc: '存在易混淆教研标注 → 成对对比讲解与学生互讲，替代无效刷题' },
    solid: { label: '同点巩固', color: '#3b82f6', desc: '个人当前点 <80% 且前置达标（无直接前置则豁免），班级周期汇总 <80% → 同点巩固' },
    next: { label: '后续应用', color: '#22c55e', desc: '个人周期汇总 ≥80% → 通过课堂任务检查迁移并适度提高' },
    retest: { label: '效果验证', color: '#8b5cf6', desc: '补练完成后 → 结合后续课堂反馈或既有任务验证掌握情况' }
};

/* ---------------- 掌握程度档位 ---------------- */

const MASTERY_PRESETS = {
    3: [
        { name: '掌握', min: 80, max: 100 },
        { name: '一般', min: 60, max: 80 },
        { name: '未掌握', min: 0, max: 60 }
    ],
    4: [
        { name: '优秀', min: 90, max: 100 },
        { name: '掌握', min: 80, max: 90 },
        { name: '一般', min: 60, max: 80 },
        { name: '未掌握', min: 0, max: 60 }
    ]
};

/* ---------------- State ---------------- */

let currentDimension = 'kp';   // kp | ability
let currentMainTab = 'summary'; // 主页签：summary 学情汇总（默认） | analysis 知识点分析
// 无知识点态（PRD XK-13 的 E1）：只让位「知识点分析」页签，「学情汇总」照常有数据。
// 置位期间维度子导航收起、分析页签图表不渲染（容器不可见，画了也是 0 尺寸）
let analysisEmptyActive = false;
let chapterSidebarExpanded = true; // 目录显隐独立于数据与分析视图
let currentView = 'tree';      // tree | heat | table
let currentTableMode = 0;      // 0 全部 / 1 一级 / 2 二级 / 3 三级
let showAllKp = false;         // 「查看全部知识点」范围开关（默认仅周期学情包含的知识点模块；渲染层过滤，不动统计口径）
let currentDetailItem = null;
let currentDetailType = 'all'; // all | assignment | exam
let masteryLevelCount = 3;
let masteryLevels = MASTERY_PRESETS[3].map(l => ({ ...l }));

/* ---------------- 掌握程度：权限 / 留痕 / 并发保护 ----------------
 * 档位全校共用且可能多人同时段操作，纯粹「人人可改」会带来覆盖与责任不清：
 * ① 入口按角色分级——学科组长及以上可写，学科教师 / 班主任等只读查看（仅看设置后的结果）；
 * ② 弹窗常驻「最后一次保存」时间 + 操作人（姓名脱敏：姓 + 名末字 + 账号后四位）；
 * ③ 并发冲突：以最后一次保存为准（后写覆盖），但打开弹窗后配置被他人改写时，
 *    确认不再静默覆盖，而是弹出冲突提示由用户选择「使用最新」或「以我的为准」。
 * 原型用 masteryRoleSelect / btnSimulatePeerSave 模拟登录态与并发；真实系统由登录态与后端版本号下发。
 */
const AUTH_ROLES = {
    leader:   { label: '学科组长', canEdit: true,  name: '张伟', account: 'T10032' },
    director: { label: '教研主任', canEdit: true,  name: '李静', account: 'U20017' },
    teacher:  { label: '学科教师', canEdit: false, name: '王芳', account: 'T30058' },
    head:     { label: '班主任',   canEdit: false, name: '陈刚', account: 'B40126' }
};
let currentRoleKey = 'leader';
// 全局配置的「服务端」影子状态：version 只用于并发冲突检测，最终以 time 最晚的一次保存为准
let masteryState = {
    version: 1,
    time: '2026-10-24 15:32',
    operator: '张伟',
    account: 'T10032',
    role: '学科组长',
    levelCount: 3
};
// 打开弹窗时的版本快照：确认时与当前版本比对，不一致即判定他人已改写
let masteryModalBaseVersion = 0;

let myTreeChart, myDetailsChart, periodTrendChart, causeStackChart;

/* ---------------- 元素缓存 ---------------- */

const El = {
    // 筛选栏
    filterCount: document.getElementById('filterCount'),
    filterModal: document.getElementById('filterModalOverlay'),
    modalAssignList: document.getElementById('modalAssignList'),
    modalExamList: document.getElementById('modalExamList'),
    checkAllAssignments: document.getElementById('checkAllAssignments'),
    checkAllExams: document.getElementById('checkAllExams'),
    assignEmpty: document.getElementById('assignEmpty'),
    examEmpty: document.getElementById('examEmpty'),
    gradeClassCascade: document.getElementById('gradeClassCascade'),
    cascadeTrigger: document.getElementById('cascadeTrigger'),
    cascadeValue: document.getElementById('cascadeValue'),
    cascadeGrades: document.getElementById('cascadeGrades'),
    cascadeClasses: document.getElementById('cascadeClasses'),
    // 主面板
    chapterSidebar: document.getElementById('chapterSidebar'),
    chapterToggle: document.getElementById('btnToggleChapters'),
    analysisLayout: document.getElementById('analysisLayout'),
    valSummary1: document.getElementById('valSummary1'),
    valSummary2: document.getElementById('valSummary2'),
    valSummary3: document.getElementById('valSummary3'),
    summaryTitle1: document.getElementById('summaryTitle1'),
    summaryTitle2: document.getElementById('summaryTitle2'),
    summaryTitle3: document.getElementById('summaryTitle3'),
    badgeMasteryThreshold: document.getElementById('badgeMasteryThreshold'),
    sectionTitleText: document.getElementById('sectionTitleText'),
    kpTreeChart: document.getElementById('kpTreeChart'),
    kpTableHead: document.getElementById('kpTableHead'),
    kpTableBody: document.getElementById('kpTableBody'),
    kpTableTabs: document.getElementById('kpTableTabs'),
    treeView: document.getElementById('treeView'),
    tableView: document.getElementById('tableView'),
    // 周期分析（整合自班级周期分析报告）
    periodOverviewSection: document.getElementById('periodOverviewSection'),
    periodKpiGrid: document.getElementById('periodKpiGrid'),
    periodTaskTableWrap: document.getElementById('periodTaskTableWrap'),
    periodStatHint: document.getElementById('periodStatHint'),
    periodInsightList: document.getElementById('periodInsightList'),
    valSummary4: document.getElementById('valSummary4'),
    valSummary5: document.getElementById('valSummary5'),
    summaryTitle5: document.getElementById('summaryTitle5'),
    // 年级平均得分率卡（一期隐藏，见 syncSummaryCards）
    valSummary6: document.getElementById('valSummary6'),
    cardSummary4: document.getElementById('cardSummary4'),
    cardSummary6: document.getElementById('cardSummary6'),
    heatView: document.getElementById('heatView'),
    causeFindingList: document.getElementById('causeFindingList'),
    // 详情视图
    detailsView: document.getElementById('detailsView'),
    detailsSidebarList: document.getElementById('detailsSidebarList'),
    detailsSidebarLabel: document.getElementById('detailsSidebarLabel'),
    detailsTableBody: document.getElementById('detailsTableBody'),
    detailsChartContainer: document.getElementById('detailsChartContainer'),
    detailsTableWrapper: document.getElementById('detailsTableWrapper'),
    // 弹窗
    masteryModal: document.getElementById('masteryModalOverlay'),
    masteryLevelContainer: document.getElementById('masteryLevelContainer')
};

/* ---------------- Utils ---------------- */

const LEVEL_ICONS = { 1: { t: '知', c: 'icon-zhi' }, 2: { t: '题', c: 'icon-ti' }, 3: { t: '微', c: 'icon-wei' } };
const ABILITY_ICON = { t: '力', c: 'icon-wei' };

const escapeHTML = (str) => String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const formatRate = (v) => (v || v === 0) ? Number(v).toFixed(1) + "%" : "--";

function currentTree() {
    return currentDimension === 'kp' ? AppData.kpTree : AppData.abilityTree;
}
function dimensionLabel() {
    return currentDimension === 'kp' ? '知识点' : '能力';
}
function iconOf(level) {
    return currentDimension === 'kp' ? (LEVEL_ICONS[level] || LEVEL_ICONS[1]) : ABILITY_ICON;
}
function detailSource() {
    return currentDimension === 'kp' ? mockKPRawData : mockAbilityRawData;
}
function mistakeSource() {
    return currentDimension === 'kp' ? mistakeData : abilityMistakeData;
}
function masteryOf(node) {
    return Math.min(100, node.mastery);
}
// 未掌握阈值 = 最低档位的上界（如 3 档时为 60）
function unmasteredThreshold() {
    return masteryLevels[masteryLevels.length - 1].max;
}
// 达标线 =「掌握」档下限：3 档 80、4 档 80（4 档索引 0 是「优秀」90，不作达标线）
function reachLine() {
    const hold = masteryLevels.find(l => l.name === '掌握');
    return hold ? hold.min : masteryLevels[0].min;
}
// 档位索引 → 色值：图谱节点 / 目录色点 / 诊断关系行 / 图例共用同一套掌握度配色（绿 → 黄 → 红）
function masteryTierHex(i, total) {
    return i >= total - 1 ? '#ef4444' : (i === total - 2 ? '#f59e0b' : '#10b981');
}
// 根据档位配置返回状态：名称 / 颜色 / 标签类
function statusOf(mastery) {
    const n = masteryLevels.length;
    for (let i = 0; i < n; i++) {
        if (mastery >= masteryLevels[i].min) {
            return {
                name: masteryLevels[i].name,
                color: i >= n - 1 ? 'var(--danger)' : (i === n - 2 ? 'var(--warning)' : 'var(--success)'),
                hexColor: masteryTierHex(i, n),
                cls: i >= n - 1 ? 'status-low' : (i === n - 2 ? 'status-mid' : 'status-high')
            };
        }
    }
    const last = masteryLevels[n - 1];
    return { name: last.name, color: 'var(--danger)', hexColor: masteryTierHex(n - 1, n), cls: 'status-low' };
}
// 展平树（含/不含根节点）
function flattenTree(tree, excludeRoot) {
    const out = [];
    const walk = (n) => {
        if (!(excludeRoot && n.level === 0)) out.push(n);
        if (n.children) n.children.forEach(walk);
    };
    walk(tree);
    return out;
}

// 页签面板是否可见（ECharts 依赖容器实际尺寸，面板隐藏期间跳过图表渲染）
function panelVisible(id) {
    const el = document.getElementById(id);
    return !!el && !el.hidden;
}

/* ---------------- 主面板渲染 ---------------- */

// 维度清单（数据驱动）：主页签栏内嵌子导航 chip 按此渲染；真实数据接入后按学科配置维度组
const DIMENSIONS = [
    { key: 'kp', label: '知识点' },
    { key: 'ability', label: '能力' }
];

// 渲染维度 chip：单维度学科不渲染（无切换需求，页签栏零维度痕迹）；多维度 chip 流排、溢出横向滚动
function renderDimChips() {
    const group = document.getElementById('dimChipGroup');
    if (!group) return;
    if (DIMENSIONS.length <= 1) {
        group.innerHTML = '';
        return;
    }
    group.innerHTML = DIMENSIONS.map(d =>
        `<span class="dim-chip${d.key === currentDimension ? ' active' : ''}" data-dim="${d.key}" title="切换至${d.label}维度">${d.label}</span>`
    ).join('');
}

// 维度组显隐：仅「知识点分析」页签激活、维度 ≥2 且该学科确有知识点时展开（单维学科 / 无知识点学科恒收起）
function updateDimGroupVisibility() {
    const group = document.getElementById('dimGroup');
    if (!group) return;
    group.classList.toggle('dim-collapsed',
        currentMainTab !== 'analysis' || DIMENSIONS.length <= 1 || analysisEmptyActive);
}

function refreshDashboard() {
    const label = dimensionLabel();

    // 标题（随维度联动显示：知识点分析明细 / 能力分析明细）
    El.sectionTitleText.innerText = `${label}分析明细`;

    // 统计卡片
    const nodes = flattenTree(currentTree(), true);            // level > 0
    const unmastered = nodes.filter(n => masteryOf(n) < unmasteredThreshold()).length;
    const mistakes = mistakeSource();
    const mistakesByRange = mistakes.filter(m => m.classRate >= 0 && m.classRate <= 60).length;

    // 卡1（知识点维度）：覆盖率口径「周期已检测 x / 全体系总数」，不随「查看全部知识点」开关变化（统计红线）
    const unit1El = document.querySelector('#cardSummary1 .value-unit');
    if (currentDimension === 'kp') {
        const cov = kpCoverageTotal();
        El.summaryTitle1.innerText = '周期已检测知识点';
        El.valSummary1.innerText = cov.covered;   // 仅显示已检测数量（覆盖率分母不再并列展示）
        if (unit1El) unit1El.style.display = '';   // 恢复单位「个」
    } else {
        El.summaryTitle1.innerText = `${label}数量`;
        El.valSummary1.innerText = nodes.length;
        if (unit1El) unit1El.style.display = '';
    }
    El.valSummary2.innerText = unmastered;
    El.valSummary3.innerText = mistakesByRange;
    El.badgeMasteryThreshold.innerText = `得分率 < ${unmasteredThreshold()}%`;

    // 周期指标卡（班级平均得分率 / 年级平均得分率 / 顽固薄弱项，随维度联动）
    const pStats = calcPeriodStats();
    El.valSummary4.innerText = pStats.pRate;
    syncSummaryCards();   // 班级卡显隐随班级筛选联动（全部班级时无单一班级口径）
    El.summaryTitle5.innerText = `顽固薄弱${label}`;
    El.valSummary5.innerText = pStats.stubSorted.length;
    renderPeriodInsights();
    renderPeriodKpis();
    renderPeriodTaskTable();
    renderCommonMistakes();

    // 维度标签（chip 组随 refreshDashboard 刷新 active，仅显示维度名称不带数量；isKp 供层级 Tab 文案等后续渲染复用）
    const isKp = currentDimension === 'kp';
    setChapterSidebarExpanded(chapterSidebarExpanded);
    renderDimChips();

    // 层级 Tab 文案
    const kpTabs = El.kpTableTabs.querySelectorAll('span');
    const labels = isKp ? ['全部', '一级知识点', '二级知识点', '三级知识点'] : ['全部', '一级能力', '二级能力', '三级能力'];
    kpTabs.forEach((t, i) => {
        t.innerText = labels[i] || t.innerText;
        t.classList.toggle('active', Number(t.dataset.mode) === currentTableMode);
    });
    El.kpTableTabs.style.display = 'flex';

    // 明细 / 图表 / 错题
    renderTable(currentTableMode);
    initTreeChart();
    if (currentView === 'heat') {
        renderHeatView();
    }
    El.detailsSidebarLabel.innerText = label;

    // 统一目录随维度刷新（四视图共用）
    kgRenderModules();

    // 知识点 / 能力均为知识点维度类型：关联图谱与图谱诊断在两个维度下功能一致，同步刷新诊断数据
    renderKgDiagnosis();

    window.dispatchEvent(new Event('resize'));
}

function renderTable(mode = 0) {
    const isAll = mode === 0;
    const labelPrefix = dimensionLabel();

    El.kpTableHead.innerHTML = `<tr>
        <th>${labelPrefix}</th>
        <th>考察频次 (次)</th>
        <th>班级得分率 (%)</th>
        <th>年级得分率 (%)</th>
        <th>得分率差值 (%)</th>
        <th>班级未掌握人数</th>
        <th>掌握程度</th>
        <th>操作</th>
    </tr>`;

    const rows = currentTableRows(mode);

    if (!rows.length) {
        El.kpTableBody.innerHTML = `<tr><td colspan="8" style="padding: 40px; color: var(--text-muted);">暂无符合条件的数据</td></tr>`;
        return;
    }

    El.kpTableBody.innerHTML = rows.map(d => {
        const mastery = masteryOf(d);
        const gradeRate = d.gradeMastery || 0;
        const icon = iconOf(d.level);
        const paddingLeft = isAll ? (24 + (d.level - 1) * 24) : 24;

        // 无本期证据的行数值列置 —（未知 ≠ 未掌握，不展示误导性演示值）；history 行班级得分率用历史得分率
        const ev = currentDimension === 'kp' ? evidenceStateOf(d.name) : null;
        const evState = ev ? ev.state : null;
        const noEv = evState === 'none' || evState === 'unlearned';
        const isHis = evState === 'history';
        const shownRate = isHis ? ev.rate : mastery;
        const noPeriod = noEv || isHis;          // 频次/年级/差值/未掌握人数为本期口径，无本期证据置 —
        const diff = noPeriod ? null : (mastery - gradeRate);
        const diffColor = diff === null ? 'var(--text-muted)' : diff < 0 ? 'var(--danger)' : diff > 0 ? 'var(--success)' : 'var(--text-main)';
        const diffText = diff === null ? '—' : (diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1));
        const st = noEv ? null : statusOf(shownRate);

        return `<tr${noEv ? ' style="color:#94a3b8;"' : ''}>
            <td style="text-align:left; padding-left: ${paddingLeft}px;">
                <span class="tree-node-icon ${icon.c}">${icon.t}</span>
                <span style="${isAll && d.level === 1 ? 'font-weight: 700;' : ''}${noEv ? 'color:#94a3b8;' : ''}">${escapeHTML(d.name)}</span>
            </td>
            <td>${noPeriod ? '—' : (d.freq || 10)}</td>
            <td style="font-weight:700; color:${noEv ? '#94a3b8' : st.color}">${noEv ? '—' : shownRate.toFixed(1) + '%'}</td>
            <td>${noPeriod ? '—' : gradeRate + '%'}</td>
            <td style="font-weight:700; color:${diffColor}">${diffText}${diff === null ? '' : '%'}</td>
            <td style="color: var(--primary); font-weight: 600;">${noPeriod ? '—' : (d.unmasteredCount || 0)}</td>
            <td>${noEv ? '<span class="status-label" style="color:#94a3b8;">—</span>' : `<span class="status-label ${st.cls}">${st.name}</span>`}</td>
            <td><span class="action-link" style="justify-content:center;" onclick="window.openDetails('${d.name}')">查看详情</span></td>
        </tr>`;
    }).join('');
}

// 树状图底部图例：色块与节点着色同源（statusOf 规则由 masteryLevels 档位驱动），
// 档位切换（confirmMastery → refreshDashboard）与维度切换后随 initTreeChart 重建
function renderTreeLegend() {
    const el = document.getElementById('treeLegend');
    if (!el) return;
    const n = masteryLevels.length;
    const items = masteryLevels.map((lv, i) => {
        const hex = masteryTierHex(i, n);
        const range = i === 0 ? `≥${lv.min}%` : (i === n - 1 ? `<${lv.max}%` : `${lv.min}~${lv.max}%`);
        return `<span class="tl-item"><i class="tl-sw" style="background:${hex}"></i>${lv.name} ${range}</span>`;
    }).join('');
    // 灰色项仅知识点维度有意义（能力维度无证据四态概念，节点无灰色编码）
    const gray = currentDimension === 'kp'
        ? '<span class="tl-item"><i class="tl-sw" style="background:#94a3b8"></i>无作答证据 / 未学</span>'
        : '';
    const note = currentDimension === 'kp'
        ? '档位随「设置掌握程度」联动 · 灰色节点无本期证据（未知 ≠ 未掌握）'
        : '档位随「设置掌握程度」联动';
    el.innerHTML = `<span class="tl-title">掌握程度：</span>${items}${gray}<span class="legend-note">${note}</span>`;
}

function initTreeChart() {
    const dom = El.kpTreeChart;
    if (!dom) return;
    if (!panelVisible('analysisTabPanel')) return; // 「知识点分析」页签隐藏期间跳过，切换页签时再渲染
    renderTreeLegend();   // 底部图例不依赖 ECharts，随档位/维度切换先行重建
    if (!window.echarts) {
        // ECharts 尚未加载完成，稍后重试
        setTimeout(initTreeChart, 500);
        return;
    }
    if (!myTreeChart) myTreeChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

    // 渲染层过滤：剔除统一目录中关闭的一级节点（数据源与统计口径不受影响）
    const shown = dirStateOf();
    const fullTree = currentTree();
    const tree = { ...fullTree, children: (fullTree.children || []).filter(c => shown[c.name] !== false) };
    // 证据四态着色（仅知识点维度）：none/unlearned 恒灰（勾选「查看全部知识点」后仍灰，可分辨无数据节点）；
    // history 用例外表历史得分率；范围开关仅控制 none 的显隐（kpScopeKeep），不影响配色
    const process = (n) => {
        const ev = (currentDimension === 'kp' && n.level > 0) ? evidenceStateOf(n.name) : null;
        const gray = !!ev && (ev.state === 'none' || ev.state === 'unlearned');
        const shownRate = ev && ev.state === 'history' ? ev.rate : masteryOf(n);
        const item = {
            name: n.name,
            evState: ev ? ev.state : null,
            evSource: (ev && ev.source) || null,
            value: gray ? null : shownRate.toFixed(1),
            itemStyle: { color: gray ? '#94a3b8' : statusOf(shownRate).hexColor },
            children: n.children ? n.children.filter(kpScopeKeep).map(process) : []
        };
        if (gray) item.label = { color: '#94a3b8' };
        return item;
    };
    const data = process(tree);

    // 末级节点行距保障：ECharts tree 将全部叶子均匀摊在容器高度内，叶子多时行距不足 8px 导致标签重叠；
    // 按可见叶子数动态增高容器（每叶预留 18px，保底 500px），页面自然滚动查看
    const leafCount = (function cnt(n) {
        return (n.children && n.children.length) ? n.children.reduce((s, c) => s + cnt(c), 0) : 1;
    })(data);
    dom.style.height = Math.max(500, Math.ceil(leafCount * 18)) + 'px';

    myTreeChart.setOption({
        tooltip: {
            formatter: (p) => {
                const d = p.data || {};
                if (d.evState === 'none') return `${p.name}<br/>已学 · 本期暂无作答证据（未知 ≠ 未掌握）`;
                if (d.evState === 'unlearned') return `${p.name}<br/>教学进度未到 · 未检测`;
                if (d.evState === 'history') return `${p.name}: ${p.value}%<br/>历史证据：${d.evSource || '周期外检测'}`;
                return `${p.name}: ${p.value}%`;
            }
        },
        series: [{
            type: 'tree',
            orient: 'LR',
            data: [data],
            left: '13%', right: '24%', top: '2%', bottom: '2%',
            symbolSize: 9,
            label: {
                position: 'left', align: 'right', verticalAlign: 'middle',
                fontSize: 12, distance: 8, color: '#334155'
            },
            leaves: {
                label: { position: 'right', align: 'left', verticalAlign: 'middle', distance: 8 }
            },
            lineStyle: { color: '#cbd5e1', width: 1.5, curveness: 0.5 },
            itemStyle: { borderWidth: 1.5, borderColor: '#ffffff' },
            initialTreeDepth: -1,
            expandAndCollapse: true,
            animationDuration: 400
        }]
    }, true);

    dom.classList.add('loaded');
    myTreeChart.resize();
}

/* ---------------- 知识点关联图谱 ---------------- */

// 图谱状态：布局 / 展示深度 / 标签策略 / 仅看关联 / 关系类型（代码固定） / 模块可见性 / 选中节点
let kgChart = null;
const kgState = {
    layout: 'force',          // force | radial
    depth: 3,                 // 展示深度：1/2/3 级知识点
    labelMode: 'compact',     // 文字说明显示策略：compact 简洁(仅一二级) | auto 自动(全显+重叠自动隐藏) | all 全显(强制全显示)
    onlyRelated: false,       // 仅看有关联的知识点（至少有一条 kp↔kp 关系边）
    // rels 由代码固定，不再提供 UI 开关：关联关系按需全量加载，画布无法一次性拿到全部关系，
    // 故关系类型筛选已下线；此处仅保留默认口径（前置/后续 + 树状结构）
    rels: { prerequisite: true, confusable: false, structure: true },
    modules: {},              // 知识点模块目录状态（四视图共用）
    abilityModules: null,     // 能力维度目录状态（懒初始化，与模块状态各自保持）
    selected: null,
    detailTab: 'relations'    // 详情列表：relations 关联关系 | children 直接子节点
};

// 知识点索引：name -> { node, parent, module, path, level }
const kgIndex = { byName: {}, list: [], followUps: {}, built: false };

function kgBuildIndex() {
    if (kgIndex.built) return;   // 幂等：init() 提前构建（卡1 覆盖口径依赖证据索引），initKnowledgeGraph 重复调用安全
    kgIndex.built = true;
    const root = AppData.kpTree;
    const walk = (n, parent, module, path) => {
        if (n.level > 0) {
            const mod = n.level === 1 ? n.name : module;
            kgIndex.byName[n.name] = { node: n, parent: parent ? parent.name : null, module: mod, path: path.join(' / '), level: n.level };
            kgIndex.list.push(n);
        }
        const nextPath = n.level === 0 ? [root.name] : path.concat(n.name);
        (n.children || []).forEach(c => walk(c, n, n.level === 1 ? n.name : module, nextPath));
    };
    walk(root, null, null, []);

    // 后续知识：由前置关系反向推导，不重复维护
    Object.keys(kpRelations).forEach(name => {
        (kpRelations[name].prerequisite || []).forEach(p => {
            if (!kgIndex.byName[p]) return;
            (kgIndex.followUps[p] = kgIndex.followUps[p] || []).push(name);
        });
    });
}

// 能力索引：能力是另一个维度的知识点——同样可被题目挂接、同样有周期得分率、同样分末级与父节点；
// 与知识点维度的差别仅在挂接方式（题目上的能力素养标签而非知识点标签），不是「标签 vs 考核单元」的差别
const kgAbilityIndex = { byName: {}, built: false };

function kgBuildAbilityIndex() {
    if (kgAbilityIndex.built) return;
    kgAbilityIndex.built = true;
    const root = AppData.abilityTree;
    const walk = (n, module, path) => {
        if (n.level > 0) kgAbilityIndex.byName[n.name] = { node: n, module: n.level === 1 ? n.name : module, path: path.join(' / '), level: n.level };
        const nextPath = n.level === 0 ? [root.name] : path.concat(n.name);
        (n.children || []).forEach(c => walk(c, n.level === 1 ? n.name : module, nextPath));
    };
    walk(root, null, []);
}

// 能力证据状态：derived=true 才是本周期由题目能力标签派生的值；未覆盖子树保留的是静态基线，
// 不能当本期得分率用（未知 ≠ 掌握 / 未掌握）。父节点由有值子节点回算，同样以 derived 为准
function abilityEvidenceOf(name) {
    ensurePeriodModel();
    if (!kgAbilityIndex.built) kgBuildAbilityIndex();
    const info = kgAbilityIndex.byName[name];
    if (!info) return { state: 'none', rate: null };
    return info.node.derived ? { state: 'period', rate: masteryOf(info.node) } : { state: 'none', rate: null };
}

// 能力反向引用：哪些知识点把该能力列为考查 / 依赖能力。能力既然是知识点，
// 点开它就要能回答「谁挂接了我」——这是知识点面板的反向视角，不是另一套语义
const kgAbilityRefs = { byAbility: {}, built: false };

function kgBuildAbilityRefs() {
    if (kgAbilityRefs.built) return;
    kgAbilityRefs.built = true;
    const push = (ability, kind, kp) => {
        const rec = kgAbilityRefs.byAbility[ability] || (kgAbilityRefs.byAbility[ability] = { exam: [], require: [] });
        if (rec[kind].indexOf(kp) < 0) rec[kind].push(kp);
    };
    Object.keys(kpRelations).forEach(kp => {
        const e = kpRelations[kp] || {};
        (e.examAbility || []).forEach(a => push(a, 'exam', kp));
        (e.requireAbility || []).forEach(a => push(a, 'require', kp));
    });
}

// 聚合关系（供一级 / 二级知识点详情面板）：汇总子树内所有知识点的关联，剔除模块内部自关联
// 每个分组的 value = 引用该对端节点的知识点集合；渲染层只用它的 keys（关系清单），不再用它算派生均值
// （对端都是独立知识点，各自出自己的分）；保留 value 供题库按标签维度回传后定位引用来源
function kgAggEntry(name) {
    const node = kgIndex.byName[name].node;
    const subtree = new Set(flattenTree(node, false).map(n => n.name));
    const acc = { prerequisite: {}, confusable: {}, examAbility: {}, requireAbility: {}, questionType: {}, methods: {}, errorPoints: {}, followUps: {} };
    subtree.forEach(nm => {
        const e = kpRelations[nm];
        if (!e) return;
        const addKp = (group, target) => {
            if (target === name || subtree.has(target)) return;
            (acc[group][target] = acc[group][target] || []).push(nm);
        };
        const addExtra = (group, target) => { (acc[group][target] = acc[group][target] || []).push(nm); };
        (e.prerequisite || []).forEach(p => addKp('prerequisite', p));
        (e.confusable || []).forEach(c => addKp('confusable', c));
        (e.examAbility || []).forEach(a => addExtra('examAbility', a));
        (e.requireAbility || []).forEach(a => addExtra('requireAbility', a));
        (e.questionType || []).forEach(q => addExtra('questionType', q));
        (e.methods || []).forEach(m => addExtra('methods', m));
        (e.errorPoints || []).forEach(er => addExtra('errorPoints', er));
    });
    // 后续：前置指向子树内节点的外部知识点
    Object.keys(kpRelations).forEach(nm => {
        if (subtree.has(nm)) return;
        if ((kpRelations[nm].prerequisite || []).some(p => subtree.has(p))) acc.followUps[nm] = ['前置'];
    });
    return acc;
}

// 面板用关系数据：优先取自身维护的直接关系，无则聚合子树
function kgEntryOf(name) {
    const direct = kpRelations[name];
    if (direct) {
        const f = (arr) => { const o = {}; (arr || []).forEach(t => (o[t] = [name])); return o; };
        const fu = {}; (kgIndex.followUps[name] || []).forEach(t => (fu[t] = [name]));
        return {
            prerequisite: f(direct.prerequisite), confusable: f(direct.confusable),
            examAbility: f(direct.examAbility), requireAbility: f(direct.requireAbility),
            questionType: f(direct.questionType), methods: f(direct.methods),
            errorPoints: f(direct.errorPoints), followUps: fu
        };
    }
    return kgAggEntry(name);
}

// 当前可见的知识点（模块过滤 + 深度过滤）；ignoreModules=true 时忽略目录模块开关（统计条算总数用）
function kgVisibleKpNodes(ignoreModules) {
    return kgIndex.list.filter(n => {
        const info = kgIndex.byName[n.name];
        if (!ignoreModules && kgState.modules[info.module] === false) return false;
        if (n.level > kgState.depth) return false;
        // 范围开关（渲染层）：默认仅保留周期学情包含的知识点——零覆盖一级模块按归属模块整棵剔除
        // （模块行及其全部后代含 unlearned，避免孤儿节点漂浮；目录行同步隐藏），
        // 有覆盖模块内 none 节点隐藏；勾选后全量；图谱固定知识点树，不随当前维度豁免
        if (!showAllKp) {
            if (n.level >= 1 && kpModuleCoverage(info.module).covered === 0) return false;
            if (n.level >= 2 && evidenceStateOf(n.name).state === 'none') return false;
        }
        return true;
    });
}

// 收集指定知识点集合的关联边：只收知识点 ↔ 知识点（前置 / 易混淆），
// 能力 / 题型 / 方法 / 易错点属关联节点池，不进画布（只看详情面板），避免跨维度节点抢占视觉焦点
function kgCollectEdges(kpSet) {
    const edges = [];
    Object.keys(kpRelations).forEach(name => {
        if (!kpSet[name]) return;
        const e = kpRelations[name];
        (e.prerequisite || []).forEach(p => { if (kpSet[p] && kgState.rels.prerequisite) edges.push({ rel: 'prerequisite', source: p, target: name }); });
        (e.confusable || []).forEach(c => { if (kpSet[c] && kgState.rels.confusable) edges.push({ rel: 'confusable', source: name, target: c }); });
    });
    return { edges };
}

// 构图：可见知识点 + 知识点间关联边 + 树状结构边；ignoreModules=true 时不套目录模块开关（统计条分母用）
function kgBuildGraph(ignoreModules) {
    const visible = {};
    kgVisibleKpNodes(ignoreModules).forEach(n => { visible[n.name] = n; });

    let kpSet = visible;
    if (kgState.onlyRelated) {
        const first = kgCollectEdges(visible);
        const linked = new Set();
        first.edges.forEach(e => { linked.add(e.source); linked.add(e.target); });
        kpSet = {};
        Object.keys(visible).forEach(nm => { if (linked.has(nm)) kpSet[nm] = visible[nm]; });
    }

    const { edges } = kgCollectEdges(kpSet);

    if (kgState.rels.structure) {
        Object.keys(kpSet).forEach(name => {
            const parent = kgIndex.byName[name].parent;
            if (parent && kpSet[parent]) edges.push({ rel: 'structure', source: parent, target: name });
        });
    }
    return { kpSet, edges };
}

// 放射布局坐标：知识点按模块扇区径向排布
function kgRadialPositions(nodes, kpSet, dom) {
    const W = dom.clientWidth || 900, H = dom.clientHeight || 600;
    const cx = W / 2, cy = H / 2;
    const R = Math.min(W, H) * 0.42;
    const radius = { 1: R * 0.30, 2: R * 0.62, 3: R * 0.92 };
    const maxL = Math.max(1, ...Object.values(kpSet).map(n => n.level));

    const leavesOf = (n) => {
        let c = 0;
        const walk = (m) => { if (m.level === maxL) c++; (m.children || []).forEach(walk); };
        walk(n);
        return Math.max(c, 1);
    };
    const inSet = (n) => !!kpSet[n.name];

    const pos = {};
    const modules = (AppData.kpTree.children || []).filter(inSet);
    const assign = (n, a0, a1) => {
        const mid = (a0 + a1) / 2;
        pos[n.name] = { x: cx + Math.cos(mid) * (radius[n.level] || R), y: cy + Math.sin(mid) * (radius[n.level] || R), angle: mid };
        const kids = (n.children || []).filter(inSet);
        if (!kids.length) return;
        const tot = kids.reduce((s, k) => s + leavesOf(k), 0) || 1;
        let cur = a0;
        kids.forEach(k => { const sp = (leavesOf(k) / tot) * (a1 - a0); assign(k, cur, cur + sp); cur += sp; });
    };

    if (modules.length) {
        const totalLeaves = modules.reduce((s, m) => s + leavesOf(m), 0) || 1;
        let acc = -Math.PI / 2;
        modules.forEach(m => { const span = (leavesOf(m) / totalLeaves) * Math.PI * 2; assign(m, acc, acc + span); acc += span; });
    } else {
        // 仅关联模式下可能没有一级节点：剩余知识点均匀成环
        const names = Object.keys(kpSet);
        names.forEach((nm, i) => {
            const ang = -Math.PI / 2 + (i / names.length) * Math.PI * 2;
            pos[nm] = { x: cx + Math.cos(ang) * R * 0.6, y: cy + Math.sin(ang) * R * 0.6, angle: ang };
        });
    }

    nodes.forEach(nd => { if (nd.kp && pos[nd.name]) { nd.x = pos[nd.name].x; nd.y = pos[nd.name].y; } });
}

// 渲染图谱（力导向 / 放射两种布局可切换）
function kgRender() {
    const dom = document.getElementById('kgChart');
    if (!dom) return;
    if (!panelVisible('analysisTabPanel')) return; // 页签隐藏期间跳过，切换页签时再渲染
    if (currentView !== 'graph') return; // 四视图合并后：关联图谱视图未激活时跳过，切换视图时再渲染
    if (!window.echarts) { setTimeout(kgRender, 500); return; }
    if (!kgChart) {
        kgChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        kgChart.on('click', (params) => {
            if (params.dataType === 'node' && params.data && params.data.kp) kgSelectNode(params.data.name);
        });
    }

    const { kpSet, edges } = kgBuildGraph();
    const statEl = document.getElementById('kgStat');

    const kpCount = Object.keys(kpSet).length;
    // 统计条口径：可见知识点数 / 知识点总数。总数 = 与可见集合同口径（深度、范围开关、仅看关联）
    // 但不套目录模块开关，所以目录里隐藏模块时只有分子减少，分母不变
    const kpTotal = Object.keys(kgBuildGraph(true).kpSet).length;
    // 范围内无证据节点计数（none 已学未检测 + unlearned 未学）：不再占一个数字位，改挂到统计条悬停提示里
    const noEvCount = Object.values(kpSet).filter(n => {
        const st = evidenceStateOf(n.name).state;
        return st === 'none' || st === 'unlearned';
    }).length;
    // 画布只画知识点与知识点间关系：统计条只给两个数字（当前显示数量 / 总数量），不再展示关联边数
    if (statEl) {
        statEl.innerHTML = `知识点 <b>${kpCount}</b><span class="kg-stat-total"> / ${kpTotal}</span>`;
        statEl.title = `当前画布显示 ${kpCount} 个知识点，当前深度与范围内共 ${kpTotal} 个` +
            (noEvCount ? `；其中未检测 ${noEvCount} 个（未知 ≠ 未掌握）` : '');
    }

    if (!kpCount) {
        kgChart.clear();
        kgChart.setOption({
            graphic: [{ type: 'text', left: 'center', top: 'middle', style: { text: '请至少选择一个知识模块或开启一类关系', fill: '#94a3b8', fontSize: 13 } }]
        });
        return;
    }

    // 断层警示：节点角标口径与图谱诊断断层卡一致（kgCollectFaults：掌握度<60 且有证据，最多 5 项）
    const kgFaultNames = new Set(kgCollectFaults().map(f => f.node.name));

    const nodes = [];
    Object.values(kpSet).forEach(n => {
        const info = kgIndex.byName[n.name];
        const isFault = kgFaultNames.has(n.name);
        // 证据四态灰色编码：none/unlearned 恒灰+降透明度（勾选「查看全部知识点」后仍灰，可分辨无数据节点）；
        // 无证据节点不展示掌握度（未知 ≠ 未掌握）
        const ev = evidenceStateOf(n.name);
        const noEv = ev.state === 'none' || ev.state === 'unlearned';
        const size = kgState.layout === 'radial' ? [0, 24, 13, 8][n.level] : [0, 28, 15, 9][n.level];
        // 节点填充色 = 掌握度档位色（红/黄/绿），不再按所属模块取色；断层节点另加红色描边 + 光晕强调
        const hex = noEv ? '#94a3b8' : statusOf(masteryOf(n)).hexColor;
        nodes.push({
            name: n.name, kp: true, level: n.level, module: info.module, path: info.path,
            value: noEv ? null : Math.round(masteryOf(n) * 10) / 10, fault: isFault,
            evState: ev.state, evSource: ev.source || null, noEv,
            symbol: 'circle', symbolSize: size,
            itemStyle: {
                color: hex,
                opacity: noEv ? 0.55 : 1,
                borderColor: isFault ? '#b91c1c' : '#fff',
                borderWidth: isFault ? 3 : (n.level === 1 ? 2 : 1),
                shadowColor: isFault ? 'rgba(239, 68, 68, 0.55)' : 'transparent',
                shadowBlur: isFault ? 12 : 0
            },
            label: {
                // 简洁：只显示一、二级文字（三级不显示）；自动/全显：所有节点都显示文字，区别在 labelLayout 是否隐藏重叠
                show: kgState.labelMode !== 'compact' || n.level <= 2,
                position: 'right', distance: 4,
                color: noEv ? '#94a3b8' : (n.level === 1 ? '#1e293b' : '#475569'),
                fontSize: n.level === 1 ? 11.5 : 10.5,
                fontWeight: n.level === 1 ? 700 : 500
            }
        });
    });

    if (kgState.layout === 'radial') kgRadialPositions(nodes, kpSet, dom);

    const links = edges.map(e => {
        const def = KP_RELATION_DEFS[e.rel];
        // 断层边：指向断层节点(与断层卡同口径) 且前置有证据且未牢固(<70) 的前置边，红色加粗警示——红边即断层卡上的根因链；
        // 无证据前置不算断层（未知 ≠ 未掌握），与 weakestPrereqEvidence 口径一致（history 用历史得分率）
        let broken = false;
        if (e.rel === 'prerequisite' && kgFaultNames.has(e.target)) {
            const sInfo = kgIndex.byName[e.source];
            const sEv = sInfo ? evidenceStateOf(e.source) : null;
            broken = !!(sEv && (sEv.state === 'period' || sEv.state === 'history') && sEv.rate < 70);
        }
        return {
            source: e.source, target: e.target, rel: e.rel, broken,
            lineStyle: {
                color: broken ? '#ef4444' : def.color,
                width: broken ? 2.5 : def.width,
                type: def.lineType,
                curveness: e.rel === 'structure' ? 0 : 0.18,
                opacity: broken ? 1 : (e.rel === 'structure' ? 0.55 : 0.85),
                shadowColor: broken ? 'rgba(239, 68, 68, 0.35)' : 'transparent',
                shadowBlur: broken ? 6 : 0
            }
        };
    });

    const series = {
        type: 'graph',
        roam: true,
        draggable: true,
        scaleLimit: { min: 0.25, max: 4 },
        edgeSymbol: ['none', 'arrow'],
        edgeSymbolSize: 6,
        // 标签避让：自动=重叠标签自动隐藏；全显=强制全部显示（允许重叠）
        labelLayout: kgState.labelMode === 'all' ? { hideOverlap: false } : { hideOverlap: true },
        emphasis: { focus: 'adjacency', scale: 1.15 },
        lineStyle: { curveness: 0.18 },
        data: nodes,
        links: links
    };
    if (kgState.layout === 'force') {
        series.layout = 'force';
        series.force = { repulsion: 170, edgeLength: [40, 120], gravity: 0.15, friction: 0.2 };
    } else {
        series.layout = 'none';
    }

    kgChart.setOption({
        tooltip: {
            confine: true,
            formatter: (p) => {
                if (p.dataType === 'edge') {
                    const d = KP_RELATION_DEFS[p.data.rel];
                    const warn = p.data.broken ? '<br><span style="color:#ef4444;font-weight:700">⚠ 前置未牢固、后续已脱节，疑似学习断层</span>' : '';
                    return `<b>${d.name}</b><br>${escapeHTML(p.data.source)} → ${escapeHTML(p.data.target)}${warn}`;
                }
                const d = p.data;
                if (d.noEv) {
                    return `<b>${escapeHTML(d.name)}</b><br>${['', '一级', '二级', '三级'][d.level]}知识点 · ${escapeHTML(d.module)}<br><span style="color:#94a3b8">${d.evState === 'unlearned' ? '教学进度未到 · 未检测' : '已学 · 本期暂无作答证据（未知 ≠ 未掌握）'}</span>`;
                }
                const hisTip = d.evState === 'history' ? `<br>历史证据：${escapeHTML(d.evSource || '周期外检测')}（本期未考查）` : '';
                const faultTip = d.fault ? '<br><span style="color:#ef4444;font-weight:700">⚠ 断层薄弱（掌握度 <60%），点击查看关联详情</span>' : '';
                return `<b>${escapeHTML(d.name)}</b><br>${['', '一级', '二级', '三级'][d.level]}知识点 · ${escapeHTML(d.module)}<br>班级掌握度：${d.value}%${hisTip}${faultTip}`;
            }
        },
        series: [series]
    }, true);

    if (kgState.selected && kgIndex.byName[kgState.selected]) kgChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name: kgState.selected });
}

// 选中知识点：图谱高亮 + 详情面板
function kgSelectNode(name) {
    if (kgState.selected !== name) kgState.detailTab = 'relations';
    kgState.selected = name;
    kgRenderDetail(name);
    if (kgChart && name && kgIndex.byName[name]) {
        kgChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
        kgChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name });
    }
}

function kgRenderDetail(name) {
    const panel = document.getElementById('kgDetailPanel');
    if (!panel) return;
    if (!kgAbilityIndex.built) kgBuildAbilityIndex();
    // 能力同属知识点维度：点开能力行进能力详情，不再当成「图谱里不存在的节点」静默忽略
    if (name && !kgIndex.byName[name] && kgAbilityIndex.byName[name]) {
        kgRenderAbilityDetail(name, panel);
        return;
    }
    if (!name || !kgIndex.byName[name]) {
        panel.innerHTML = `<div class="kg-detail-empty"><i class="fas fa-hand-pointer"></i><p>点击图谱中的节点<br>查看知识点关联详情</p></div>`;
        return;
    }

    const info = kgIndex.byName[name];
    const n = info.node;
    const children = n.children || [];
    // 证据四态：无证据节点头部显示「未检测」（不展示演示掌握度）；history 用历史得分率
    const ev = evidenceStateOf(name);
    const noEv = ev.state === 'none' || ev.state === 'unlearned';
    const shownMastery = ev.state === 'history' ? ev.rate : masteryOf(n);
    const st = noEv ? null : statusOf(shownMastery);
    const entry = kgEntryOf(name);

    const GROUPS = [
        { key: 'prerequisite', title: '前置知识', color: KP_RELATION_DEFS.prerequisite.color, kp: true },
        { key: 'followUps', title: '后续知识', color: KP_RELATION_DEFS.prerequisite.color, kp: true },
        { key: 'confusable', title: '易混淆知识点', color: KP_RELATION_DEFS.confusable.color, kp: true },
        { key: 'examAbility', title: '考查能力', color: KP_RELATION_DEFS.examAbility.color },
        { key: 'requireAbility', title: '依赖能力', color: KP_RELATION_DEFS.requireAbility.color },
        { key: 'questionType', title: '考查题型', color: KP_RELATION_DEFS.questionType.color },
        { key: 'methods', title: '常用方法', color: KP_RELATION_DEFS.method.color },
        { key: 'errorPoints', title: '易错点', color: KP_RELATION_DEFS.errorPoint.color }
    ];

    // 关联对端得分率：所有关联关系的对端都是一个知识点，只是分属不同维度——前置/后续/易混淆/子节点在
    // 知识点树，考查/依赖能力在能力树，题型/方法/易错点在题库标签维度。行尾一律取「对端自己的周期得分率」，
    // 取不到就出「-」；禁止用引用它的知识点均分冒充（那是别的维度的分，不是这个节点的表现）
    // 接入点：题型 / 方法 / 易错点目前无自己的挂接数据（题库只回传 atoms / abilities 两个标签字段），
    // 待题库按对应维度回传标签后在此处接上派生掌握度即可，不必改渲染层
    const relatedRateOf = (name) => {
        if (!kgAbilityIndex.built) kgBuildAbilityIndex();
        if (kgAbilityIndex.byName[name]) {                 // 能力维度
            const ev = abilityEvidenceOf(name);
            const rate = (ev.state === 'period' && ev.rate !== null && ev.rate !== undefined) ? ev.rate : null;
            return {
                rate,
                title: rate !== null ? '能力维度周期内得分率（按该能力标签挂接题目分值加权）'
                    : '本期无题目挂接该能力，无得分率（未知 ≠ 未掌握）'
            };
        }
        // 题型 / 方法 / 易错点维度：题库未回传这三类标签的作答挂接，无对端自己的分
        return { rate: null, title: '该维度本期无题库挂接数据，无自身得分率（未知 ≠ 未掌握）' };
    };

    // relRow：一条关联清单行 = 名称 + 周期内得分率。行身份（一级/二级/三级知识点、能力、题型、方法、易错点）
    // 由所属分组标题表达，不再逐行挂标签胶囊——300px 面板里标签占了两个字的宽度，知识点名反被截断。
    // 得分率位只有两种结果：本期有作答证据 → 数字；本期无证据 / 未学 / 仅有周期外历史证据 → 「-」。
    // 禁止把「未检测」写成一格文字或补 0 冒充数值（未知 ≠ 未掌握）
    const relRow = (target, dotColor, rate, opts) => {
        const o = opts || {};
        const tip = escapeHTML(o.title || '周期内得分率');
        const hasRate = rate !== null && rate !== undefined;
        const rateHtml = hasRate
            ? `<span class="kg-rel-mastery" style="color:${statusOf(rate).color}" title="${tip}">${rate.toFixed(0)}%</span>`
            : `<span class="kg-rel-rate-none" title="${tip}">-</span>`;
        return `
        <div class="kg-rel-row${o.broken ? ' kg-rel-broken' : ''}" data-target="${escapeHTML(target)}">
            <span class="kg-rel-dot" style="background:${dotColor}"></span>
            <span class="kg-rel-name">${escapeHTML(target)}</span>
            ${rateHtml}
            ${o.broken ? '<span class="kg-rel-break">断层</span>' : ''}
        </div>`;
    };

    let relHtml = '';
    let relTotal = 0;
    GROUPS.forEach(g => {
        const map = entry[g.key] || {};
        const keys = Object.keys(map);
        if (!keys.length) return;
        relTotal += keys.length;
        const shown = keys.slice(0, 8);
        relHtml += `<div class="kg-rel-group">
            <div class="kg-rel-title" style="color:${g.color}">${g.title} <span>${keys.length}</span></div>` +
            shown.map(k => {
                // 知识点行：掌握度只在索引内且有证据时才有值（无证据前置不出，未知 ≠ 未掌握）；
                // 前置行命中断层链（当前节点未掌握 <60 且前置 <70）红底警示
                const kInfo = g.kp ? kgIndex.byName[k] : null;
                const kEv = kInfo ? evidenceStateOf(k) : null;
                const kNoEv = kEv && (kEv.state === 'none' || kEv.state === 'unlearned');
                const kMastery = (kInfo && !kNoEv) ? (kEv.state === 'history' ? kEv.rate : masteryOf(kInfo.node)) : null;
                const brokenRow = g.key === 'prerequisite' && !noEv && kMastery !== null && shownMastery < 60 && kMastery < 70;
                // 展示口径：只认周期内证据，unlearned / 本期未检测 / 仅有周期外历史证据一律「-」
                const kRate = (kEv && kEv.state === 'period' && kEv.rate !== null && kEv.rate !== undefined) ? kEv.rate : null;
                if (g.kp) {
                    // 行首色点 = 目标知识点自身掌握情况（无证据灰，历史证据仍按掌握度取色，与图谱同口径）
                    const dotColor = kMastery === null ? '#94a3b8' : statusOf(kMastery).hexColor;
                    return relRow(k, dotColor, kRate, {
                        broken: brokenRow,
                        title: kRate !== null ? '周期内得分率'
                            : (kEv && kEv.state === 'history' ? '本期未考查，仅有周期外历史证据，不出本期得分率'
                                : '本期无作答证据，无得分率（未知 ≠ 未掌握）')
                    });
                }
                // 其余分组（能力 / 题型 / 方法 / 易错点）：对端同样是知识点，取它自己所在维度的周期得分率
                const r = relatedRateOf(k);
                return relRow(k, r.rate === null ? '#94a3b8' : statusOf(r.rate).hexColor, r.rate, { title: r.title });
            }).join('') +
            (keys.length > 8 ? `<div class="kg-rel-more">… 及另外 ${keys.length - 8} 项</div>` : '') +
            `</div>`;
    });

    const childRows = children.map(child => {
        const childName = child.name;
        const childEv = evidenceStateOf(childName);
        const childNoEv = childEv.state === 'none' || childEv.state === 'unlearned';
        const childMastery = childNoEv
            ? null
            : (childEv.state === 'history' ? childEv.rate : masteryOf(child));
        const dotColor = childMastery === null ? '#94a3b8' : statusOf(childMastery).hexColor;
        // 子节点行同样只出周期内得分率（层级已由标题与路径表达，不再挂「x级知识点」标签）
        const childRate = (childEv.state === 'period' && childEv.rate !== null && childEv.rate !== undefined) ? childEv.rate : null;
        return relRow(childName, dotColor, childRate, {
            title: childRate !== null ? '周期内得分率'
                : (childEv.state === 'history' ? '本期未考查，仅有周期外历史证据，不出本期得分率'
                    : '本期无作答证据，无得分率（未知 ≠ 未掌握）')
        });
    }).join('');
    const childrenHtml = `<div class="kg-rel-group">
        <div class="kg-rel-title" style="color:var(--primary)">直接子节点 <span>${children.length}</span></div>
        ${childRows}
    </div>`;
    const activeTab = kgState.detailTab === 'children' ? 'children' : 'relations';
    const activeListHtml = activeTab === 'children'
        ? (childRows ? childrenHtml : '<div class="kg-detail-none">该知识点暂无直接子节点</div>')
        : (relHtml || '<div class="kg-detail-none">该知识点暂未维护关联关系</div>');

    panel.innerHTML = `
        <div class="kg-detail-head">
            <span class="kg-detail-level">${['', '一级', '二级', '三级'][n.level]}知识点</span>
            ${noEv
                ? `<span class="kg-detail-mastery" style="color:#94a3b8" title="${ev.state === 'unlearned' ? '教学进度未到，未检测' : '已学 · 本期暂无作答证据（未知 ≠ 未掌握）'}">未检测</span>`
                : `<span class="kg-detail-mastery" style="color:${st.color}">${shownMastery.toFixed(1)}%</span>`}
        </div>
        <h4 class="kg-detail-title">${escapeHTML(name)}</h4>
        <div class="kg-detail-path">${escapeHTML(info.path)}</div>
        <div class="kg-detail-stats" aria-label="节点详情列表切换">
            <button type="button" class="${activeTab === 'relations' ? 'active' : ''}" data-detail-tab="relations" aria-pressed="${activeTab === 'relations'}">关联关系<b>${relTotal}</b></button>
            <button type="button" class="${activeTab === 'children' ? 'active' : ''}" data-detail-tab="children" aria-pressed="${activeTab === 'children'}">子节点<b>${children.length}</b></button>
        </div>
        ${activeTab === 'relations' ? `<button type="button" class="kg-detail-diag-btn" id="kgDetailDiagBtn" title="查看该知识点的前后序证据与分目的加练建议">
            <i class="fas fa-diagram-project"></i> 前后序关联诊断
        </button>` : ''}
        <div class="kg-detail-scroll">${activeListHtml}</div>`;

    // 统计项即列表切换入口；诊断按钮只存在于关联关系列表。
    panel.querySelectorAll('[data-detail-tab]').forEach(btn => {
        btn.onclick = () => {
            const nextTab = btn.dataset.detailTab;
            if (nextTab === activeTab) return;
            kgState.detailTab = nextTab;
            kgRenderDetail(name);
        };
    });

    // 点击关系行 → 跳转选中目标。考查 / 依赖能力的对端也是知识点（能力树节点），同样进详情；
    // 能力不在画布上，所以不走图谱高亮，只换面板
    panel.querySelectorAll('.kg-rel-row').forEach(row => {
        row.onclick = () => {
            const t = row.dataset.target;
            if (kgIndex.byName[t] || kgAbilityIndex.byName[t]) {
                kgSelectNode(t);
            } else if (kgChart) {
                kgChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
                kgChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name: t });
            }
        };
    });

    // F14：前后序关联诊断入口（与断层卡 / 证据总览卡入口一致，打开右侧抽屉）
    const diagBtn = document.getElementById('kgDetailDiagBtn');
    if (diagBtn) diagBtn.onclick = () => openRelDiagDrawer(name);

}

// 能力详情面板：能力同属知识点维度，只是树不同、挂接标签不同。
// 结构与知识点面板一致：头部（层级 + 周期得分率）+ 反向引用清单（哪些知识点挂它为考查 / 依赖能力）+ 子能力。
// 行尾仍只出对端自己的周期得分率（这里对端是知识点，取知识点分），不出现任何派生均值。
// 能力不上图，所以不提供前后序关联诊断入口。
function kgRenderAbilityDetail(name, panel) {
    const info = kgAbilityIndex.byName[name];
    if (!info) return;
    kgBuildAbilityRefs();
    const node = info.node;
    const ev = abilityEvidenceOf(name);
    const rate = (ev.state === 'period' && ev.rate !== null && ev.rate !== undefined) ? ev.rate : null;
    const st = rate === null ? null : statusOf(rate);
    const children = node.children || [];
    const refs = kgAbilityRefs.byAbility[name] || { exam: [], require: [] };
    // 同一知识点可能同时挂考查与依赖（规则 6 只计一次），计数去重，两个分组仍按关系类型分列
    const refCount = new Set(refs.exam.concat(refs.require)).size;
    const activeTab = kgState.detailTab === 'children' ? 'children' : 'relations';

    // 引用方是知识点，行尾取该知识点自己的周期得分率；无证据出「-」
    const kpRow = (kp) => {
        const e = evidenceStateOf(kp);
        const r = (e.state === 'period' && e.rate !== null && e.rate !== undefined) ? e.rate : null;
        const tip = r === null
            ? (e.state === 'history' ? '本期未考查，仅有周期外历史证据，不出本期得分率' : '本期无作答证据，无得分率（未知 ≠ 未掌握）')
            : '该知识点周期内得分率';
        const dot = r === null ? '#94a3b8' : statusOf(r).hexColor;
        return `<div class="kg-rel-row" data-target="${escapeHTML(kp)}">
            <span class="kg-rel-dot" style="background:${dot}"></span>
            <span class="kg-rel-name">${escapeHTML(kp)}</span>
            ${r === null
                ? `<span class="kg-rel-rate-none" title="${escapeHTML(tip)}">-</span>`
                : `<span class="kg-rel-mastery" style="color:${statusOf(r).color}" title="${escapeHTML(tip)}">${r.toFixed(0)}%</span>`}
        </div>`;
    };
    const groupHtml = (title, color, list, emptyText) => `<div class="kg-rel-group">
        <div class="kg-rel-title" style="color:${color}">${title} <span>${list.length}</span></div>
        ${list.length ? list.map(kpRow).join('') : `<div class="kg-detail-none">${emptyText}</div>`}
    </div>`;

    const relHtml = groupHtml('挂接为考查能力的知识点', KP_RELATION_DEFS.examAbility.color, refs.exam, '暂无知识点把该能力列为考查能力')
        + groupHtml('挂接为依赖能力的知识点', KP_RELATION_DEFS.requireAbility.color, refs.require, '暂无知识点把该能力列为依赖能力');
    const childrenHtml = children.length
        ? `<div class="kg-rel-group">
            <div class="kg-rel-title" style="color:var(--primary)">子能力 <span>${children.length}</span></div>
            ${children.map(c => {
                const cev = abilityEvidenceOf(c.name);
                const cr = (cev.state === 'period' && cev.rate !== null && cev.rate !== undefined) ? cev.rate : null;
                const tip = cr === null ? '本期无题目挂接该能力，无得分率（未知 ≠ 未掌握）' : '能力维度周期内得分率';
                const dot = cr === null ? '#94a3b8' : statusOf(cr).hexColor;
                return `<div class="kg-rel-row" data-target="${escapeHTML(c.name)}">
                    <span class="kg-rel-dot" style="background:${dot}"></span>
                    <span class="kg-rel-name">${escapeHTML(c.name)}</span>
                    ${cr === null
                        ? `<span class="kg-rel-rate-none" title="${escapeHTML(tip)}">-</span>`
                        : `<span class="kg-rel-mastery" style="color:${statusOf(cr).color}" title="${escapeHTML(tip)}">${cr.toFixed(0)}%</span>`}
                </div>`;
            }).join('')}
        </div>`
        : '<div class="kg-detail-none">该能力暂无子能力</div>';

    panel.innerHTML = `
        <div class="kg-detail-head">
            <span class="kg-detail-level">${['', '一级', '二级', '三级'][info.level]}能力</span>
            ${rate === null
                ? `<span class="kg-detail-mastery" style="color:#94a3b8" title="本期无题目挂接该能力标签（未知 ≠ 未掌握）">未检测</span>`
                : `<span class="kg-detail-mastery" style="color:${st.color}">${rate.toFixed(1)}%</span>`}
        </div>
        <h4 class="kg-detail-title">${escapeHTML(name)}</h4>
        <div class="kg-detail-path">${escapeHTML(info.path)}</div>
        <div class="kg-detail-stats" aria-label="能力详情列表切换">
            <button type="button" class="${activeTab === 'relations' ? 'active' : ''}" data-detail-tab="relations" aria-pressed="${activeTab === 'relations'}">关联知识点<b>${refCount}</b></button>
            <button type="button" class="${activeTab === 'children' ? 'active' : ''}" data-detail-tab="children" aria-pressed="${activeTab === 'children'}">子能力<b>${children.length}</b></button>
        </div>
        <div class="kg-detail-scroll">${activeTab === 'children' ? childrenHtml : relHtml}</div>`;

    panel.querySelectorAll('[data-detail-tab]').forEach(btn => {
        btn.onclick = () => {
            if (btn.dataset.detailTab === activeTab) return;
            kgState.detailTab = btn.dataset.detailTab;
            kgRenderAbilityDetail(name, panel);
        };
    });
    // 两类清单里的行都是知识点名（引用方 / 子能力），直接进对应详情
    panel.querySelectorAll('.kg-rel-row').forEach(row => {
        row.onclick = () => kgSelectNode(row.dataset.target);
    });
}

// ── 统一目录（四视图共用）：按维度与视图渲染一级节点过滤器，图谱视图固定知识点模块 ──

// 能力维度目录色板（已废弃：能力节点同样按掌握度着色，保留空注释位便于检索历史代码）

// 能力维度一级索引：能力名 → 所属一级节点（热力演进行过滤用）
const ablIndex = { byName: {} };
function buildAblIndex() {
    ablIndex.byName = {};
    (AppData.abilityTree.children || []).forEach(m => {
        flattenTree(m, false).forEach(n => { ablIndex.byName[n.name] = m.name; });
    });
}

// 统一目录状态：图谱视图固定消费知识点模块状态；其余视图随当前维度（两维度各自保持互不干扰）
function dirStateOf() {
    if (currentDimension === 'kp' || currentView === 'graph') return kgState.modules;
    if (!kgState.abilityModules) {
        kgState.abilityModules = {};
        (AppData.abilityTree.children || []).forEach(m => { kgState.abilityModules[m.name] = true; });
    }
    return kgState.abilityModules;
}

// 目录过滤变化后刷新当前视图（四视图各自在渲染层过滤，统计口径不受影响）
function refreshViewsForDir() {
    if (currentView === 'tree') initTreeChart();
    else if (currentView === 'heat') renderHeatView();
    else if (currentView === 'table') renderTable(currentTableMode);
    else kgRender();
}

// 左侧统一目录：色点 + 名称 + 得分率徽章 + 覆盖/计数徽章（替代原静态章节目录）
function kgRenderModules() {
    const listEl = document.getElementById('kgModuleList');
    if (!listEl) return;
    const useKpDir = currentDimension === 'kp' || currentView === 'graph';
    const tree = useKpDir ? AppData.kpTree : AppData.abilityTree;
    const state = useKpDir ? kgState.modules : (kgState.abilityModules || (kgState.abilityModules = {}));
    const modules = (tree.children || []);
    // 范围开关联动目录：默认（未勾选）仅显示周期学情包含的知识点模块（零覆盖模块行隐藏，计数随可见集合）；
    // 勾选后显示全部（零覆盖模块琥珀警示 + 可开关）；能力目录无证据概念不受影响；隐藏模块的开关状态字典保留，恢复显示不丢
    const dirModules = (useKpDir && !showAllKp)
        ? modules.filter(m => kpModuleCoverage(m.name).covered > 0)
        : modules;
    listEl.innerHTML = dirModules.map(m => {
        const on = state[m.name] !== false;
        const count = flattenTree(m, false).length;
        const st = statusOf(masteryOf(m));
        // 知识点目录：纯计数升级为覆盖徽章「已考x/y」（有检测证据 period+history / 子树总数）；
        // 零覆盖模块降饱和 + 得分率徽章替换为「未检测」（未知 ≠ 未掌握，不展示误导性得分率）
        const cov = useKpDir ? kpModuleCoverage(m.name) : null;
        const zeroCov = !!cov && cov.covered === 0;
        // 目录色点 = 该模块（或能力）的掌握度档位色，无检测证据恒灰；与图谱节点 / 表格同一套掌握度配色，不再按类型取色
        const dotColor = zeroCov ? '#94a3b8' : st.hexColor;
        const countHtml = cov
            ? `<span class="kg-mod-cov${zeroCov ? ' zero' : ''}" title="本期已检测 ${cov.covered} / 共 ${cov.total} 个知识点（含周期外历史证据）">已考${cov.covered}/${cov.total}</span>`
            : `<span class="kg-mod-count">${count}</span>`;
        const scoreHtml = zeroCov
            ? `<span class="kg-mod-score kg-mod-none" title="本期任务未覆盖该模块，暂无作答证据（未知 ≠ 未掌握）">未检测</span>`
            : `<span class="kg-mod-score" style="color:${st.hexColor};background:${st.hexColor}1a" title="周期汇总得分率">${Math.round(masteryOf(m))}%</span>`;
        return `<div class="kg-module-item ${on ? '' : 'off'}${zeroCov ? ' zero-coverage' : ''}" data-module="${escapeHTML(m.name)}">
            <i class="kg-mod-dot" style="background:${dotColor}"></i>
            <span class="kg-mod-name">${escapeHTML(m.name)}</span>
            ${scoreHtml}
            ${countHtml}
        </div>`;
    }).join('');
    listEl.querySelectorAll('.kg-module-item').forEach(item => {
        item.onclick = () => {
            state[item.dataset.module] = state[item.dataset.module] === false;
            kgRenderModules();
            refreshViewsForDir();
        };
    });
    const onCnt = dirModules.filter(m => state[m.name] !== false).length;
    const cntEl = document.getElementById('kgModuleCount');
    if (cntEl) cntEl.innerText = `${onCnt}/${dirModules.length}`;
    const titleEl = document.getElementById('dirTitle');
    if (titleEl) titleEl.innerText = useKpDir ? '知识模块' : '核心素养';
    // 「查看全部知识点」复选框：仅知识点目录显示（能力树无证据状态概念；图谱视图固定知识点树故恒显）；勾选态与 showAllKp 同步
    const showAllWrap = document.getElementById('kgShowAllWrap');
    const showAllBox = document.getElementById('kgShowAll');
    if (showAllWrap) {
        showAllWrap.style.display = useKpDir ? '' : 'none';
        if (showAllBox && showAllBox.checked !== showAllKp) showAllBox.checked = showAllKp;
    }
}

// 掌握度色阶图例项（与 statusOf / 图谱节点 / 目录色点同源；withGray 控制是否附「无证据」灰项）
function masteryLegendItemsHtml(withGray) {
    const n = masteryLevels.length;
    const items = masteryLevels.map((lv, i) => {
        const range = i === 0 ? `≥${lv.min}%` : (i === n - 1 ? `<${lv.max}%` : `${lv.min}~${lv.max}%`);
        return `<span class="legend-item"><i class="dot" style="background:${masteryTierHex(i, n)}"></i>${lv.name} ${range}</span>`;
    }).join('');
    return items + (withGray ? '<span class="legend-item"><i class="dot" style="background:#94a3b8"></i>暂无证据 / 未学</span>' : '');
}

// 底部图例：节点掌握度色阶 + 画布可见关系线型（能力/题型/方法/易错点类关系不上画布，故不入图例）
function kgRenderLegend() {
    const el = document.getElementById('kgLegend');
    if (!el) return;
    const relItems = KG_CANVAS_RELATIONS.map(k => {
        const d = KP_RELATION_DEFS[k];
        return `<span class="legend-item" title="${escapeHTML(d.name)}">` +
            `<i class="kg-leg-line" style="border-color:${d.color};border-top-style:${d.lineType}"></i>${d.short}</span>`;
    }).join('');
    // 知识点节点颜色 = 掌握程度（红/黄/绿）而非模块类型；关系线型只覆盖画布上实际会出现的两类关系
    el.innerHTML = `<span class="legend-item kg-leg-title">节点掌握度</span>` + masteryLegendItemsHtml(true) +
        '<i class="kg-leg-sep"></i>' + relItems +
        `<span class="legend-item" style="margin-left:auto;color:#94a3b8">红描边 = 断层薄弱 · 箭头表示关联方向 · 能力/题型/方法/易错点关系见节点详情</span>`;
}

// 初始化图谱：索引构建 + 工具栏事件绑定 + 首次渲染
function initKnowledgeGraph() {
    kgBuildIndex();
    buildAblIndex();
    (AppData.kpTree.children || []).forEach(m => { kgState.modules[m.name] = true; });

    kgRenderModules();
    kgRenderLegend();

    // 布局切换：力导向 / 放射
    const btnForce = document.getElementById('kgBtnForce');
    const btnRadial = document.getElementById('kgBtnRadial');
    if (btnForce && btnRadial) {
        btnForce.onclick = () => {
            kgState.layout = 'force';
            btnForce.classList.add('active');
            btnRadial.classList.remove('active');
            kgRender();
        };
        btnRadial.onclick = () => {
            kgState.layout = 'radial';
            btnRadial.classList.add('active');
            btnForce.classList.remove('active');
            kgRender();
        };
    }

    // 适应画布：重置缩放平移，放射布局重算坐标即自适应
    const btnFit = document.getElementById('kgBtnFit');
    if (btnFit) btnFit.onclick = () => {
        if (!kgChart) return;
        kgChart.dispatchAction({ type: 'restore' });
        if (kgState.layout === 'radial') kgRender();
    };

    // 单选 chip 组（深度 / 标签）
    const bindChipGroup = (groupId, handler) => {
        const group = document.getElementById(groupId);
        if (!group) return;
        group.querySelectorAll('.kg-chip').forEach(chip => {
            chip.onclick = () => {
                group.querySelectorAll('.kg-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                handler(chip.dataset);
            };
        });
    };
    bindChipGroup('kgDepthGroup', (d) => { kgState.depth = Number(d.depth); kgRender(); });
    bindChipGroup('kgLabelGroup', (d) => { kgState.labelMode = d.label; kgRender(); });

    // 关系类型筛选已下线（数据量过大无法一次性取全关联关系），无对应 DOM 绑定；
    // kgState.rels 保持默认口径

    // 仅看有关联的知识点（画布边只剩 kp↔kp，非知识点节点不参与）
    const chkOnly = document.getElementById('kgOnlyRelated');
    if (chkOnly) chkOnly.onchange = (e) => { kgState.onlyRelated = e.target.checked; kgRender(); };

    // 「查看全部知识点」范围开关：目录行 + 树状图 / 表格 / 关联图谱同步过滤（渲染层，统计口径不动）；
    // 热力演进不随开关变化（XK-06.4）
    const showAllBox = document.getElementById('kgShowAll');
    if (showAllBox) showAllBox.onchange = () => {
        showAllKp = showAllBox.checked;
        kgRenderModules();      // 零覆盖模块行随开关显隐（勾选态同步在 kgRenderModules 内，程序设 checked 不触发 onchange）
        refreshViewsForDir();
    };

    kgRender();
    kgSelectNode('对数函数');   // 默认选中示例节点（断层演示链：38% 未掌握 + 前置根因，展示关联详情与红色入口；原「相等向量与共线向量」已划入本期未检测例外）
    renderKgDiagnosis();                    // 首次渲染图谱诊断模块（需 kgIndex 已构建）
}

/* ---------------- 周期分析渲染（整合自班级周期分析报告） ---------------- */


// 周期指标计算：加权均值、稳定度、趋势判定、顽固薄弱
function calcPeriodStats() {
    ensurePeriodModel();
    // 只统计本班有成绩的场次：无成绩场次不参与均值 / 极值 / 趋势 / 年级对比（见 periodScoredTasks）
    const scored = periodScoredTasks();
    const rates = scored.map(t => t.classRate);
    const n = rates.length;
    // 极端情况：周期内本班一场成绩都没有 → 全部指标置 null（页面显示「—」），不拿 0 冒充
    if (!n) {
        return {
            total: 0, pRate: null, gRate: null, prog: null, sd: null, stable: null,
            max: null, min: null, range: null,
            winCnt: 0, examCnt: 0, examWin: 0, assignCnt: 0,
            trend: null, stubSorted: []
        };
    }
    const mean = rates.reduce((a, b) => a + b, 0) / n;
    // 稳定度需要 ≥2 次才有波动可算：总体标准差分母是 n，n=1 时 σ 恒为 0、稳定度恒为 100，
    // 得出的是「只考一次所以极其稳定」这种假结论。故 n<2 时 σ / 稳定度置 null，由页面显示「—」
    const sd = n > 1 ? Math.round(Math.sqrt(rates.reduce((a, v) => a + (v - mean) ** 2, 0) / n) * 10) / 10 : null;
    const pRate = Math.round(mean * 10) / 10;
    // 年级平均得分率：与班级同口径（仅计入本班有成绩场次的 gradeRate 均值）
    const gRate = Math.round(scored.reduce((a, t) => a + t.gradeRate, 0) / n * 10) / 10;
    const prog = Math.round((rates[n - 1] - rates[0]) * 10) / 10;
    const max = Math.max(...rates), min = Math.min(...rates);
    const winCnt = scored.filter(t => t.classRate > t.gradeRate).length;
    const exams = scored.filter(t => t.type === 'exam');
    const examWin = exams.filter(t => t.classRate > t.gradeRate).length;

    let trend;
    // 趋势判定：周期内最近一次较最早一次的变化幅度（不引入周期外基准）
    if (prog >= 3) trend = '显著回升';
    else if (prog >= 1) trend = '缓慢回升';
    else if (prog > -1) trend = '基本持平';
    else if (prog > -3) trend = '缓慢下滑';
    else trend = '明显下滑';

    // 顽固薄弱：该考核项失分率 ≥40% 的已考查场次 ≥3（结构性问题）
    const heatRows = heatData[currentDimension].map(r => {
        const valid = r.values.filter(v => v !== null);
        const avg = valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : 0;
        return { name: r.name, avg, values: r.values, path: r.path, heavyCnt: r.values.filter(v => v !== null && v >= 40).length };
    });
    const stubSorted = heatRows.filter(r => r.heavyCnt >= 3).sort((a, b) => b.avg - a.avg);

    return {
        total: n, pRate, gRate, prog, sd, stable: sd === null ? null : Math.round((100 - sd) * 10) / 10,
        max, min, range: Math.round((max - min) * 10) / 10,
        winCnt, examCnt: exams.length, examWin, assignCnt: n - exams.length,
        trend, stubSorted
    };
}

// 周期概览达标准率分母 = 题目挂接集合（mSet）：本周期被题目挂接的 kpTree 末级节点 + 被题目挂接的能力末级节点，
// 不随「知识点/能力」维度切换。集合外节点本期无作答证据，不进入分母（挂接即证据，不存在「无证据节点」类别）；
// 与 calcPeriodStats.stubSorted（当前维度混合层级，供知识点分析页签消费）区分
function periodLeafNodes() {
    const m = ensurePeriodModel();
    return m.mSet.concat(m.ability);
}

// 全维度末级顽固薄弱：mSet + 能力考核项中满足「同一节点 ≥3 场失分率 ≥40%」者，按累计失分率降序
function periodLeafStubs() {
    return periodLeafNodes()
        .map(r => ({ name: r.name, avg: r.avgLoss, heavyCnt: r.heavyCnt, values: r.values, path: r.path }))
        .filter(r => r.heavyCnt >= 3)
        .sort((a, b) => b.avg - a.avg);
}

// 周期趋势图：本班 vs 年级 vs 上周期基准（考试▲ / 作业●）；仅画本班有成绩的场次，
// 被剔除的场次不提示数量（图上只呈现有成绩的场次，不做剔除计数提示）
function initPeriodTrendChart() {
    const dom = document.getElementById('periodTrendChart');
    if (!dom) return;
    if (!panelVisible('summaryTabPanel')) return; // 「学情汇总」页签隐藏期间跳过，切换页签时再渲染
    if (!window.echarts) { setTimeout(initPeriodTrendChart, 150); return; }
    // 高 DPR 屏限制渲染像素密度（canvas 物理像素减半，提速明显且肉眼无差异）；
    // animation:false 免入场动画，setOption 后瞬时呈现
    if (!periodTrendChart) periodTrendChart = echarts.getInstanceByDom(dom) || echarts.init(dom, null, { devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2) });

    // 只画本班有成绩的场次：无成绩的场次整场剔除（x 轴不占位），不把「没出分」画成 0 分
    const scored = periodScoredTasks();
    if (!scored.length) {
        // 一场成绩都没有：清空旧图并给一句口径说明，不留上一班级 / 上一学科的残影
        periodTrendChart.clear();
        periodTrendChart.setOption({
            animation: false,
            graphic: [{
                type: 'text', left: 'center', top: 'middle',
                style: { text: '本周期暂无本班成绩', fill: '#94a3b8', fontSize: 13 }
            }]
        });
        return;
    }
    const labels = scored.map(t => `${t.name}\n${t.date.slice(5)}`);
    periodTrendChart.setOption({
        animation: false,
        tooltip: {
            trigger: 'axis',
            formatter: (params) => {
                // 索引必须回到 scored（过滤后的集合），不能回到 periodTasks——否则剔除任何一场后整条 tooltip 错位
                const t = scored[params[0].dataIndex];
                return `<b>${t.full}</b>（${t.type === 'exam' ? '考试' : '作业'} · ${t.date}）<br>` +
                    params.map(p => `${p.marker}${p.seriesName}：<b>${p.value}%</b>`).join('<br>');
            }
        },
        grid: { left: 48, right: 30, top: 40, bottom: 52 },
        xAxis: {
            type: 'category', data: labels, boundaryGap: false,
            axisLabel: { interval: 0, fontSize: 11, color: '#64748b', lineHeight: 16 },
            axisTick: { show: false }, axisLine: { lineStyle: { color: '#e2e8f0' } }
        },
        yAxis: {
            type: 'value', min: 55, max: 85, name: '得分率(%)',
            nameTextStyle: { color: '#94a3b8' }, splitLine: { lineStyle: { color: '#f1f5f9' } },
            axisLabel: { color: '#94a3b8' }
        },
        series: [
            {
                name: '本班得分率', type: 'line', smooth: true, z: 3,
                data: scored.map(t => ({
                    value: t.classRate,
                    symbol: t.type === 'exam' ? 'triangle' : 'circle',
                    symbolSize: t.type === 'exam' ? 12 : 9
                })),
                lineStyle: { width: 3, color: '#3b82f6' },
                itemStyle: { color: '#3b82f6', borderColor: '#fff', borderWidth: 1.5 },
                areaStyle: { color: 'rgba(59, 130, 246, 0.07)' },
                label: {
                    show: true, position: 'top', fontSize: 11, fontWeight: 700, color: '#2563eb',
                    formatter: (p) => p.value + '%'
                }
            },
            {
                name: '年级得分率', type: 'line', smooth: true,
                data: scored.map(t => t.gradeRate),
                symbol: 'circle', symbolSize: 6,
                lineStyle: { width: 2, type: 'dashed', color: '#94a3b8' },
                itemStyle: { color: '#94a3b8' }
            }
        ]
    }, true);
    periodTrendChart.resize();
}

// 周期结论规则表：when(s) 决定条目是否出现，cls(s) 定语义色，build(s) 生成文案；
// 所有数字来自 calcPeriodStats() 实时计算，新增结论类型只需追加规则项
const INSIGHT_RULES = [
    {
        id: 'trend', when: s => s.pRate !== null, cls: () => 'i-blue',
        build: s => `班级平均得分率 <b>${s.pRate}%</b>；周期内最近一次较最早一次 <b class="${s.prog >= 0 ? 'up' : 'down'}">${s.prog > 0 ? '+' : ''}${s.prog}%</b>，趋势判定为「<b>${s.trend}</b>」。`,
    },
    {
        // 仅 1 次任务时 σ / 稳定度不可算（见 calcPeriodStats）：这条结论整条不出，
        // 不写成「稳定度 —（标准差 —）…表现稳定」——那是把「无波动可算」误读成「波动小」
        id: 'stable', when: s => s.sd !== null,
        cls: () => 'i-blue',
        build: s => `稳定度 <b>${s.stable}</b>（标准差 ${s.sd}），最高 <b>${s.max}%</b> / 最低 <b>${s.min}%</b>，极差 ${s.range}%，${s.sd >= 5 ? '波动偏大，提升尚未稳定' : (s.sd >= 3 ? '波动中等，起伏偏大' : '表现稳定')}。`
    },
    {
        id: 'grade', when: s => s.pRate !== null,
        cls: s => s.winCnt >= s.total * 0.6 ? 'i-green' : (s.winCnt < s.total * 0.4 ? 'i-red' : 'i-amber'),
        build: s => {
            const loseList = periodScoredTasks().filter(t => t.classRate <= t.gradeRate)
                .map(t => `「${t.name}」（${t.classRate}% vs 年级 ${t.gradeRate}%）`);
            return `${s.total} 次任务中 <b>${s.winCnt} 次</b>高于年级均${loseList.length ? `，仅 ${loseList.join('、')} 落后` : ''}；其中考试 ${s.examWin}/${s.examCnt} 领先。`;
        }
    },
    {
        id: 'stub', when: s => s.stubSorted.length > 0, cls: () => 'i-red',
        build: s => `<b>${s.stubSorted.length}</b> 个末级知识点命中顽固薄弱（≥3 次失分率 ≥40%，含能力维度）：<b>${s.stubSorted.map(k => escapeHTML(k.name)).join('、')}</b>，属结构性问题，建议安排专项复习而非重复讲题。`
    },
    {
        id: 'advice', when: s => s.stubSorted.length > 0, cls: () => 'i-amber',
        build: s => {
            const worst = s.stubSorted[0];
            return `优先针对「<b>${escapeHTML(worst.name)}</b>」（累计失分率 ${worst.avg}%）安排专项课时，下阶段验证目标：失分率降至 40% 以下。`;
        }
    }
];

// 周期结论（规则表驱动生成，见 INSIGHT_RULES）
function renderPeriodInsights() {
    const s = calcPeriodStats();
    // 周期结论属周期概览：顽固薄弱按全维度末级口径，不随维度切换；
    // 无知识点学科置空——否则卡片显示「—」而结论仍在点名 N 个末级知识点，同一屏自相矛盾
    s.stubSorted = kpDataMissing() ? [] : periodLeafStubs();
    const items = INSIGHT_RULES.filter(r => r.when(s)).map(r => ({ cls: r.cls(s), html: r.build(s) }));

    El.periodInsightList.innerHTML = items.map(it =>
        `<div class="insight-item ${it.cls}"><div>${it.html}</div></div>`).join('');

    // 区间说明按当前时间档位实时生成（与筛选栏胶囊同源），不写死「近一月」：档位切到周时文案必须同步；
    // 无本班成绩的场次静默剔除，不在此报剔除数量（只显示实际纳入的场次数）
    El.periodStatHint.innerText =
        `统计区间：${timeScopeText()} · 纳入 ${s.total} 次任务（作业 ${s.assignCnt} · 考试 ${s.examCnt}）`;
}


// 学生名册（按截图学号降序，刘鸿锦(40313) 为默认选中）；置于顶层供状态引擎与周期概览 KPI 卡共用
const ST_STUDENTS = [
    { id: 40320, name: '孙壮峰', starred: true },
    { id: 40319, name: '史津谊', starred: true },
    { id: 40318, name: '梅瑞颖', starred: true },
    { id: 40317, name: '马馨然', starred: false },
    { id: 40316, name: '马天翼', starred: false },
    { id: 40315, name: '吕馨凝', starred: false },
    { id: 40314, name: '刘星宇', starred: false },
    { id: 40313, name: '刘鸿锦', starred: true },
    { id: 40312, name: '李梓轩', starred: false },
    { id: 40311, name: '李世贤', starred: false },
    { id: 40310, name: '李沐阳', starred: false },
    { id: 40309, name: '黄晨阳', starred: false },
    { id: 40308, name: '韩秉正', starred: false },
    { id: 40307, name: '韩冰月', starred: false },
    { id: 40306, name: '甘子玉', starred: false },
    { id: 40305, name: '杜新泽', starred: false },
    { id: 40304, name: '杜博轩', starred: false }
];

// 基于学号的稳定伪随机（同一学生刷新后演示数据不变）
function stSeed(seed) {
    const x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
}


// 周期指标卡：六项指标全部实时计算——分母 / 分子均来自题目挂接集合与作答数据，无硬编码结果
function renderPeriodKpis() {
    const el = El.periodKpiGrid;
    if (!el) return;
    const m = ensurePeriodModel();
    const s = calcPeriodStats();
    // 无知识点学科（PRD XK-13 的 E1）：达标率 / 顽固薄弱都是知识点派生指标，本学科没有知识点体系就没有可算的数，
    // 一律置「—」并断开下钻，不拿其它学科的数或不带来源的 0 顶上
    const noKp = kpDataMissing();
    const leafStubs = noKp ? [] : periodLeafStubs();

    // 达标分布（分母 = 题目挂接集合 mSet；达标线 =「掌握」档下限，未掌握线 = 最低档上界，随档位配置联动）
    // 三类一律正算，禁用「总数 − 达标 − 薄弱」反算：反算会把无值节点静默算进「未掌握」
    const nodes = periodLeafNodes();
    const goodLine = reachLine();
    const lowLine = unmasteredThreshold();
    const goodCnt = nodes.filter(n => n.mastery >= goodLine).length;
    const weakCnt = nodes.filter(n => n.mastery >= lowLine && n.mastery < goodLine).length;
    const poorCnt = nodes.filter(n => n.mastery < lowLine).length;
    const reachRate = nodes.length ? Math.round(goodCnt / nodes.length * 1000) / 10 : 0;

    // 年级均直接取 calcPeriodStats 的同口径结果（仅计本班有成绩场次），不在此另算一遍，避免除 0 与口径分叉
    const gradeText = s.gRate === null ? '—' : `${s.gRate}%`;

    // 提交率由任务清单的实交人次求和得出（应交 = 班级人数 × 任务数）
    const submit = m.submit;

    const cards = [
        {
            label: '平均得分率', ic: 'fa-chart-line',
            value: s.pRate === null ? '—' : s.pRate, unit: s.pRate === null ? '' : '%', tone: '', na: s.pRate === null,
            tip: '周期内各次任务得分率的算术平均（按任务次数平均，非按分值加权；本班无成绩的场次不计入）',
            sub: `年级均 <b>${gradeText}</b> · 任务 ${s.total} 次`
        },
        {
            label: '稳定度', ic: 'fa-balance-scale', value: s.stable === null ? '—' : s.stable, unit: '', tone: '',
            tip: '100 − 周期内各次得分率的标准差；越高越稳。至少需选择两次作业或考试，仅 1 次时无法计算波动',
            sub: s.sd === null
                ? '仅纳入 <b>1</b> 次任务，无波动可算 · 至少选择两次作业或考试'
                : `标准差 <b>${s.sd}</b> · 最高 <b>${s.max}%</b> · 最低 <b>${s.min}%</b>`
        },
        // 无知识点时只给结论，不再在副行重说一遍原因（“知识点体系尚未接入”已在悬停 tip 里，副行再说一次就是噪音）
        {
            label: '知识点达标率', ic: 'fa-compass',
            value: noKp ? '—' : reachRate, unit: noKp ? '' : '%', tone: '', na: noKp,
            goto: noKp ? undefined : 'analysis',
            tip: noKp
                ? '本学科知识点体系尚未接入，没有可统计的末级知识点，达标率无可算数值'
                : `题目挂接集合（mSet，${nodes.length} 个末级节点）中掌握度 ≥${goodLine}% 的节点数 ÷ 挂接节点总数；按作业/考试整体统计，不随维度切换`,
            sub: noKp
                ? '暂无可统计的末级知识点'
                : `挂接末级节点 <b>${nodes.length}</b> 个 · 达标 <b>${goodCnt}</b> · 薄弱 <b>${weakCnt}</b> · 未掌握 <b>${poorCnt}</b><span class="pk-goto-cta"><i class="fas fa-arrow-right"></i> 查看明细</span>`
        },
        {
            label: '顽固薄弱知识点', ic: 'fa-cubes',
            value: noKp ? '—' : leafStubs.length, unit: noKp ? '' : '个',
            tone: noKp ? '' : 'tone-bad', na: noKp,
            goto: noKp ? undefined : 'analysis-heat',
            tip: noKp
                ? '本学科知识点体系尚未接入，无法判定顽固薄弱项'
                : '题目挂接集合内，同一节点在 ≥3 次不同任务失分率 ≥40%（含能力维度）；按作业/考试整体统计，不随维度切换',
            sub: noKp
                ? '暂无可判定的薄弱项'
                : `失分率 ≥40% 且命中 ≥3 次任务<span class="pk-goto-cta"><i class="fas fa-arrow-right"></i> 查看顽固项</span>`
        },
        {
            label: '提交率', ic: 'fa-inbox', value: submit.rate, unit: '%', tone: '',
            tip: '周期内任务实交人次 ÷ 应交人次（应交 = 班级人数 × 任务数；无迟交单列口径）',
            sub: `应交 <b>${submit.should}</b> 人次 · 已交 <b>${submit.done}</b> · 未交 <b>${submit.missing}</b>`
        }
    ];

    el.innerHTML = cards.map((c, i) => `
        <div class="period-kpi ${c.tone}${c.watch ? ' pk-watch-card' : ''}${c.goto ? ' pk-goto-card' : ''}"${c.goto ? ` data-goto="${c.goto}"` : ''}>
            <div class="pk-label"><span>${c.label}</span><span class="kpi-tip ${i === cards.length - 1 ? 'tip-end' : ''}" tabindex="0" data-tip="${c.tip}">?</span></div>
            <div class="pk-value${c.na ? ' pk-na' : ''}">${c.value}${c.unit ? `<span class="pk-unit">${c.unit}</span>` : ''}${c.delta ? `<span class="pk-delta ${c.deltaCls}"${c.deltaTip ? ` tabindex="0" data-tip="${c.deltaTip}"` : ''}>${c.delta}</span>` : ''}</div>
            <div class="pk-sub">${c.sub}</div>
            ${c.watch ? watchStudentsPopHtml() : ''}
        </div>`).join('');


    // 达标率 / 顽固薄弱卡：下钻知识点分析页签（明细模块 / 热力演进视图，与摘要卡5 同口径）
    const gotoHandlers = {
        analysis: () => {
            switchMainTab('analysis');
            document.getElementById('analysisSection').scrollIntoView({ behavior: 'smooth' });
        },
        'analysis-heat': () => {
            switchMainTab('analysis');
            setHeatFocus({ stubborn: true });   // 定位当前维度顽固行（PRD：切换热力演进并定位模块），行级滚动由 renderHeatView 完成
            switchView('heat');
        }
    };
    el.querySelectorAll('.pk-goto-card').forEach(card => {
        const fn = gotoHandlers[card.dataset.goto];
        if (fn) card.addEventListener('click', fn);
    });
}

// 任务清单「首要薄弱点」：该场已考查的末级知识点中得分率最低者（= 失分率最高）；
// 并列最低的全部返回（保持题库顺序），该场无挂接返回空数组——不猜值
function periodTaskWeakAtoms(ti) {
    const atoms = ensurePeriodModel().atoms.filter(a => a.values[ti] != null);
    if (!atoms.length) return [];
    const worst = Math.max(...atoms.map(a => a.values[ti]));
    return atoms.filter(a => a.values[ti] === worst).map(a => a.name);
}

// 单元格单行容量约 11 个全角字符（列宽约 190px − 内边距 32px，14px 字号），超出截断、留给悬停气泡
const WK_KP_CELL_CHARS = 11;
function wkKpCellText(names) {
    const full = names.join('、');
    return full.length > WK_KP_CELL_CHARS ? full.slice(0, WK_KP_CELL_CHARS - 1) + '…' : full;
}
function wkKpTipText(names) {
    return `本次得分率最低的末级知识点${names.length > 1 ? `（并列 ${names.length} 项）` : ''}：${names.join('、')}`;
}

// 期间任务清单（迁移自校级学情报告平台 · 班级周期分析报告第 3 节，列字段全量对齐）
function renderPeriodTaskTable() {
    const el = El.periodTaskTableWrap;
    if (!el) return;
    const s = calcPeriodStats();
    // 年级均与本页期间得分率同口径：只看本班有成绩的场次（直接取 calcPeriodStats 的 s.gRate，不另算一份）
    const gradeAvg = s.gRate;
    const diff = s.pRate === null ? null : Math.round((s.pRate - gradeAvg) * 10) / 10;
    const scoreSum = periodTasks.reduce((a, t) => a + (t.score || 0), 0);
    const submitSum = periodTasks.reduce((a, t) => a + (t.submitted || 0), 0);
    const shouldSum = CLASS_SIZE * s.total;   // 每次任务全员应交（应交人次 = 班级人数 × 任务数，与提交率卡同口径）
    // 合计行薄弱项与周期概览同口径：全维度末级节点；无知识点学科置「—」，不得展示其它学科的节点名
    const noKp = kpDataMissing();
    const leafStubs = noKp ? [] : periodLeafStubs();
    const worstKp = leafStubs.length ? leafStubs[0].name : '—';

    let html = '<div class="table-scroll-wrap"><table class="analysis-table period-task-table"><thead><tr>' +
        '<th>日期</th><th>任务名称</th><th>类型</th>' +
        '<th>满分</th><th>已交</th>' +
        `<th class="sortable" onclick="sortPeriodTask('classRate')">班级得分率 (%)${sortArrow('classRate')}</th>` +
        `<th class="sortable" onclick="sortPeriodTask('gradeRate')">年级得分率 (%)${sortArrow('gradeRate')}</th>` +
        '<th>差值</th>' +
        '<th>首要薄弱点</th><th>操作</th></tr></thead><tbody>';
    // 排序：复制后排序（不改原数组），合计行固定在末尾
    let rows = periodTasks.slice();
    if (periodTaskSort.key) {
        const k = periodTaskSort.key, dir = periodTaskSort.dir;
        rows.sort((a, b) => (Number(a[k]) - Number(b[k])) * dir);
    }
    rows.forEach(t => {
        // 本班无成绩的场次：任务本身仍在清单里（该交的卷子照样要交），但得分率 / 差值 / 首要薄弱点无本班数据可算 → 一律置「—」
        const hasScore = taskHasClassScore(t);
        const d = hasScore ? Math.round((t.classRate - t.gradeRate) * 10) / 10 : null;
        const weakNames = (noKp || !hasScore) ? [] : periodTaskWeakAtoms(periodTasks.indexOf(t));
        html += '<tr>' +
            `<td>${t.date}</td>` +
            `<td class="task-name" title="${escapeHTML(t.full)}">${escapeHTML(t.name)}</td>` +
            `<td><span class="badge ${t.type === 'exam' ? 'badge-danger' : 'badge-primary'}">${t.type === 'exam' ? '考试' : '作业'}</span></td>` +
            `<td>${t.score ?? '—'}</td>` +
            `<td>${t.submitted ?? '—'}/${CLASS_SIZE}</td>` +
            `<td class="rate-cell">${hasScore ? t.classRate : '—'}</td>` +
            `<td class="rate-cell muted">${t.gradeRate ?? '—'}</td>` +
            (hasScore
                ? `<td class="rate-cell ${d >= 0 ? 'td-up' : 'td-down'}">${d > 0 ? '+' : ''}${d}%</td>`
                : '<td class="rate-cell muted">—</td>') +
            (weakNames.length
                ? `<td class="left-cell weak-kp" data-wk-tip="${escapeHTML(wkKpTipText(weakNames))}">${escapeHTML(wkKpCellText(weakNames))}</td>`
                : '<td class="left-cell weak-kp">—</td>') +
            '<td><span class="task-link" onclick="showProtoToast(\'打开作业详情\')">查看明细</span></td>' +
            '</tr>';
    });
    html += '<tr class="sum-row">' +
        '<td>合计</td>' +
        `<td>${s.total} 次任务</td>` +
        '<td>—</td>' +
        `<td>${scoreSum}</td>` +
        `<td>${submitSum}/${shouldSum || '—'}</td>` +
        `<td class="rate-cell">${s.pRate === null ? '—' : s.pRate}</td>` +
        `<td class="rate-cell muted">${gradeAvg === null ? '—' : gradeAvg}</td>` +
        (diff === null
            ? '<td class="rate-cell muted">—</td>'
            : `<td class="rate-cell ${diff >= 0 ? 'td-up' : 'td-down'}">${diff > 0 ? '+' : ''}${diff}%</td>`) +
        (leafStubs.length
            ? `<td class="left-cell weak-kp" data-wk-tip="周期内累计失分率最高的顽固薄弱项（考核项口径）：${escapeHTML(worstKp)}">${escapeHTML(worstKp)}</td>`
            : '<td class="left-cell weak-kp">—</td>') +
        '<td>—</td>' +
        '</tr>';
    html += '</tbody></table></div>';

    el.innerHTML = html;
}

// 任务清单「查看明细」：原型阶段不跳转，仅 Toast 提示（首次调用时动态创建 toast 元素）
let protoToastTimer = null;
function showProtoToast(msg) {
    let t = document.getElementById('protoToast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'protoToast';
        t.className = 'proto-toast';
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(protoToastTimer);
    protoToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* 首要薄弱点气泡：单元格文本按列宽截断，悬停显示全部并列项。
   表格容器 overflow 会裁剪 CSS ::after 气泡，故用 body 级 fixed 浮层 */
let wkKpTipEl = null;
function wkKpTipNode() {
    if (!wkKpTipEl) {
        wkKpTipEl = document.createElement('div');
        wkKpTipEl.className = 'wk-kp-tip';
        document.body.appendChild(wkKpTipEl);
    }
    return wkKpTipEl;
}
function moveWkKpTip(x, y) {
    const tip = wkKpTipNode();
    const box = tip.getBoundingClientRect();
    const pad = 14;
    let left = x + pad, top = y + pad;
    if (left + box.width > window.innerWidth - 8) left = x - box.width - pad;
    if (top + box.height > window.innerHeight - 8) top = y - box.height - pad;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.max(8, top) + 'px';
}
function hideWkKpTip() {
    if (wkKpTipEl) wkKpTipEl.classList.remove('show');
}
// 事件委托挂一次：单元格随排序 / 重渲染重建，无需逐次绑定
function wkKpTipTargetOf(e) {
    return e.target && e.target.closest ? e.target.closest('.period-task-table .weak-kp[data-wk-tip]') : null;
}
document.addEventListener('mousemove', e => {
    const cell = wkKpTipTargetOf(e);
    if (!cell) { hideWkKpTip(); return; }
    const tip = wkKpTipNode();
    if (tip.innerText !== cell.dataset.wkTip) tip.innerText = cell.dataset.wkTip;
    tip.classList.add('show');
    moveWkKpTip(e.clientX, e.clientY);
});
window.addEventListener('scroll', hideWkKpTip, true);   // 页面 / 表格滚动时气泡不留在旧位置

// 任务清单得分率列排序状态：升序 → 降序 → 恢复默认（三态切换）
let periodTaskSort = { key: null, dir: 1 };
function sortPeriodTask(key) {
    if (periodTaskSort.key === key) {
        if (periodTaskSort.dir === 1) periodTaskSort.dir = -1;
        else periodTaskSort = { key: null, dir: 1 };
    } else {
        periodTaskSort = { key: key, dir: 1 };
    }
    renderPeriodTaskTable();
}

// 排序表头箭头：未激活显示淡色双向箭头，激活显示 ▲ / ▼
function sortArrow(key) {
    if (periodTaskSort.key !== key) return '<span class="sort-arrow">↕</span>';
    return periodTaskSort.dir === 1
        ? '<span class="sort-arrow asc">▲</span>'
        : '<span class="sort-arrow desc">▼</span>';
}

/* ---------------- 共性错题清单（摘要卡 3 下钻目标 · 与卡面数字同口径：得分率 ≤60%） ---------------- */

// 勾选状态：key = 题号 id；维度切换时按新清单过滤，避免 kp / ability 题号串选
let mistakeSel = new Set();

function commonMistakes() {
    return mistakeSource().filter(m => m.classRate >= 0 && m.classRate <= 60);
}

function renderCommonMistakes() {
    const body = document.getElementById('mistakeListBody');
    if (!body) return;
    const list = commonMistakes();
    mistakeSel = new Set([...mistakeSel].filter(id => list.some(m => m.id === id)));
    const th = document.getElementById('mistakeKpTh');
    if (th) th.innerText = `关联${dimensionLabel()}`;

    body.innerHTML = list.map(m => {
        const color = kpTagColors[m.kp] || '#3b82f6';
        return `<tr>
            <td class="ck-cell"><input type="checkbox" class="mistake-ck" data-id="${m.id}" ${mistakeSel.has(m.id) ? 'checked' : ''}></td>
            <td class="m-title-cell" title="${escapeHTML(m.content)}"><span class="m-qid">${m.id}</span>${escapeHTML(m.content)}</td>
            <td class="muted">${escapeHTML(m.source)}</td>
            <td class="rate-cell td-down">${m.classRate}</td>
            <td class="rate-cell muted">${m.gradeRate}</td>
            <td><span class="m-kp-chip" style="color:${color};background:${color}1a;border-color:${color}55">${escapeHTML(m.kp)}</span></td>
            <td><span class="task-link" data-act="origin" data-id="${m.id}">查看原卷</span></td>
        </tr>`;
    }).join('') || '<tr><td colspan="7" class="m-empty">本周期无共性错题（班级得分率 ≤60%）</td></tr>';

    const ckAll = document.getElementById('mistakeCheckAll');
    if (ckAll) {
        ckAll.checked = list.length > 0 && mistakeSel.size === list.length;
        ckAll.indeterminate = mistakeSel.size > 0 && mistakeSel.size < list.length;
    }
    updateMistakeSelInfo();
}

function updateMistakeSelInfo() {
    const info = document.getElementById('mistakeSelInfo');
    if (info) info.innerText = `已选 ${mistakeSel.size} 道`;
}

// 热力等级（失分率 → 色阶档位）
function heatLevelClass(v) {
    if (v === 0) return 'h0';
    if (v < 20) return 'h1';
    if (v < 40) return 'h2';
    if (v < 60) return 'h3';
    if (v < 75) return 'h4';
    return 'h5';
}

// 热力演进行判定（B1）：顽固 → 反复 → 偶发 → 恶化/回升/稳定；趋势 = 有效值前后两半均值差
function heatVerdictOf(r) {
    const heavyCnt = r.values.filter(v => v !== null && v >= 40).length;
    if (heavyCnt >= 3) return { key: 'stubborn', text: `顽固 · ${heavyCnt} 次`, cls: 'hv-stubborn', tip: `${heavyCnt} 次失分 ≥40%，结构性薄弱，重复讲题无效，建议专项课时` };
    const valid = r.values.filter(v => v !== null);
    let diff = 0;
    if (valid.length >= 2) {
        const half = Math.floor(valid.length / 2);
        const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
        diff = Math.round((mean(valid.slice(half)) - mean(valid.slice(0, half))) * 10) / 10;
    }
    if (heavyCnt === 2) return { key: 'repeat', text: '反复', cls: 'hv-repeat', tip: '2 次失分 ≥40%，顽固苗头，需盯紧后续任务' };
    if (heavyCnt === 1) return { key: 'occ', text: '偶发', cls: 'hv-occ', tip: '仅 1 次重度失分，倾向偶发（题难/粗心），暂不专项处理' };
    if (diff >= 5) return { key: 'worse', text: '恶化', cls: 'hv-worse', tip: `后半段失分均值较前半段 +${diff}%，失分加重，建议尽快介入` };
    if (diff <= -5) return { key: 'better', text: '回升', cls: 'hv-better', tip: `后半段失分均值较前半段 ${diff}%，失分收窄，前期干预在起效` };
    return { key: 'stable', text: '稳定', cls: 'hv-stable', tip: diff ? `前后两半均值差 ${diff > 0 ? '+' : ''}${diff}%，基本稳定` : '前后两半均值持平' };
}

// 行叙事 tooltip（B4）：把矩阵翻译成教师语言，整行悬停即读
function heatNarrativeOf(r, verdict) {
    const valid = r.values.filter(v => v !== null);
    const last = valid.length ? valid[valid.length - 1] : null;
    const base = `${r.name}：${periodTasks.length} 次任务中考查 ${valid.length} 次，累计失分率 ${r.avg}%`;
    if (verdict.key === 'stubborn') return `${base}；最近一次 ${last}%，属结构性薄弱，重复讲题无效，建议安排专项课时。`;
    if (verdict.key === 'repeat') return `${base}；最近一次 ${last}%，顽固苗头，需盯紧后续任务。`;
    if (verdict.key === 'occ') return `${base}；最近一次 ${last}%，倾向偶发，暂不专项处理。`;
    if (verdict.key === 'worse') return `${base}；最近一次 ${last}%，失分有加重趋势，建议尽快介入。`;
    if (verdict.key === 'better') return `${base}；最近一次 ${last}%，失分逐步收窄，前期干预在起效。`;
    return `${base}；最近一次 ${last}%，波动不大，保持现有节奏。`;
}

// 下钻定位焦点（B2）：{ names:Set } 点名高亮 或 { stubborn:true } 高亮全部顽固行；渲染后脉冲定位，随后自动清除
let heatFocus = null;
let heatFocusTimer = null;
function setHeatFocus(focus) {
    heatFocus = focus || null;
    if (heatFocusTimer) { clearTimeout(heatFocusTimer); heatFocusTimer = null; }
}

// 热力演进视图：考核项 × 任务失分率矩阵（行按累计降序，顽固标记）
function renderHeatView() {
    if (!El.heatView) return;
    const label = dimensionLabel();
    // 口径说明（XK-06.4）：热力演进 = 周期内实际考查的考核项 × 任务矩阵，不随「查看全部知识点」范围开关变化
    // （矩阵行仅含已考查项，未检测知识点无失分率数据，不在本图展示——如需查看全体系覆盖请用树状图/关联图谱）
    // 渲染层过滤：目录中关闭的一级节点对应考核项不展示（未命中索引的行默认保留）
    const shown = dirStateOf();
    const heatRows = heatData[currentDimension].filter(r => {
        // 行数据自带 module（由题库派生时写入），优先取之；缺失时回退图谱索引
        const mod = r.module != null
            ? r.module
            : (currentDimension === 'kp' ? (kgIndex.byName[r.name] && kgIndex.byName[r.name].module) : ablIndex.byName[r.name]);
        return mod == null || shown[mod] !== false;
    });
    const rows = heatRows.map(r => {
        const valid = r.values.filter(v => v !== null);
        const avg = valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : 0;
        const heavyCnt = r.values.filter(v => v !== null && v >= 40).length;
        return { name: r.name, values: r.values, avg, stubborn: heavyCnt >= 3, heavyCnt };
    }).sort((a, b) => b.avg - a.avg);

    // 下钻焦点命中：点名命中优先；点名未命中当前维度时回退高亮全部顽固行，仍无则回退置顶行
    let focusMode = null;
    if (heatFocus) {
        if (heatFocus.names && heatFocus.names.size) {
            if (rows.some(r => heatFocus.names.has(r.name))) focusMode = { names: heatFocus.names };
            else if (rows.some(r => r.stubborn)) focusMode = { stubborn: true };
            else focusMode = { top: true };
        } else if (heatFocus.stubborn) {
            focusMode = rows.some(r => r.stubborn) ? { stubborn: true } : { top: true };
        }
    }

    let html = '<div class="heat-axis-note"><i class="fas fa-info-circle"></i>单元格数值 = 班级<b>失分率%</b>，颜色越红丢分越重（得分率 = 100 − 失分率）</div>';
    html += '<div class="heat-table-wrap"><table class="heat-table"><thead><tr>' +
        `<th class="rowhd">${label}</th>` +
        periodTasks.map(t => `<th>${escapeHTML(t.name)}<span>${t.date.slice(5)} · ${t.type === 'exam' ? '考试' : '作业'}</span></th>`).join('') +
        '<th>累计</th><th>判定</th></tr></thead><tbody>';

    rows.forEach((r, idx) => {
        const verdict = heatVerdictOf(r);
        const focused = focusMode ? (focusMode.names ? focusMode.names.has(r.name) : focusMode.stubborn ? r.stubborn : idx === 0) : false;
        html += `<tr data-heat-name="${escapeHTML(r.name)}"${focused ? ' class="heat-focus-row"' : ''} title="${escapeHTML(heatNarrativeOf(r, verdict))}"><th class="rowhd">${escapeHTML(r.name)}${r.stubborn ? '<span class="stub-mark">顽固</span>' : ''}</th>`;
        r.values.forEach((v, i) => {
            if (v === null) {
                html += `<td class="h-none" title="${escapeHTML(periodTasks[i].full)}：该场未考查">·</td>`;
            } else {
                html += `<td class="${heatLevelClass(v)}" title="${escapeHTML(periodTasks[i].full)} · ${escapeHTML(r.name)}：失分率 ${v}%">${v}</td>`;
            }
        });
        html += `<td class="${heatLevelClass(r.avg)} heat-avg" title="周期累计失分率 ${r.avg}%">${r.avg}</td>`;
        html += `<td><span class="heat-verdict ${verdict.cls}" title="${escapeHTML(verdict.tip)}">${verdict.text}</span></td></tr>`;
    });
    html += '</tbody></table></div>';

    html += '<div class="heat-legend"><span>失分率（固定五档）：</span>' +
        '<span><i class="sw h0"></i>0% 无失分</span>' +
        '<span><i class="sw h1"></i>&lt;20% 轻度</span>' +
        '<span><i class="sw h2"></i>20~40% 中度</span>' +
        '<span><i class="sw h3"></i>40~60% 较重</span>' +
        '<span><i class="sw h4"></i>60~75% 严重</span>' +
        '<span><i class="sw h5"></i>≥75% 极重</span>' +
        '<span class="legend-note">顽固 = ≥3 次失分率 ≥40% · 「·」= 该场未考查（与无失分区分）</span></div>';

    // 热力结论（动态）
    const stub = rows.filter(r => r.stubborn);
    let conclusion;
    if (!rows.length) {
        // 空态：目录一级模块全部关闭，矩阵无可展示行；不能落入「暂无顽固项、失分偶发」分支（0 行时说偶发不成立）
        conclusion = `当前目录下没有可展示的${label}，请恢复左侧已关闭的模块后再查看。`;
    } else if (stub.length) {
        const worst = rows[0];
        conclusion = `共 ${rows.length} 个${label}，其中 <b>${stub.length}</b> 个命中顽固薄弱：` +
            `<b>${stub.map(k => escapeHTML(k.name)).join('、')}</b>。` +
            `「${escapeHTML(worst.name)}」累计失分率 ${worst.avg}%，为当前最突出短板，建议安排专项课时集中突破。`;
    } else {
        conclusion = `共 ${rows.length} 个${label}，暂无顽固薄弱项（≥3 次失分率 ≥40%），整体失分以偶发性为主，保持当前教学节奏即可。`;
    }
    html += `<div class="heat-conclusion"><i class="fas fa-lightbulb" style="margin-right:6px;color:var(--primary)"></i>${conclusion}</div>`;

    El.heatView.innerHTML = html;

    // 下钻定位（B2）：滚动到首个高亮行（视图切换后已可见），脉冲结束后清除焦点
    if (focusMode) {
        requestAnimationFrame(() => {
            const first = El.heatView.querySelector('.heat-focus-row');
            if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        heatFocusTimer = setTimeout(() => {
            heatFocus = null;
            El.heatView.querySelectorAll('.heat-focus-row').forEach(tr => tr.classList.remove('heat-focus-row'));
        }, 3400);
    }
}

// 错因数据可用性（PRD XK-13 的 E2）：错因只来自智批标注——非智批（人工登分 / 扫描录入）
// 或已完成智批但未标注错因，都拿不到错因构成，统一走占位卡，不画空坐标轴也不出条目级空态
function causeDataState() {
    if (emptyDemoOverride() === 'cause') return 'none';
    if (!causeMatrix.length || !periodTasks.length) return 'none';
    if (!periodTasks.some(t => t.smart !== false)) return 'none';
    return causeMatrix.some(row => row.some(v => v > 0)) ? 'ok' : 'none';
}

// 错因模块空态切换：图表布局与占位卡互斥；返回 false 表示本次不渲染图表
function toggleCauseEmpty() {
    const hasData = causeDataState() === 'ok';
    const layout = document.getElementById('causeLayout');
    const emptyEl = document.getElementById('causeEmptyState');
    if (layout) layout.hidden = !hasData;
    if (emptyEl) emptyEl.hidden = hasData;
    if (!hasData) {
        if (El.causeFindingList) El.causeFindingList.innerHTML = '';  // 不叠加条目级空态
        if (causeStackChart) { causeStackChart.dispose(); causeStackChart = null; }
    }
    return hasData;
}

// 错因结构堆叠图（每行一次任务，段宽 = 错因占比）
function initCauseChart() {
    const dom = document.getElementById('causeStackChart');
    if (!dom) return;
    if (analysisEmptyActive) return;              // 无知识点（E1）：分析页签只显示空态卡，不画图
    const hasData = toggleCauseEmpty();
    if (!panelVisible('analysisTabPanel')) return; // 「知识点分析」页签隐藏期间跳过，切换页签时再渲染
    if (!hasData) return;                          // E2 无错因：只留占位卡
    if (!window.echarts) { setTimeout(initCauseChart, 500); return; }
    if (!causeStackChart) causeStackChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

    causeStackChart.setOption({
        // item 触发（与高亮口径一致）：hover 某错因段时 emphasis 高亮该错因全部任务段，
        // tooltip 同步显示「该错因在各次任务的占比 + 周期均值 + 首尾变化」，而非该任务的错因构成
        tooltip: {
            trigger: 'item',
            formatter: (p) => {
                const ci = p.seriesIndex, def = CAUSE_DEFS[ci];
                const rowIdx = causeMatrix.length - 1 - p.dataIndex; // series data 已 reverse（最新在上）
                const first = causeMatrix[0][ci], last = causeMatrix[causeMatrix.length - 1][ci];
                const delta = Math.round((last - first) * 10) / 10;
                const avg = Math.round(causeMatrix.reduce((s, r) => s + r[ci], 0) / causeMatrix.length * 10) / 10;
                const rows = causeMatrix.map((row, ri) => ({ t: periodTasks[ri], v: row[ci], cur: ri === rowIdx })).reverse();
                return `<div class="cause-tip">
                    <div class="cause-tip-hd"><i class="legend-dot" style="background:${causeColorOf(def, ci)}"></i><b>${escapeHTML(def.name)}</b>
                        <span class="cause-tip-avg">周期均值 ${avg}%</span>
                        <span class="cause-delta ${delta > 0 ? 'up' : 'down'}">${delta > 0 ? '+' : ''}${delta}%</span></div>
                    ${rows.map(r => `<div class="cause-tip-row${r.cur ? ' cur' : ''}"><span>${escapeHTML(r.t.name)}</span><b>${r.v}%</b></div>`).join('')}
                </div>`;
            }
        },
        grid: { left: 96, right: 40, top: 12, bottom: 34 },
        xAxis: {
            type: 'value', max: 100,
            axisLabel: { formatter: '{value}%', color: '#94a3b8' },
            splitLine: { lineStyle: { color: '#f1f5f9' } }
        },
        yAxis: {
            type: 'category',
            data: periodTasks.map(t => t.name).reverse(),
            axisLabel: { fontSize: 12, color: '#475569' },
            axisTick: { show: false }, axisLine: { lineStyle: { color: '#e2e8f0' } }
        },
        series: CAUSE_DEFS.map((c, ci) => ({
            name: c.name, type: 'bar', stack: 'total', barWidth: 18,
            itemStyle: { color: causeColorOf(c, ci), borderRadius: ci === CAUSE_DEFS.length - 1 ? [0, 3, 3, 0] : 0 },
            emphasis: { focus: 'series' },
            data: causeMatrix.map(row => row[ci]).reverse()
        }))
    }, true);
    causeStackChart.resize();

    // 自定义图例（与关键发现共用配色）
    const legendEl = document.getElementById('causeLegend');
    if (legendEl) {
        legendEl.innerHTML = CAUSE_DEFS.map((c, ci) =>
            `<span class="legend-item"><i class="legend-dot" style="background:${causeColorOf(c, ci)}"></i>${c.name}</span>`).join('');
    }
}

// 错因关键发现：首尾场占比对比，|Δ|≥3% 列为关键迁移
function renderCauseFindings() {
    if (causeDataState() !== 'ok') {
        if (El.causeFindingList) El.causeFindingList.innerHTML = '';  // 无错因时不叠加条目级空态
        return;
    }
    const first = causeMatrix[0], last = causeMatrix[causeMatrix.length - 1];
    const diffs = CAUSE_DEFS.map((c, i) => ({
        def: c, from: first[i], to: last[i],
        delta: Math.round((last[i] - first[i]) * 10) / 10,
        series: causeMatrix.map(r => r[i])
    }));
    const significant = diffs.filter(d => Math.abs(d.delta) >= 3).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
    const stable = diffs.filter(d => Math.abs(d.delta) < 3);

    let html = significant.map(d => {
        const up = d.delta > 0;
        return `<div class="insight-item ${up ? 'i-red' : 'i-green'}">
            <div><b>${d.def.name}</b>：${d.from}% → <b>${d.to}%</b>
            <span class="cause-delta ${up ? 'up' : 'down'}">${up ? '+' : ''}${d.delta}%</span><br>
            <span class="insight-advice">${causeAdviceOf(d)}</span></div>
        </div>`;
    }).join('');

    if (stable.length) {
        // 高位稳定：未迁移 ≠ 无问题，末次占比仍 ≥30% 的稳定错因须提示纳入常态讲评
        const high = stable.filter(d => d.to >= CAUSE_ADVICE_HIGH_SHARE);
        const highTxt = high.length
            ? `其中 <b>${high.map(d => escapeHTML(d.def.name)).join('、')}</b> 末次占比仍 ≥${CAUSE_ADVICE_HIGH_SHARE}%，属高位稳定：建议纳入常态讲评，不因「未迁移」而忽略。`
            : '';
        html += `<div class="insight-item i-blue">
            <div><b>基本稳定</b>：${stable.map(d => escapeHTML(d.def.name)).join('、')} 的占比变化均在 ±3% 以内，错因结构未发生明显迁移。${highTxt}</div></div>`;
    }
    El.causeFindingList.innerHTML = html;
}

/* ---------------- 知识图谱诊断（迁移自校级学情报告平台） ----------------
   5 个子模块：顽固薄弱 / 前序断层归因（F14 证据化）/ 易混淆 / 易错点 / 已达标
   ------------------------------------------------------------- */

// 前序/后序证据状态（F14）：period 周期内考查 / history 周期外历史 / none 暂无证据 / unlearned 未学
// 无证据与未学节点不展示掌握率（未知 ≠ 0%）
function evidenceStateOf(name) {
    const ex = KG_EVIDENCE_EXCEPTIONS[name];
    if (ex) {
        if (ex.state === 'history') return { state: 'history', rate: ex.rate, source: ex.source };
        return { state: ex.state, rate: null };
    }
    const info = kgIndex.byName[name];
    if (!info) return { state: 'none', rate: null };
    return { state: 'period', rate: Math.round(masteryOf(info.node)), count: kgPeriodCountOf(info.node) };
}

// 知识点着色统一口径：按掌握情况取色（档位绿/黄/红），暂无证据 / 未学恒灰。
// 图谱节点、左侧目录、详情面板关系行、诊断卡片与抽屉一律走这里——颜色不再编码模块或关系类型
function kpHexOf(name) {
    const ev = evidenceStateOf(name);
    if (ev.state === 'none' || ev.state === 'unlearned') return '#94a3b8';
    const rate = ev.state === 'history' ? ev.rate : (kgIndex.byName[name] ? masteryOf(kgIndex.byName[name].node) : null);
    return (rate === null || rate === undefined) ? '#94a3b8' : statusOf(rate).hexColor;
}

// 知识点维度覆盖统计（卡1 口径：有检测证据 = period + history；不随「查看全部知识点」开关变化，统计红线）
function kpCoverageTotal() {
    let covered = 0;
    kgIndex.list.forEach(n => {
        const st = evidenceStateOf(n.name).state;
        if (st === 'period' || st === 'history') covered++;
    });
    return { covered, total: kgIndex.list.length };
}

// 一级模块覆盖统计（目录覆盖徽章「已考x/y」：子树任一节点有检测证据即计入分子）
function kpModuleCoverage(moduleName) {
    const info = kgIndex.byName[moduleName];
    const nodes = info ? flattenTree(info.node, true) : [];
    let covered = 0;
    nodes.forEach(n => {
        const st = evidenceStateOf(n.name).state;
        if (st === 'period' || st === 'history') covered++;
    });
    return { covered, total: nodes.length };
}

// 范围保留判定（showAllKp=false 时仅保留周期学情包含的知识点：
// 零覆盖一级模块（子树无任何 period/history 证据）整棵剔除，目录行同步隐藏；
// 有覆盖模块内 none（已学未考）隐藏、history 保留历史线索、unlearned 保留结构完备；
// 勾选后全量显示，未检测/未学灰色标识）
function kpScopeKeep(node) {
    if (showAllKp || currentDimension !== 'kp') return true;
    if (node.level === 0) return true;
    if (node.level === 1) return kpModuleCoverage(node.name).covered > 0;
    return evidenceStateOf(node.name).state !== 'none';
}

// 周期内考查场次数（原型派生：叶子按掌握档 2~4 场，父节点取子树叶子最大值；真实接入按场次×题目命中推导）
function kgPeriodCountOf(node) {
    if (!node.children || !node.children.length) {
        return masteryOf(node) >= 80 ? 4 : masteryOf(node) >= 60 ? 3 : 2;
    }
    return flattenTree(node, false)
        .filter(n => !n.children || !n.children.length)
        .reduce((mx, n) => {
            const ex = KG_EVIDENCE_EXCEPTIONS[n.name];
            if (ex && ex.state !== 'history') return mx;
            return Math.max(mx, masteryOf(n) >= 80 ? 4 : masteryOf(n) >= 60 ? 3 : 2);
        }, 0);
}

// 最弱有证据前置：无证据前置不参与根因比较（未知 ≠ 薄弱），仅触发前置诊断
function weakestPrereqEvidence(name) {
    const rel = kpRelations[name];
    const pres = (rel && rel.prerequisite) || [];
    if (!pres.length) return null;
    let worst = null, noEvidence = false;
    pres.forEach(p => {
        const ev = evidenceStateOf(p);
        if (ev.state === 'none') { noEvidence = true; return; }
        if (ev.state === 'unlearned') return;
        if (!worst || ev.rate < worst.rate) worst = { name: p, rate: ev.rate, state: ev.state, count: ev.count || 0 };
    });
    return { worst, noEvidence };
}

// 学生分组派生（原型模拟：名单池确定性旋转，四组互斥；真实数据按学生粒度作答证据生成）
function deriveStudentGroups(node) {
    const targetState = evidenceStateOf(node.name).state;
    if (targetState === 'none' || targetState === 'unlearned') return { diag: [], pre: [], solid: [], next: [] };
    const off = [...node.name].reduce((s, c) => s + c.charCodeAt(0), 0) % KG_STUDENT_POOL.length;
    const rotated = KG_STUDENT_POOL.slice(off).concat(KG_STUDENT_POOL.slice(0, off));
    const m = masteryOf(node);
    const wp = weakestPrereqEvidence(node.name);
    if (m >= 80) return { diag: [], pre: [], solid: [], next: rotated.slice(0, 8) };
    if (m < 60 && wp && wp.noEvidence) return { diag: rotated.slice(0, 4), pre: [], solid: rotated.slice(4, 9), next: rotated.slice(9, 12) };
    if (m < 60 && wp && wp.worst && wp.worst.state === 'period' && wp.worst.rate < 70) return { diag: [], pre: rotated.slice(0, 4), solid: rotated.slice(4, 9), next: rotated.slice(9, 12) };
    return { diag: [], pre: [], solid: rotated.slice(0, 6), next: rotated.slice(6, 10) };
}

// 分组理由统一由规则和数据生成；演示名单只是分组结果，不在数据层保存展示文案
function relGroupReason(name, key, students) {
    const cnt = students.length;
    if (!cnt) return '';
    const entry = kgEntryOf(name);
    const pres = Object.keys(entry.prerequisite || {});
    const nonePres = pres.filter(p => evidenceStateOf(p).state === 'none');
    const weakPres = pres.map(p => ({ name: p, ev: evidenceStateOf(p) }))
        .filter(x => x.ev.state === 'period' && x.ev.rate < 70)
        .sort((a, b) => a.ev.rate - b.ev.rate);
    const nextNames = Object.keys(entry.followUps || {});
    if (key === 'diag') {
        return `${cnt} 人｜当前点待巩固且直接前置暂无证据：${nonePres.join('、')}；先诊断，不把未知判为薄弱`;
    }
    if (key === 'pre' && weakPres.length) {
        const weak = weakPres[0];
        return `${cnt} 人｜最弱前置「${weak.name}」周期内 ${weak.ev.count} 场汇总 ${weak.ev.rate}% <70%；先补前置再回当前点`;
    }
    if (key === 'solid') {
        const preCondition = pres.length
            ? '个人直接前置均有周期证据且 ≥70%'
            : '当前点无直接前置关系，前置条件豁免';
        return `${cnt} 人｜${preCondition}；个人当前点 <80%；巩固「${name}」本身`;
    }
    if (key === 'next') {
        return `${cnt} 人｜个人当前点周期汇总 ≥80%；后续应用范围：${nextNames.join('、')}`;
    }
    return '';
}

// 统一分组访问：显式样例优先，其余派生；展示理由不在此写死
function groupsOf(name) {
    const explicit = KG_STUDENT_GROUPS[name];
    const node = kgIndex.byName[name] ? kgIndex.byName[name].node : null;
    if (!explicit && !node) return null;
    const raw = explicit || deriveStudentGroups(node);
    return ['diag', 'pre', 'solid', 'next'].reduce((acc, key) => {
        const value = raw[key];
        const students = Array.isArray(value) ? value : ((value && value.students) || []);
        acc[key] = { students, reason: relGroupReason(name, key, students) };
        return acc;
    }, {});
}

// 前序断层归因：对掌握度 <60% 的知识点，沿 kpRelations.prerequisite 链回溯，定位根因层
// F14 证据化修正：暂无证据前置 = 证据断点，不当作根因；根因节点必有周期内或历史证据且 <70%
// 冷启动（关系建设期）：目标无前置关系条目 → noRel=true，「关系未建」与「前序已达标」严格区分，不得归因造假
function kgTraceRoot(name) {
    const noRel = !((kpRelations[name] && kpRelations[name].prerequisite) || []).length;
    const chain = [];
    const breaks = [];
    let cur = name;
    let guard = 0;
    while (cur && guard++ < 8) {
        const info = kgIndex.byName[cur];
        if (!info) break;
        chain.push(info.node);
        const pres = ((kpRelations[cur] && kpRelations[cur].prerequisite) || [])
            .map(p => kgIndex.byName[p]).filter(Boolean);
        if (!pres.length) break;
        // 无证据前置：记录断点（未知 ≠ 薄弱），不参与根因比较（pres 元素为 kgIndex 索引项，名称取 node.name）
        pres.forEach(p => {
            if (evidenceStateOf(p.node.name).state === 'none') breaks.push(p.node.name);
        });
        const known = pres.filter(p => ['period', 'history'].includes(evidenceStateOf(p.node.name).state));
        if (!known.length) break;
        // 取掌握度最低的有证据前序；已达标（≥70%）则回溯终止
        const worst = known.slice().sort((a, b) => masteryOf(a.node) - masteryOf(b.node))[0];
        if (masteryOf(worst.node) >= 70) break;
        cur = worst.node.name;
    }
    const weakUp = chain.slice(1).filter(n => masteryOf(n) < 70);
    const root = weakUp.length ? weakUp[weakUp.length - 1] : chain[chain.length - 1];
    return { chain, root, rootCause: weakUp.length > 0, breaks: [...new Set(breaks)], noRel };
}

// 前置关系标注覆盖度（%）：有作答证据且已建前置关系的知识点 / 有作答证据的知识点数
// 分母只算有证据节点（未考节点建不建关系对当前建议无影响）；能力维度关系不适用，返回 null
function kgRelationCoverage() {
    if (dimensionLabel() === '能力' || !kgIndex.list.length) return null;
    const withEv = kgIndex.list.filter(n => ['period', 'history'].includes(evidenceStateOf(n.name).state));
    if (!withEv.length) return null;
    const withRel = withEv.filter(n => (kpRelations[n.name] && kpRelations[n.name].prerequisite || []).length > 0);
    return Math.round(withRel.length / withEv.length * 100);
}

// 采集当前知识点维度下的前序断层项（掌握度 <60%，按掌握度升序，最多 5 项）
// F14：暂无证据与未学节点不进断层候选（静态掌握率不代表周期表现）
function kgCollectFaults() {
    if (!kgIndex.list.length) return [];
    return kgIndex.list
        .filter(n => n.level >= 2 && masteryOf(n) < 60)
        .filter(n => ['period', 'history'].includes(evidenceStateOf(n.name).state))
        .sort((a, b) => masteryOf(a) - masteryOf(b))
        .slice(0, 5)
        .map(n => ({ node: n, tr: kgTraceRoot(n.name) }));
}

/* ---------------- 顽固薄弱处置（XK-07 · 顽固 · 本期口径） ----------------
   本期不做病型五类判断：所有顽固薄弱项（≥3 次不同任务失分率 ≥40%）共用同一条建议，
   不再按概念 / 基础 / 方法 / 习惯 / 孤立分派动作，界面也不出现病型徽章。
   下方 KG_PATHOLOGY_DEFS / PARAMS / 索引 / kgClassifyPathology 整套算法本期无调用点，
   保留供二期恢复；恢复时只改 renderKgStubList、TEACH_ADVICE_RULES.stub 两处读取 STUB_ADVICE 的位置。 ---------------- */

// 顽固薄弱统一建议（单一来源：四处展示同源，改这里即全局生效）
const STUB_ADVICE = {
    tag: '同点巩固',
    short: '同点巩固 + 变式复测',
    long: '先复盘该考核项各次失分题、归类错因，再用同知识点变式题连续 2 次复测，失分率降到 40% 以下即退出顽固名单'
};

// 病型定义（本期未启用：病型五类不做）：cls 复用 .kg-tag 语义色，action 为处置动作，tip 解释「为什么这个病型要这么处置」
const KG_PATHOLOGY_DEFS = {
    concept: { label: '概念型', cls: 'kg-tag-purple', action: '成对辨析', tip: '学生不是不会，而是把两个概念用反了；成对对比讲解 + 学生互讲差异，刷题收益低' },
    basic: { label: '基础型', cls: 'kg-tag-orange', action: '前序补偿', tip: '本点并非难点，是前置地基不牢；先补最弱前置再回讲本点，直接讲后者学生会卡在前序步骤' },
    method: { label: '方法型', cls: 'kg-tag-blue', action: '方法专题', tip: '解法本身未建立，换题照样错；按方法组卷连排专题课，而非重复练同题' },
    habit: { label: '习惯型', cls: 'kg-tag-pink', action: '审题规范', tip: '同一易错点在多个知识点反复命中，属审题 / 书写习惯问题；统一规范训练，不逐点重复讲题' },
    isolated: { label: '孤立型', cls: 'kg-tag-slate', action: '补标注', tip: '关系标注不足以归因；先由题库补齐前置 / 易混 / 方法 / 易错点标注，补齐后自动升级为具体病型' }
};

// 病型判定参数（历史保留参数；本期顽固建议不区分病型）
const KG_PATHOLOGY_PARAMS = {
    basicDepth: 2,        // 基础型：近端前置回溯层数上限
    basicThreshold: 70,   // 基础型：前置薄弱线（<70% 视为薄弱）
    methodMinKps: 2,      // 方法型：方法关联知识点数下限
    methodWeakRatio: 0.5, // 方法型：顽固 + 断层占比下限
    methodMastery: 65,    // 方法型：方法掌握度下限（关联点得分率算术平均）
    habitMinKps: 3        // 习惯型：同一易错点覆盖知识点数下限（含本点，与规则 5 跨点口径同源）
};

// 病型前置索引（惰性构建）：方法 / 易错点 → 关联知识点反向映射，避免逐条诊断重复遍历
const kgPathologyIndex = { built: false, methodToKps: {}, pitToKps: {} };

function kgBuildPathologyIndex() {
    if (kgPathologyIndex.built) return;
    kgPathologyIndex.built = true;
    // 不按 kgIndex 过滤：学生追踪用的是个人树，反向映射须对全部关系条目可用
    Object.keys(kpRelations).forEach(name => {
        const rel = kpRelations[name] || {};
        (rel.methods || []).forEach(m => {
            if (!m) return;
            (kgPathologyIndex.methodToKps[m] = kgPathologyIndex.methodToKps[m] || []).push(name);
        });
        (rel.errorPoints || []).forEach(p => {
            if (!p) return;
            (kgPathologyIndex.pitToKps[p] = kgPathologyIndex.pitToKps[p] || []).push(name);
        });
    });
}

// 名称 → 掌握度：无索引 / 无证据（none / unlearned）返回 null（未知 ≠ 薄弱，也不等于达标）
function kgMasteryOfName(name) {
    const info = kgIndex.byName[name];
    if (!info) return null;
    const ev = evidenceStateOf(name);
    if (ev.state === 'none' || ev.state === 'unlearned') return null;
    return ev.state === 'history' ? ev.rate : Math.round(masteryOf(info.node));
}

// 病型结果归一：所有分支都走这里，保证 label / cls / action 不散落
function kgPathologyOf(type, reason, evidence) {
    const def = KG_PATHOLOGY_DEFS[type];
    return { type: type, label: def.label, cls: def.cls, action: def.action, tip: def.tip, reason: reason, evidence: evidence || null };
}

// 名称 → 本周期独立得分率：历史、暂无证据和未学均返回 null，不参与正式易混淆判断
function kgPeriodRateOfName(name) {
    const info = kgIndex.byName[name];
    if (!info || evidenceStateOf(name).state !== 'period') return null;
    return Math.round(masteryOf(info.node));
}

// 易混淆分级严格使用 A、B 两侧得分率；任一侧未知即不分级，不用关联知识点顶替。
function kgConfPairLevel(pair, rateOf) {
    const read = rateOf || kgPeriodRateOfName;
    const thr = unmasteredThreshold();
    const line = reachLine();
    const ma = read(pair.a);
    const mb = read(pair.b);
    if (ma === null || ma === undefined || mb === null || mb === undefined) return null;
    if ((ma < thr && mb >= line) || (mb < thr && ma >= line)) return '单弱';
    if (ma < line && mb < line && (ma < thr || mb < thr)) return '双弱';
    return null;
}

// 题库无已审核教研内容时只生成教学动作，不补写定义、公式、口诀或概念差异。
function kgConfAdviceOf(pair, rateOf) {
    if (pair.reviewStatus === 'approved' && pair.reviewedAdvice) {
        return { label: '教研辨析建议', text: pair.reviewedAdvice };
    }
    const read = rateOf || kgPeriodRateOfName;
    let text;
    if (pair.level === '双弱') {
        text = `分别回顾 ${pair.a} 与 ${pair.b} 的适用条件，各选 1 道本周期代表错题，按「判断对象—适用条件—结论」进行对比，再由学生互讲差异。`;
    } else if (pair.level === '单弱') {
        const weakSide = read(pair.a) < unmasteredThreshold() ? pair.a : pair.b;
        text = `以 ${weakSide} 为重点，选取同时涉及 ${pair.a} 与 ${pair.b} 的错题，按「判断对象—适用条件—结论」逐项对比，再完成 1 道变式复测。`;
    } else {
        text = '先基于本周期错题让教师与学生说明判断依据，再确定需要补概念、补方法还是纠正审题。';
    }
    return { label: '通用辨析建议', text };
}

// 同级双端点校验 → 按端点 ID 无序归一 → 双端周期得分率过滤 → 分级与排序。
function kgBuildConfusions() {
    if (!Array.isArray(confusionData)) return [];
    const pairMap = new Map();
    confusionData.forEach(raw => {
        if (!raw || !raw.pairId || !raw.level || !raw.source || !raw.aId || !raw.bId || !raw.a || !raw.b || raw.aId === raw.bId) return;
        const normalizedIds = [raw.aId, raw.bId].slice().sort();
        const pairKey = `${raw.level}::${normalizedIds.join('::')}`;
        if (!pairMap.has(pairKey)) pairMap.set(pairKey, { ...raw, pairKey });
    });
    const thr = unmasteredThreshold();
    const rank = pair => pair.level === '双弱' ? 0 : pair.level === '单弱' ? 1 : 2;
    return [...pairMap.values()].map(pair => ({
        ...pair,
        aRate: kgPeriodRateOfName(pair.a),
        bRate: kgPeriodRateOfName(pair.b)
    })).filter(pair => pair.aRate !== null && pair.bRate !== null && Math.min(pair.aRate, pair.bRate) < thr)
        .map(pair => ({
            ...pair,
            minRate: Math.min(pair.aRate, pair.bRate),
            level: kgConfPairLevel(pair, name => name === pair.a ? pair.aRate : pair.bRate)
        }))
        .sort((a, b) => rank(a) - rank(b) || a.minRate - b.minRate || a.pairId.localeCompare(b.pairId));
}

// 「顽固 ∪ 断层」坏点集合：方法型判定的输入（规则 6 的「顽固或断层占比」），一次构建供全部条目复用
function kgBuildBadSet() {
    const set = new Set();
    if (!kgIndex.list.length) return set;
    const thr = unmasteredThreshold();
    calcPeriodStats().stubSorted.forEach(k => set.add(k.name));
    kgIndex.list.forEach(n => {
        if (n.level >= 2 && masteryOf(n) < thr && ['period', 'history'].includes(evidenceStateOf(n.name).state)) set.add(n.name);
    });
    return set;
}

// 病型主判定：概念 → 基础 → 方法 → 习惯 → 孤立，命中即止
// opts.badSet 可选（批量诊断时共享一次构建结果）
function kgClassifyPathology(kpName, opts) {
    kgBuildPathologyIndex();
    // 口径注入：班级视图用默认（kgIndex / 班级掌握度）；学生追踪注入个人树，避免用班级数据判个人病型
    const o = opts || {};
    const read = o.rateOf || kgMasteryOfName;
    const exists = o.hasNode || (nm => !!kgIndex.byName[nm]);
    if (!exists(kpName)) return kgPathologyOf('isolated', '知识点不在当前知识树索引内');

    const rel = kpRelations[kpName] || {};
    const thr = unmasteredThreshold();
    const line = reachLine();

    // ① 概念型：题库易混淆关系 + 双端得分率；只确定辨析优先级，不判定实际混淆事件
    const confPairs = [];
    (rel.confusable || []).forEach(other => {
        if (!exists(other)) return;
        const ma = read(kpName);
        const mb = read(other);
        if (ma === null || ma === undefined || mb === null || mb === undefined) return;
        const lv = kgConfPairLevel({ a: kpName, b: other }, read);
        if (lv !== '双弱' && lv !== '单弱') return;
        confPairs.push({ a: kpName, b: other, level: lv, minRate: Math.min(ma, mb) });
    });
    if (confPairs.length) {
        const top = confPairs.slice().sort((a, b) => a.minRate - b.minRate)[0];
        return kgPathologyOf('concept', '题库易混淆对「' + top.a + ' vs ' + top.b + '」按双端得分率判定为' + top.level, { confPairs: confPairs });
    }

    // ② 基础型：近端前置 ≤2 层存在 <70% 节点（无证据前置不参与比较，但仍继续向下探查）
    const weakPres = [];
    const seen = new Set([kpName]);
    let frontier = (rel.prerequisite || []).filter(p => exists(p));
    for (let depth = 1; depth <= KG_PATHOLOGY_PARAMS.basicDepth && frontier.length; depth++) {
        const next = [];
        frontier.forEach(p => {
            if (seen.has(p)) return;
            seen.add(p);
            const rate = read(p);
            if (rate !== null && rate < KG_PATHOLOGY_PARAMS.basicThreshold) weakPres.push({ name: p, rate: rate, depth: depth });
            ((kpRelations[p] && kpRelations[p].prerequisite) || []).forEach(pp => {
                if (!seen.has(pp) && exists(pp)) next.push(pp);
            });
        });
        frontier = next;
    }
    if (weakPres.length) {
        const worst = weakPres.slice().sort((a, b) => a.rate - b.rate)[0];
        return kgPathologyOf('basic', '近端前置「' + worst.name + '」掌握 ' + worst.rate + '%（第 ' + worst.depth + ' 层，<' + KG_PATHOLOGY_PARAMS.basicThreshold + '%）', { pres: weakPres });
    }

    // ③ 方法型：关联方法中至少 1 个命中「方法薄弱」（病型·方法型口径，二期保留，本期无调用点）
    const methods = (rel.methods || []).filter(Boolean);
    if (methods.length) {
        const badSet = (opts && opts.badSet) || kgBuildBadSet();
        const weakMethods = methods.map(m => {
            const kps = (kgPathologyIndex.methodToKps[m] || []).filter(nm => exists(nm));
            const rates = kps.map(read).filter(r => r !== null);
            const avg = rates.length ? Math.round(rates.reduce((a, b) => a + b, 0) / rates.length) : null;
            const badCnt = kps.filter(nm => badSet.has(nm)).length;
            const ratio = kps.length ? badCnt / kps.length : 0;
            const weak = kps.length >= KG_PATHOLOGY_PARAMS.methodMinKps &&
                (ratio >= KG_PATHOLOGY_PARAMS.methodWeakRatio || (avg !== null && avg < KG_PATHOLOGY_PARAMS.methodMastery));
            return { method: m, kps: kps, avg: avg, badCnt: badCnt, ratio: ratio, weak: weak };
        }).filter(x => x.weak);
        if (weakMethods.length) {
            const top = weakMethods.slice().sort((a, b) => (a.avg === null ? 999 : a.avg) - (b.avg === null ? 999 : b.avg))[0];
            const avgTxt = top.avg === null ? '—' : top.avg + '%';
            return kgPathologyOf('method', '方法「' + top.method + '」命中方法薄弱（关联 ' + top.kps.length + ' 点，薄弱占比 ' + Math.round(top.ratio * 100) + '%，方法掌握 ' + avgTxt + '）', { methods: weakMethods });
        }
    }

    // ④ 习惯型：命中的易错点在 ≥3 个知识点同时命中（含本点，与规则 5 跨点口径同源）
    const pits = (rel.errorPoints || []).filter(Boolean);
    if (pits.length) {
        const crossPits = pits.map(p => {
            const kps = (kgPathologyIndex.pitToKps[p] || []).filter(nm => exists(nm));
            return { pit: p, kps: kps, total: kps.length };
        }).filter(x => x.total >= KG_PATHOLOGY_PARAMS.habitMinKps);
        if (crossPits.length) {
            const top = crossPits.slice().sort((a, b) => b.total - a.total)[0];
            return kgPathologyOf('habit', '易错点「' + top.pit + '」在 ' + top.total + ' 个知识点同时命中（跨点习惯性错误）', { pits: crossPits });
        }
    }

    // ⑤ 孤立型（兜底）：无任何关系标注，或现有关系不足以归因
    const REL_KEYS = ['prerequisite', 'confusable', 'examAbility', 'requireAbility', 'questionType', 'methods', 'errorPoints'];
    const hasAnyRel = REL_KEYS.some(k => (rel[k] || []).length > 0);
    return kgPathologyOf('isolated', hasAnyRel
        ? '现有关系不足以归因（无前置 / 易混 / 方法 / 易错点标注），待题库补齐'
        : '无任何关系标注，待题库补齐后自动升级为具体病型');
}

// 子模块 1：顽固薄弱知识点（数据源 = calcPeriodStats.stubSorted，与热力图 / 周期结论保持一致）
function renderKgStubList() {
    const box = document.getElementById('kgStubList');
    const cntEl = document.getElementById('kgStubCount');
    if (!box) return;
    const stub = calcPeriodStats().stubSorted.slice(0, 5);
    if (cntEl) cntEl.innerText = stub.length;
    if (!stub.length) {
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-check-circle"></i> 本周期暂无顽固薄弱项（≥3 次失分率 ≥40%）</div>';
        return;
    }
    box.innerHTML = stub.map((k, i) => {
        const info = kgIndex.byName[k.name];
        const chap = k.path || (info ? info.path : '—');
        const lvCls = i === 0 ? 'lv1' : i === 1 ? 'lv2' : i === 2 ? 'lv3' : 'lv';
        const recent = k.values ? k.values.filter(v => v !== null).slice(-1)[0] : null;
        return `<div class="kg-stub-item" data-stub="${escapeHTML(k.name)}" title="点击在热力演进视图中定位该考核项">
            <span class="kg-stub-no ${lvCls}">${i + 1}</span>
            <div class="kg-stub-body">
                <div class="kg-stub-title">
                    <b style="color:${kpHexOf(k.name)}">${escapeHTML(k.name)}</b>
                    <span class="kg-tag kg-tag-red">顽固 · ${k.heavyCnt} 次</span>
                    ${i === 0 ? '<span class="kg-tag kg-tag-outline">优先专项</span>' : ''}
                </div>
                <div class="kg-stub-track"><i style="width:${Math.min(100, k.avg)}%"></i></div>
                <div class="kg-stub-meta">
                    <span>累计失分率 <b>${k.avg}%</b></span>
                    <span>· 命中 ${k.heavyCnt}/${periodTasks.length} 任务</span>
                    ${recent !== null && recent !== undefined ? `<span>· 最近一次 ${recent}%</span>` : ''}
                    <span class="kg-stub-act" title="统一建议（本期不区分病型）：${escapeHTML(STUB_ADVICE.long)}">· 建议 <b>${STUB_ADVICE.tag}</b></span>
                    <span class="kg-stub-chap" title="${escapeHTML(chap)}">· ${escapeHTML(chap)}</span>
                </div>
            </div>
            <span class="kg-stub-pct">${k.avg}%</span>
        </div>`;
    }).join('');
    // 顽固条目 → 热力演进行定位（B2 联动）：点名未命中当前维度时由 renderHeatView 回退高亮全部顽固行
    box.querySelectorAll('.kg-stub-item').forEach(item => {
        item.onclick = () => {
            setHeatFocus({ names: new Set([item.dataset.stub]) });
            switchView('heat');
        };
    });
}

// 子模块 2：前序断层归因 TOP（根因在前序 → 先补前序再讲当前；F14：证据断点 + 目的徽章 + 点击入关联诊断）
function renderKgFaultList() {
    const box = document.getElementById('kgFaultList');
    const cntEl = document.getElementById('kgFaultCount');
    if (!box) return;
    const faults = kgCollectFaults();
    const rootCnt = faults.filter(x => x.tr.rootCause).length;
    if (cntEl) cntEl.innerText = `${rootCnt}/${faults.length}`;
    if (!faults.length) {
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-check-circle"></i> 本班无掌握度 <60% 且有作答证据的知识点，无需前序回溯</div>';
        return;
    }
    box.innerHTML = faults.map((x, i) => {
        const n = x.node, tr = x.tr, root = tr.root;
        const m = Math.round(masteryOf(n));
        const rootM = Math.round(masteryOf(root));
        // 链路展示：目标 ← 中间层 ← 根因（反转后从左到右为“根因→表现”）；断点节点以虚样式附于链尾；关系未建时无链可回溯
        const chainHtml = tr.noRel
            ? '<span class="kg-fault-node brk">前置关系未建 · 无法回溯</span>'
            : tr.chain.slice().reverse().map((cn, ci) => {
                const cm = Math.round(masteryOf(cn));
                const isRoot = tr.rootCause && cn.name === root.name;
                const cls = isRoot ? 'root' : (cm < 70 ? 'weak' : 'ok');
                return (ci ? '<span class="kg-fault-arrow"><i class="fas fa-arrow-right-long"></i></span>' : '') +
                    `<span class="kg-fault-node ${cls}" title="掌握度 ${cm}%">${escapeHTML(cn.name)}<em>${cm}%</em></span>`;
            }).join('');
        const breakHtml = tr.breaks.length
            ? '<span class="kg-fault-arrow"><i class="fas fa-arrow-right-long"></i></span>' +
              tr.breaks.map(b => `<span class="kg-fault-node brk" title="暂无作答证据，先诊断再归因">${escapeHTML(b)}<em>暂无证据</em></span>`).join('')
            : '';
        // 加练目的徽章：关系未建 → 待标注；根因在前序 → 前置补练；链上有断点 → 前置诊断；否则 → 同点巩固
        const purposeTag = tr.noRel
            ? '<span class="kg-tag kg-tag-slate">待标注</span>'
            : (tr.rootCause
                ? '<span class="kg-tag kg-tag-purple">前置补练</span>'
                : (tr.breaks.length ? '<span class="kg-tag kg-tag-orange">前置诊断</span>' : '<span class="kg-tag kg-tag-blue">同点巩固</span>'));
        // 结果四态：前置关系未建（冷启动，不归因造假）/ 根因在前序 / 根因未知（证据断点）/ 前序已达标
        const tagHtml = tr.noRel
            ? '<span class="kg-tag kg-tag-slate">前置关系未建 · 无法归因</span>'
            : (tr.rootCause
                ? `<span class="kg-tag kg-tag-purple">根因在前序：${escapeHTML(root.name)}</span>`
                : (tr.breaks.length
                    ? '<span class="kg-tag kg-tag-orange">根因未知 · 前置暂无证据</span>'
                    : '<span class="kg-tag kg-tag-cyan">前序已达标 · 本点自身问题</span>'));
        const action = tr.noRel
            ? `处置：<b>可直接针对 ${escapeHTML(n.name)} 做专项巩固</b>；前置归因待题库补充标注后自动升级。`
            : (tr.rootCause
                ? `处置：<b>先补 ${escapeHTML(root.name)}（${rootM}%）</b>，再讲 ${escapeHTML(n.name)}。直接讲后者，学生会卡在前序步骤上。`
                : (tr.breaks.length
                    ? `处置：前置「${escapeHTML(tr.breaks.join('、'))}」<b>暂无作答证据</b>，先诊断再归因，不得直接判定为基础不牢。`
                    : `处置：<b>可直接针对 ${escapeHTML(n.name)} 做专项</b>，前置节点均已达标。`));
        return `<div class="kg-fault-item" data-kp="${escapeHTML(n.name)}" role="button" tabindex="0" title="点击查看关联诊断">
            <div class="kg-fault-hd">
                <span class="kg-fault-rank">${i + 1}</span>
                <b>${escapeHTML(n.name)}</b>
                <span class="kg-tag kg-tag-red">${m}%</span>
                ${tagHtml}
                ${purposeTag}
            </div>
            <div class="kg-fault-chain">${chainHtml}${breakHtml}</div>
            <div class="kg-fault-meta">${action}</div>
            <div class="kg-fault-cta">点击查看关联诊断 <i class="fas fa-chevron-right"></i></div>
        </div>`;
    }).join('');
    box.querySelectorAll('.kg-fault-item').forEach(item => {
        item.onclick = () => openRelDiagDrawer(item.dataset.kp);
    });
}

// 子模块 3：易混淆知识点（题库双端关系 + 双方周期得分率，取优先级 TOP 3）
function renderKgConfList() {
    const box = document.getElementById('kgConfList');
    const cntEl = document.getElementById('kgConfCount');
    if (!box) return;
    const all = kgBuildConfusions();
    if (cntEl) cntEl.innerText = all.length;
    if (!Array.isArray(confusionData) || !confusionData.length) {
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-circle-info"></i> 题库尚未提供易混淆关系，暂无法生成此类诊断</div>';
        return;
    }
    if (!all.length) {
        box.innerHTML = '<div class="kg-diag-empty">本周期暂无符合双端得分率条件的易混淆对</div>';
        return;
    }
    const top = all.slice(0, 3);
    box.innerHTML = top.map(c => {
        const advice = kgConfAdviceOf(c);
        const levelTag = c.level ? `<span class="kg-tag kg-tag-orange">${c.level} · 优先辨析</span>` : '';
        const endpointHtml = (name, rate) => `<span class="kg-conf-endpoint" style="color:${kpHexOf(name)}" title="${escapeHTML(name)}：本周期独立得分率 ${rate}%">${escapeHTML(name)}<em>${rate}%</em></span>`;
        return `<div class="kg-conf-pair">
        <div class="kg-conf-hd">
            <span class="kg-conf-vs">${endpointHtml(c.a, c.aRate)}<i>易混</i>${endpointHtml(c.b, c.bRate)}</span>
            <span class="kg-conf-level">${levelTag}</span>
        </div>
        <div class="kg-conf-body"><b>判断依据：</b>题库易混关系 + 双端本周期独立得分率；仅用于确定辨析优先级，不代表学生已发生概念混淆。</div>
        <div class="kg-conf-fix"><i class="fas fa-check"></i> ${advice.label}：${escapeHTML(advice.text)}</div>
    </div>`;
    }).join('');
}

// 易错点先按「知识点 × 易错点」归一并做双未掌握过滤（关系级口径不变）；
// 再按知识点合并为卡片单元：当前知识点关联的多个符合条件易错点同卡列出，各带自身周期得分率，不做均分。
function kgBuildPitfalls() {
    if (!Array.isArray(pitfallRelationData)) return [];
    const relationMap = new Map();
    pitfallRelationData.filter(p => p && p.kp && p.pit && p.pitId && Number.isFinite(p.pitRate)).forEach(p => {
        const key = JSON.stringify([p.kp, p.pit]);
        if (!relationMap.has(key)) relationMap.set(key, { kp: p.kp, pit: p.pit, pitId: p.pitId, pitRate: p.pitRate, qts: [] });
        const relation = relationMap.get(key);
        const qts = Array.isArray(p.qts) ? p.qts : [p.qt];
        qts.filter(Boolean).forEach(qt => {
            if (!relation.qts.includes(qt)) relation.qts.push(qt);
        });
    });
    const thr = unmasteredThreshold();
    const qualified = Array.from(relationMap.values()).map(p => ({
        ...p,
        kpRate: kgPeriodRateOfName(p.kp)
    })).filter(p => p.kpRate !== null && p.kpRate < thr && p.pitRate < thr);
    const kpMap = new Map();
    qualified.forEach(r => {
        if (!kpMap.has(r.kp)) kpMap.set(r.kp, { kp: r.kp, kpRate: r.kpRate, pits: [], qts: [] });
        const g = kpMap.get(r.kp);
        g.pits.push({ pitId: r.pitId, name: r.pit, rate: r.pitRate });
        r.qts.forEach(qt => { if (!g.qts.includes(qt)) g.qts.push(qt); });
    });
    return Array.from(kpMap.values()).map(g => ({
        ...g,
        pits: g.pits.sort((a, b) => a.rate - b.rate || a.pitId.localeCompare(b.pitId))
    })).sort((a, b) => a.kpRate - b.kpRate || a.pits[0].rate - b.pits[0].rate || a.kp.localeCompare(b.kp));
}

// 子模块 4：易错点（双端独立得分率，题型仅作辅助情境）
function renderKgPitList() {
    const box = document.getElementById('kgPitList');
    const cntEl = document.getElementById('kgPitCount');
    if (!box) return;
    if (!Array.isArray(pitfallRelationData)) {
        if (cntEl) cntEl.innerText = 0;
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-circle-info"></i> 题库易错点关联关系未接入，暂无法生成易错点诊断</div>';
        return;
    }
    const all = kgBuildPitfalls();
    if (cntEl) cntEl.innerText = all.length;
    if (!all.length) {
        box.innerHTML = `<div class="kg-diag-empty">${pitfallRelationData.length ? '本周期暂无符合双端得分率条件的易错点' : '题库易错点关联关系未接入，暂无法生成易错点诊断'}</div>`;
        return;
    }
    // 跨点口径不变：同一易错点在 ≥3 个知识点的双未掌握关系中出现才提示（按全量符合条件关系统计，不受前 7 项截断影响）
    const pitKpCnt = {};
    all.forEach(g => g.pits.forEach(t => { pitKpCnt[t.name] = (pitKpCnt[t.name] || 0) + 1; }));
    box.innerHTML = all.slice(0, 7).map(p => {
        const cross = p.pits.some(t => pitKpCnt[t.name] >= 3);
        const multi = p.pits.length > 1;
        const primaryQt = p.qts[0];
        const meta = [];
        if (primaryQt) meta.push(`主要出现：${escapeHTML(primaryQt)}${p.qts.length > 1 ? `（共 ${p.qts.length} 类题型）` : ''}`);
        if (cross) meta.push('<b>跨点习惯性错误</b> · 建议开展审题或书写规范训练');
        // 单易错点沿用原块状展示；多易错点逐行列出「名称 + 自身得分率」，不做均分
        const pitHtml = multi
            ? `<div class="kg-pit-target-list">${p.pits.map(t => `<div class="kg-pit-target-item">
                    <span class="kg-pit-name" title="易错点：${escapeHTML(t.name)}">${escapeHTML(t.name)}</span>
                    <span class="kg-pit-end-rate">得分率 <strong>${t.rate}%</strong></span>
                </div>`).join('')}</div>`
            : `<span class="kg-pit-name" title="易错点：${escapeHTML(p.pits[0].name)}">${escapeHTML(p.pits[0].name)}</span>
                    <span class="kg-pit-end-rate">易错点得分率 <strong>${p.pits[0].rate}%</strong></span>`;
        return `<div class="kg-pit-row">
            <div class="kg-pit-relation">
                <div class="kg-pit-end kg-pit-source">
                    <span class="kg-pit-role">知识点</span>
                    <span class="kg-pit-kp-name" style="color:${kpHexOf(p.kp)}" title="知识点：${escapeHTML(p.kp)}">${escapeHTML(p.kp)}</span>
                    <span class="kg-pit-end-rate">知识点得分率 <strong>${p.kpRate}%</strong></span>
                </div>
                <div class="kg-pit-link" aria-label="常见易错关系">
                    <span class="kg-pit-link-line" aria-hidden="true"></span>
                    <span class="kg-pit-link-label">常见易错</span>
                </div>
                <div class="kg-pit-end kg-pit-target">
                    <span class="kg-pit-role">易错点${multi ? `<em>× ${p.pits.length}</em>` : ''}</span>
                    ${pitHtml}
                </div>
            </div>
            ${meta.length ? `<div class="kg-pit-meta">${meta.join(' · ')}</div>` : ''}
        </div>`;
    }).join('');
}

// 子模块 5：已达标与进步（正向展示——存量认可 + 增量可见；达标线随「设置掌握程度」档位联动，统计为全量不受目录筛选影响）
const KG_ACH_RISE_PP = 8;   // 明显进步判定：首末有效场次得分率提升阈值（个百分点）
const KG_ACH_MIN_SCENE = 3; // 判达标最小有效场次（与 XK-07 已达标、CALC-01 §3 判达标场次门槛同口径）

// 已达标统一口径：挂接单元（kp 取 mSet、能力取 ability）+ 掌握度 ≥ 达标线 + 有效场次 ≥3
// 三处共用（XK-07 已达标标签、XK-09 已达标数与减量维持、XK-04 达标率卡不做场次门槛），分开各写一套就会互相打脸
function kgAchSummary() {
    const m = ensurePeriodModel();   // 达标线与正向变化均依赖派生后的 heatData / 树掌握度
    const line = reachLine();            // 达标线（3 档 / 4 档均为 80）
    // 不能拿「全树 derived 节点」当单元：父层是子节点均值、会以层级数量重复命中，未覆盖子树仍带静态基线值
    // （那是演示值不是证据，计入会把「未考查」当成「已达标」，铁律二：未知 ≠ 0）
    const leafRows = currentDimension === 'kp' ? m.mSet : m.ability;
    const leafNames = new Set(leafRows.map(r => r.name));
    const evid = flattenTree(currentTree(), true).filter(n => leafNames.has(n.name));
    // 判达标场次门槛：有效场次 <3 的节点只标「待确认」，不进已达标与已达标数（XK-07 已达标、CALC-01 §3）
    const sceneOf = new Map();
    (heatData[currentDimension] || []).forEach(r => {
        sceneOf.set(r.name, (r.values || []).filter(v => v !== null && v !== undefined).length);
    });
    const judgeable = evid.filter(n => (sceneOf.get(n.name) || 0) >= KG_ACH_MIN_SCENE);
    const good = judgeable.filter(n => masteryOf(n) >= line).sort((a, b) => masteryOf(b) - masteryOf(a));
    return { m, line, evid, judgeable, good, pending: evid.length - judgeable.length };
}

function renderKgAch() {
    const sumEl = document.getElementById('kgAchSummary');
    if (!sumEl) return;
    const { line, judgeable, good } = kgAchSummary();
    const skilledLine = Math.max(90, line);       // 熟练线（默认 90）
    const skilled = good.filter(n => masteryOf(n) >= skilledLine);
    const passed = good.filter(n => masteryOf(n) < skilledLine);

    // 标签徽标 = 已达标节点数（当前维度挂接单元口径，已过 ≥3 场门槛；与达标率卡分子不同源，不可互推）
    const cntEl = document.getElementById('kgAchCount');
    if (cntEl) cntEl.innerText = good.length;

    sumEl.innerHTML = [
        `<b>${good.length}</b> 个已达标`,
        `占可判达标 ${judgeable.length} 个的 <b>${judgeable.length ? Math.round(good.length / judgeable.length * 100) : 0}%</b>`,
        `其中熟练掌握 <b>${skilled.length}</b> 个`
    ].map(t => `<span>${t}</span>`).join('<span class="kg-diag-ov-sep">·</span>');

    // ── 本周期正向变化（heatData 失分率 → 得分率 = 100 − 失分率，仅取有效场次）──
    const trendEl = document.getElementById('kgAchTrend');
    const trendCntEl = document.getElementById('kgAchTrendCnt');
    const stable = [], newly = [], rising = [];
    (heatData[currentDimension] || []).forEach(r => {
        const valid = (r.values || []).filter(v => v !== null && v !== undefined).map(v => Math.round((100 - v) * 10) / 10);
        if (valid.length < KG_ACH_MIN_SCENE) return;   // 证据不足不判达标/进步，1~2 场只标「待确认」
        const item = { name: r.name, first: valid[0], last: valid[valid.length - 1] };
        item.delta = Math.round((item.last - item.first) * 10) / 10;
        if (valid.every(v => v >= line)) stable.push(item);
        else if (item.last >= line) newly.push(item);
        else if (item.delta >= KG_ACH_RISE_PP) rising.push(item);
    });
    const trendTotal = stable.length + newly.length + rising.length;
    if (trendCntEl) trendCntEl.innerText = trendTotal ? `${trendTotal} 项` : '';
    if (trendEl) {
        const trendRow = (it, badge, cls) => `<div class="kg-ach-trend-item" data-kp="${escapeHTML(it.name)}" role="button" tabindex="0" title="查看「${escapeHTML(it.name)}」详情">
            <span class="kg-ach-badge ${cls}">${badge}</span>
            <b>${escapeHTML(it.name)}</b>
            <span class="kg-ach-track">首场 ${it.first}% <i class="fas fa-arrow-right"></i> 末场 ${it.last}%（${it.delta > 0 ? '+' : ''}${it.delta} 个百分点）</span>
            <i class="fas fa-chevron-right"></i>
        </div>`;
        trendEl.innerHTML = trendTotal
            ? stable.map(it => trendRow(it, '稳定达标', 'ach-stable')).join('')
                + newly.map(it => trendRow(it, '新晋达标', 'ach-newly')).join('')
                + rising.map(it => trendRow(it, '明显进步', 'ach-rising')).join('')
            : `<div class="kg-diag-empty"><i class="fas fa-seedling"></i>本周期${dimensionLabel()}维度暂未出现达标或明显进步项——能力养成通常滞后于知识掌握，属正常现象</div>`;
        trendEl.querySelectorAll('.kg-ach-trend-item').forEach(item => {
            item.onclick = () => window.openDetails(item.dataset.kp);
        });
    }

    // ── 已达标清单（chips 云，超过 12 个截断 + 展开全部）──
    const renderChips = (listId, moreId, arr, emptyText) => {
        const listEl = document.getElementById(listId);
        const moreEl = document.getElementById(moreId);
        if (!listEl) return;
        if (!arr.length) {
            listEl.classList.remove('collapsed');
            listEl.innerHTML = `<div class="kg-diag-empty">${emptyText}</div>`;
            if (moreEl) moreEl.hidden = true;
            return;
        }
        listEl.innerHTML = arr.map(n => {
            const icon = iconOf(n.level);
            return `<span class="kg-ach-chip" data-kp="${escapeHTML(n.name)}" role="button" tabindex="0" title="查看「${escapeHTML(n.name)}」详情">
                <span class="tree-node-icon ${icon.c}">${icon.t}</span>${escapeHTML(n.name)} <b>${Math.round(masteryOf(n))}%</b>
            </span>`;
        }).join('');
        listEl.querySelectorAll('.kg-ach-chip').forEach(chip => {
            chip.onclick = () => window.openDetails(chip.dataset.kp);
        });
        const needMore = arr.length > 12;
        listEl.classList.toggle('collapsed', needMore);
        if (moreEl) {
            moreEl.hidden = !needMore;
            moreEl.innerText = `展开全部 ${arr.length} 个`;
            moreEl.onclick = () => { listEl.classList.remove('collapsed'); moreEl.hidden = true; };
        }
    };
    renderChips('kgAchSkilledChips', 'kgAchSkilledMore', skilled, `暂无 ≥${skilledLine}% 的${dimensionLabel()}`);
    renderChips('kgAchPassedChips', 'kgAchPassedMore', passed, `暂无 ${line}%–${skilledLine}% 的${dimensionLabel()}`);

    // 组标题与计数联动达标线
    const setText = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
    setText('kgAchSkilledTitle', `熟练掌握（≥${skilledLine}%）`);
    setText('kgAchPassedTitle', `达标（${line}%–${skilledLine}%）`);
    setText('kgAchSkilledCnt', skilled.length ? `${skilled.length} 个` : '');
    setText('kgAchPassedCnt', passed.length ? `${passed.length} 个` : '');
}

// 总入口：一次性渲染 5 个子模块（知识点 / 能力维度下均展示，功能一致）
function renderKgDiagnosis() {
    const section = document.getElementById('kgDiagnosisSection');
    if (!section) return;
    if (!kgIndex.list.length) return;   // 索引未构建时跳过，initKnowledgeGraph 会重新触发
    renderKgStubList();
    renderKgFaultList();
    renderKgConfList();
    renderKgPitList();
    renderKgAch();
    updateKgDiagTabStates();
    renderTeachAdvice();
}

/* ---------------- 教学建议（规则表驱动：汇总各诊断模块结论为可执行动作） ---------------- */

// 规则表：when(ctx) 决定条目是否出现，tone 定语义色，why(ctx) 生成数据依据，actions 为右侧按钮
const TEACH_ADVICE_RULES = [
    {
        id: 'stub', tone: 'red', title: '专项突破',
        when: c => c.stubs.length > 0,
        why: c => `${c.stubs.length} 个${dimensionLabel()}命中顽固薄弱（≥3 次失分率 ≥40%）：<b>${c.stubs.map(k => escapeHTML(k.name)).join('、')}</b>。统一建议：<b>${STUB_ADVICE.long}</b>；重复讲题对结构性问题无效，建议安排专项课时。`,
        actions: [{ label: '查看顽固薄弱', ghost: true, run: () => gotoDiagTab('stub') }]
    },
    {
        id: 'fault', tone: 'orange', title: '前序补偿',
        when: c => c.faults.length > 0,
        why: c => {
            const roots = c.faults.filter(f => f.tr.rootCause);
            const ex = roots.length && roots[0].tr.root ? `（如「<b>${escapeHTML(roots[0].tr.root.name)}</b>」）` : '';
            if (roots.length) return `${c.faults.length} 个${dimensionLabel()}掌握度 &lt;60%，其中 <b>${roots.length}</b> 个根因在前序${ex}。直接讲薄弱点无效，须先补前序再讲当前。`;
            const breaks = c.faults.filter(f => f.tr.breaks.length);
            if (breaks.length) return `${c.faults.length} 个${dimensionLabel()}掌握度 &lt;60%，根因暂未定位：<b>${breaks.length}</b> 个前置暂无作答证据，须先诊断再归因。`;
            const cov = c.relCov === null ? '' : `（前置关系标注覆盖 <b>${c.relCov}%</b>）`;
            return `${c.faults.length} 个${dimensionLabel()}掌握度 &lt;60%，前置关系尚未建立${cov}，暂按同点巩固处理；题库补充标注后自动升级为前序归因。`;
        },
        actions: [{ label: '查看断层归因', ghost: true, run: () => gotoDiagTab('fault') }]
    },
    {
        id: 'conf', tone: 'amber', title: '成对辨析',
        when: c => c.confusions.length > 0,
        why: c => {
            const top = c.confusions[0];
            return `${c.confusions.length} 对易混淆需优先辨析，优先「<b>${escapeHTML(top.a)} vs ${escapeHTML(top.b)}</b>」（较低侧 ${top.minRate}%）。建议 10 分钟辨析课 + 学生互讲差异，替代无效刷题。`;
        },
        actions: [{ label: '查看易混淆', ghost: true, run: () => gotoDiagTab('conf') }]
    },
    {
        id: 'cause', tone: 'red', title: '限时短训',
        when: c => c.causeUp.length > 0,
        why: c => {
            const names = c.causeUp.map(d => `${escapeHTML(d.def.name)} +${d.delta}%`);
            const shown = names.slice(0, 3).join('、') + (names.length > 3 ? ` 等 <b>${names.length}</b> 项` : '');
            return `错因迁移：<b>${shown}</b> 占比持续上升。建议安排短时、高频率的针对性讲练，并优先讲解对应错因。`;
        },
        actions: [{ label: '查看错因分析', ghost: true, run: () => gotoCauseSection() }]
    },
    {
        id: 'maintain', tone: 'green', title: '减量维持',
        when: c => c.achCount > 0,
        why: c => `<b>${c.achCount}</b> 个${dimensionLabel()}已达掌握线（≥${reachLine()}%）。建议转为每周 1 次滚动复测防回退，把课时让给薄弱项。`,
        actions: [{ label: '查看已达标', ghost: true, run: () => gotoDiagTab('ach') }]
    },
    {
        id: 'relbuild', tone: 'slate', title: '关系建设引导',
        when: c => c.relGaps.length > 0,
        why: c => {
            const top = c.relGaps.slice(0, 3).map(k => `<b>${escapeHTML(k.name)}</b>`).join('、');
            const confTxt = c.confEmpty ? '；易混淆对数据为空，建议同步补充' : '';
            return `<b>${c.relGaps.length}</b> 个薄弱${dimensionLabel()}尚无前置关系标注，前序归因能力受限。建议题库优先标注：${top}${confTxt}。`;
        },
        actions: [{ label: '查看断层归因', ghost: true, run: () => gotoDiagTab('fault') }]
    }
];

function renderTeachAdvice() {
    const box = document.getElementById('teachAdviceList');
    if (!box) return;
    const s = calcPeriodStats();
    // 无错因数据时（E2）不得据错因矩阵出教学动作：把上升错因置空，cause 规则自然不命中
    const causeOk = causeDataState() === 'ok';
    const first = causeOk ? causeMatrix[0] : [];
    const last = causeOk ? causeMatrix[causeMatrix.length - 1] : [];
    const causeUp = causeOk
        ? CAUSE_DEFS.map((c, i) => ({ def: c, delta: Math.round((last[i] - first[i]) * 10) / 10 }))
            .filter(d => d.delta >= 3).sort((a, b) => b.delta - a.delta)
        : [];
    const faults = kgIndex.list.length ? kgCollectFaults() : [];
    // 冷启动引导：薄弱（顽固 ∪ 断层）且无前置关系条目的知识点，按失分热度排序供题库优先标注
    const relGaps = [...new Set([
        ...s.stubSorted.map(k => k.name),
        ...faults.map(f => f.node.name)
    ])].filter(n => !((kpRelations[n] && kpRelations[n].prerequisite) || []).length)
        .map(n => {
            const stub = s.stubSorted.find(k => k.name === n);
            const node = kgIndex.byName[n] ? kgIndex.byName[n].node : null;
            return { name: n, hot: stub ? stub.avg : (node ? 100 - masteryOf(node) : 0) };
        }).sort((a, b) => b.hot - a.hot);
    const ctx = {
        stubs: s.stubSorted,
        faults,
        causeUp,
        relCov: kgRelationCoverage(),
        relGaps,
        confusions: kgBuildConfusions(),
        confEmpty: !confusionData.length,
        achCount: kgAchSummary().good.length
    };
    const items = TEACH_ADVICE_RULES.filter(r => r.when(ctx));
    box.innerHTML = items.length ? items.map(r => `
        <div class="advice-item tone-${r.tone}">
            <div class="advice-bd">
                <div class="advice-title">${r.title}</div>
                <div class="advice-why">${r.why(ctx)}</div>
            </div>
            <div class="advice-actions">${r.actions.map((a, i) =>
                `<button type="button" class="advice-btn${a.ghost ? ' ghost' : ''}" data-adv="${r.id}" data-act="${i}">${a.label}</button>`).join('')}
            </div>
        </div>`).join('')
        : '<div class="kg-diag-empty"><i class="fas fa-circle-check"></i> 本周期未生成需要处置的诊断项；未考查内容不作掌握结论</div>';
    box.querySelectorAll('.advice-btn').forEach(b => {
        b.onclick = () => {
            const rule = TEACH_ADVICE_RULES.find(r => r.id === b.dataset.adv);
            if (rule) rule.actions[Number(b.dataset.act)].run(ctx);
        };
    });
    renderTeachAdviceSummary(items, ctx);
}

/* ---------------- 综合教学建议（教学路径 + 关注范围 + 使用场景） ---------------- */

const ADVICE_PLAN_META = {
    stub: { scene: '专项课时（连排 2 课时）' },
    fault: { scene: '新课前 10 分钟前置补偿' },
    conf: { scene: '课中 10 分钟辨析 + 学生互讲' },
    cause: { scene: '课后短时针对性讲练（隔天 1 次）' },
    gap: { scene: '优先补齐低于班级 10% 的差距项' },
    maintain: { scene: '每周 1 次滚动复测（防回退）' }
};
const ADVICE_PLAN_ORDER = ['fault', 'stub', 'conf', 'cause', 'gap', 'maintain'];

// 综合建议明细行：页面渲染与 CSV 导出共用同一口径；关注范围给出去重后全量名单，展示层自行截断为 3 项
function advicePlanRowsOf(items, ctx, opts) {
    const defaultScopeOf = id => {
        if (id === 'stub') return calcPeriodStats().stubSorted.map(k => k.name);
        if (id === 'maintain') return kgAchSummary().good.map(n => n.name);
        if (id === 'fault') {
            const faults = kgCollectFaults();
            const roots = faults.filter(x => x.tr.rootCause).map(x => x.tr.root.name);
            return roots.length ? roots : faults.map(x => x.node.name);
        }
        if (id === 'conf') return ctx.confusions.slice(0, 3).map(c => `${c.a} vs ${c.b}`);
        if (id === 'cause') {
            const first = causeMatrix[0], last = causeMatrix[causeMatrix.length - 1];
            return CAUSE_DEFS.map((c, i) => ({ name: c.name, delta: last[i] - first[i] })).filter(d => d.delta >= 3).map(d => d.name);
        }
        return [];
    };
    const scopeOf = id => [...new Set(opts && opts.scopeOf ? opts.scopeOf(id) : defaultScopeOf(id))];
    return ADVICE_PLAN_ORDER.map(id => items.find(r => r.id === id)).filter(Boolean)
        .map((r, i) => ({
            no: i + 1,
            id: r.id,
            tone: r.tone,
            title: r.title,
            scene: (ADVICE_PLAN_META[r.id] || {}).scene || '—',
            scope: scopeOf(r.id),
            why: r.why(ctx)
        }));
}

function renderTeachAdviceSummary(items, ctx, opts) {
    const box = document.getElementById((opts && opts.boxId) || 'teachAdviceSummary');
    if (!box) return;
    const plan = advicePlanRowsOf(items, ctx, opts);
    if (!plan.length) {
        box.innerHTML = '';
        box.style.display = 'none';
        return;
    }
    box.style.display = '';
    const steps = plan.map(p =>
        `<span class="adv-plan-step"><span class="adv-plan-no tone-${p.tone}">${p.no}</span>${p.title}</span>`)
        .join('<i class="fas fa-arrow-right adv-plan-arrow"></i>');
    const parts = opts && opts.parts ? opts.parts : buildDefaultAdviceParts(items, ctx);
    const covNote = plan.some(p => p.id === 'fault') && ctx.relCov !== null && ctx.relCov < 60
        ? `<div class="adv-summary-cov"><i class="fas fa-circle-info"></i> 前置关系标注覆盖 <b>${ctx.relCov}%</b> · 前序补偿按同点巩固口径，归因能力受限</div>`
        : '';
    const rows = plan.map(p => {
        const scopeTxt = p.scope.length
            ? escapeHTML(p.scope.slice(0, 3).join('、')) + (p.scope.length > 3 ? ` 等 <b>${p.scope.length}</b> 项` : '')
            : '—';
        return `<tr>
            <td><span class="adv-plan-dot tone-${p.tone}"></span>${p.title}</td>
            <td class="adv-plan-scope" title="${escapeHTML(p.scope.join('、'))}">${scopeTxt}</td>
            <td class="adv-plan-scene">${p.scene}</td>
        </tr>`;
    }).join('');
    const summaryTitle = (opts && opts.title) || '综合教学建议';
    box.innerHTML = `
        <div class="adv-summary-hd">
            <div class="adv-summary-title">${summaryTitle}</div>
            <div class="adv-summary-sub">将上方 ${plan.length} 条建议按「先补差、再突破、后巩固」整合为一周期执行建议</div>
        </div>
        ${covNote}
        <div class="adv-plan-path">${steps}</div>
        <div class="adv-summary-text"><b>综合建议：</b>${parts.join('；')}。</div>
        <div class="adv-plan-table-wrap">
            <table class="adv-plan-table">
                <thead><tr><th>教学动作</th><th>关注范围</th><th>使用场景</th></tr></thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
        <div class="adv-summary-actions">
            <button type="button" class="advice-btn ghost" id="btnExportAdvice"><i class="fas fa-file-export"></i> 导出综合建议</button>
        </div>`;
    // 导出按钮就在被导出的卡片上：无入选条目时整块（含按钮）隐藏，没有可执行方案就不给入口
    // 同一 id 可能同时存在于班级 / 个人两个容器，必须限定在 box 内查询绑定
    const expBtn = box.querySelector('#btnExportAdvice');
    if (expBtn) expBtn.onclick = () => exportAdviceCSV(items, ctx, opts);
}

/* ---------------- 教学建议导出（CSV：带 BOM，Excel 双击直开不乱码） ---------------- */

// 数据依据在原型里是 HTML 片段，进 CSV 前先去标签、还原实体、压空白，避免单元格里冒出 <b>
function advicePlainText(html) {
    return String(html == null ? '' : html)
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/<[^>]*>/g, '')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
}

function adviceExportStamp() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return {
        day: `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`,
        time: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
    };
}

// CSV 抬头块：首列写标题与口径，导出后可直接当纸质清单的表头
function adviceExportHead(title, stamp, ctx, plan) {
    const rows = [[title], ['维度', dimensionLabel()], ['导出时间', stamp.time]];
    if (plan && plan.some(p => p.id === 'fault') && ctx && ctx.relCov !== null && ctx.relCov < 60) {
        rows.push(['前置关系标注覆盖', `${ctx.relCov}%（前序补偿按同点巩固口径，归因能力受限）`]);
    }
    rows.push([]);
    return rows;
}

// 教学建议导出（唯一入口）：只导「综合教学建议」执行方案；数据依据不进表格，一律回页面查看
// 关注范围给去重后全量名单，不套页面「前 3 项」截断；无教学动作时不给导出，避免产出空表
function exportAdviceCSV(items, ctx, opts) {
    if (!items || !items.length) {
        showProtoToast('本周期各项诊断均无异常，暂无可导出的建议');
        return;
    }
    const plan = advicePlanRowsOf(items, ctx, opts);
    if (!plan.length) {
        showProtoToast('本周期无可纳入教学路径的教学动作，建议依据请在页面查看');
        return;
    }
    const itemMap = {};
    items.forEach(r => { itemMap[r.id] = r; });
    // 「页面入口」列是导出后回页面核对依据的唯一落点，依据本身不进 CSV
    const entryOf = id => (itemMap[id] ? itemMap[id].actions.map(a => a.label).join(' / ') : '—');
    const parts = opts && opts.parts ? opts.parts : buildDefaultAdviceParts(items, ctx);
    const stamp = adviceExportStamp();
    const rows = adviceExportHead(`综合教学建议（${dimensionLabel()}维度）`, stamp, ctx, plan);
    rows.push(['教学路径', plan.map(p => `${p.no}.${p.title}`).join(' → ')]);
    rows.push(['综合建议', advicePlainText(parts.join('；')) + '。']);
    rows.push([]);
    rows.push(['序号', '类型', '关注范围', '关注项数', '使用场景', '页面入口']);
    plan.forEach(p => rows.push([
        p.no,
        p.title,
        p.scope.length ? p.scope.join('、') : '—',
        p.scope.length,
        p.scene,
        entryOf(p.id)
    ]));
    const filename = `学科学情_综合教学建议_${dimensionLabel()}_${stamp.day}.csv`;
    downloadCSV(filename, rows);
    showProtoToast(`综合教学建议已导出 CSV（${plan.length} 条动作，依据请在页面查看）`);
}

// 班级版综合建议文案模板：把各条 why 压缩为一句执行顺序（个人视角由 opts.parts 覆盖）
function buildDefaultAdviceParts(items, ctx) {
    const parts = [];
    if (items.find(r => r.id === 'fault')) {
        const rootCnt = ctx.faults.filter(f => f.tr.rootCause).length;
        parts.push(rootCnt
            ? `先补 <b>${rootCnt}</b> 个前序根因，否则当前薄弱点讲不透`
            : `直接对 <b>${ctx.faults.length}</b> 个断层点做同点巩固（前置关系未建，暂不归因）`);
    }
    if (items.find(r => r.id === 'stub')) parts.push(`再对 <b>${ctx.stubs.length}</b> 个顽固薄弱做同点巩固 + 变式复测`);
    if (items.find(r => r.id === 'conf')) parts.push('课中穿插成对辨析，替代重复刷题');
    if (items.find(r => r.id === 'cause')) parts.push('课后限时短训压制上升错因');
    if (items.find(r => r.id === 'maintain')) parts.push(`已达标 <b>${ctx.achCount}</b> 项转为滚动复测，让出课时`);
    return parts;
}

// 直达入口：教学建议 / 图谱详情 → 诊断区对应标签（切页签 + 切标签 + 滚动定位）
function gotoDiagTab(key) {
    switchMainTab('analysis');
    switchKgDiagTab(key);
    const sec = document.getElementById('kgDiagnosisSection');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function gotoCauseSection() {
    switchMainTab('analysis');
    const sec = document.getElementById('causeSection');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------------- 图谱诊断：标签切换与状态同步/* ---------------- 图谱诊断：标签切换与状态同步 ---------------- */

// 5 类诊断标签的计数读取口径（fault 计数为「根因数/断层总数」格式，断层总数取第二段）
const KG_DIAG_TAB_DEFS = [
    { key: 'stub', countId: 'kgStubCount', label: '顽固' },
    { key: 'fault', countId: 'kgFaultCount', label: '断层', parse: v => v.split('/')[1] },
    { key: 'conf', countId: 'kgConfCount', label: '混淆' },
    { key: 'pit', countId: 'kgPitCount', label: '易错' },
    { key: 'ach', countId: 'kgAchCount', label: '已达标' }
];

function switchKgDiagTab(key) {
    document.querySelectorAll('#kgDiagTabs .kg-diag-tab').forEach(t => {
        const on = t.dataset.diag === key;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('#kgDiagnosisSection .kg-diag-panel').forEach(p => {
        p.classList.toggle('active', p.dataset.diag === key);
    });
}

// 渲染后同步：计数为 0 的标签灰显（仍可点击查看空态）+ 右侧诊断摘要（点击直跳对应标签）
function updateKgDiagTabStates() {
    const overview = document.getElementById('kgDiagOverview');
    const parts = [];
    KG_DIAG_TAB_DEFS.forEach(d => {
        const cntEl = document.getElementById(d.countId);
        if (!cntEl) return;
        const raw = (cntEl.textContent || '0').trim();
        const num = parseInt(d.parse ? d.parse(raw) : raw, 10) || 0;
        const tab = document.querySelector(`#kgDiagTabs .kg-diag-tab[data-diag="${d.key}"]`);
        if (tab) tab.classList.toggle('is-empty', num === 0);
        parts.push(`<span class="kg-diag-ov-item" data-diag="${d.key}" title="查看${d.label}类诊断"><b>${num}</b> ${d.label}</span>`);
    });
    if (overview) {
        overview.innerHTML = parts.join('<span class="kg-diag-ov-sep">·</span>');
        overview.querySelectorAll('.kg-diag-ov-item').forEach(item => {
            item.onclick = () => switchKgDiagTab(item.dataset.diag);
        });
    }
}

/* ---------------- F14：关联诊断抽屉与分目的加练抽屉 ---------------- */

let relDiagTarget = null;   // 当前关联诊断抽屉目标知识点
let relDiagStudentCtx = null;   // 个人视角上下文（学生追踪图谱入口传入 { student, resolve }；班级口径入口为 null）
let drillTarget = null;     // 当前加练建议抽屉目标知识点
const drillState = { scopes: {}, retest: true };   // 各目的布置范围与复测开关

function evBadgeHtml(ev) {
    const d = REL_EVIDENCE_DEFS[ev.state];
    let text = d.label;
    if (ev.state === 'period') text = `周期内 ${ev.count} 场 · ${ev.rate}%`;
    if (ev.state === 'history') text = `历史证据 ${ev.rate}%（${ev.source}）`;
    // 徽章底色/文字色 = 该知识点掌握档位色（与图谱节点同源）；无证据 / 未学 无可比分数，沿用状态色
    const hex = (ev.state === 'period' || ev.state === 'history') ? statusOf(ev.rate).hexColor : null;
    const style = hex ? ` style="color:${hex};background:${hex}1f"` : '';
    return `<span class="kg-ev-badge ${d.cls}"${style} title="${d.label}">${text}</span>`;
}

// 行说明统一为「数值 + 阈值 + 是否建议练习」；按钮仍由实际建议区决定。
function relPracticeNoteHtml(rate, threshold, shouldPractice) {
    let shownRate = Math.round(rate * 10) / 10;
    if (rate < threshold && shownRate >= threshold) {
        shownRate = (Math.floor(rate * 10) / 10).toFixed(1);
    }
    const operator = rate < threshold ? '&lt;' : '≥';
    const okClass = !shouldPractice && rate >= threshold ? ' ok' : '';
    return `<span class="rd-rel-note${okClass}">${shownRate}% ${operator}${threshold}%，${shouldPractice ? '建议练习' : '不触发练习'}</span>`;
}

// 前序区：关联点 <70% 建议练习，≥70% 不触发练习；无证据仍可进入前置诊断。
function prereqActionHtml(target, ev, availablePurposes) {
    if (ev.state === 'unlearned') return '<span class="rd-rel-note">未学：不触发练习</span>';
    if (ev.state === 'none') {
        return availablePurposes.has('diag')
            ? `<button type="button" class="rd-mini-btn rd-btn-diag" data-act="diag" data-kp="${escapeHTML(target)}">查看分组建议</button>`
            : '';
    }
    if (ev.state === 'history') return '<span class="rd-rel-note">历史证据仅参考，不触发练习</span>';
    if (ev.state === 'period') {
        const shouldPractice = ev.rate < 70;
        const note = relPracticeNoteHtml(ev.rate, 70, shouldPractice);
        const btn = shouldPractice && availablePurposes.has('pre')
            ? `<button type="button" class="rd-mini-btn rd-btn-pre" data-act="pre" data-kp="${escapeHTML(target)}">查看分组建议</button>`
            : '';
        return note + btn;
    }
    return '';
}

// 后序区：当前点 ≥80% 建议练习，<80% 不触发练习；建议区非空时才显示入口。
function followUpActionHtml(target, ev, currentM, currentEv, availablePurposes) {
    if (ev.state === 'unlearned') return '<span class="rd-rel-note">未学：不触发练习</span>';
    if (ev.state === 'none' || currentEv.state !== 'period') return '';
    const shouldPractice = currentM >= 80;
    const note = relPracticeNoteHtml(currentM, 80, shouldPractice);
    const btn = shouldPractice && availablePurposes.has('next')
        ? `<button type="button" class="rd-mini-btn rd-btn-next" data-act="next" data-kp="${escapeHTML(target)}">查看分组建议</button>`
        : '';
    return note + btn;
}

function openRelDiagDrawer(name, focusRelName, studentCtx) {
    if (!name || !kgIndex.byName[name]) return;
    closeDrillDrawer();   // 两抽屉互斥
    relDiagTarget = name;
    relDiagStudentCtx = studentCtx || null;   // 班级口径入口不传 → 无个人视角横幅
    renderRelDiagBody(name);
    const overlay = document.getElementById('relDiagOverlay');
    const drawer = document.getElementById('relDiagDrawer');
    if (overlay && drawer) {
        overlay.classList.add('open');
        drawer.classList.add('open');
        document.getElementById('relDiagBody').scrollTop = 0;
    }
    if (focusRelName) {
        setTimeout(() => {
            const row = document.querySelector(`#relDiagBody .rd-rel-row[data-kp="${focusRelName}"]`);
            if (row) {
                row.scrollIntoView({ block: 'center', behavior: 'smooth' });
                row.classList.add('rd-focus');
                setTimeout(() => row.classList.remove('rd-focus'), 2400);
            }
        }, 280);
    }
}

function closeRelDiagDrawer() {
    const overlay = document.getElementById('relDiagOverlay');
    const drawer = document.getElementById('relDiagDrawer');
    if (overlay) overlay.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
}

// 关联诊断抽屉内容：头部 → 前序区 → 易混淆区 → 后序区 → 分组建议 → 判断红线
function renderRelDiagBody(name) {
    const body = document.getElementById('relDiagBody');
    if (!body) return;
    const info = kgIndex.byName[name];
    const node = info.node;
    const m = masteryOf(node);
    const st = statusOf(m);
    const ev = evidenceStateOf(name);
    const entry = kgEntryOf(name);
    const groups = groupsOf(name);
    const drillSecs = drillSectionsOf(name).secs;
    const availablePurposes = new Set(drillSecs.map(sec => sec.key));
    const confPairs = kgBuildConfusions().filter(c => c.a === name || c.b === name);
    const genBtn = document.getElementById('relDiagGenDrill');
    if (genBtn) genBtn.hidden = !drillSecs.length;

    const ownRate = ev.state === 'period'
        ? `<b style="color:${st.color}">${m.toFixed(1)}%</b>`
        : (ev.state === 'history'
            ? `<b style="color:${st.color}">${ev.rate}%</b> <em>（历史 ${escapeHTML(ev.source)}）</em>`
            : '<b>—</b> <em>（暂无周期证据，未知 ≠ 未掌握）</em>');

    const relSection = (title, color, keys, rowsHtml) => keys.length ? `
        <div class="rd-sec">
            <div class="rd-sec-title" style="color:${color}">${title} <span>${keys.length}</span></div>
            ${rowsHtml}
        </div>` : '';

    const preKeys = Object.keys(entry.prerequisite || {});
    const preRows = preKeys.map(t => {
        const evT = evidenceStateOf(t);
        const src = (entry.prerequisite[t] || []).filter(s => s !== name && s !== t);
        return `<div class="rd-rel-row" data-kp="${escapeHTML(t)}" ${src.length ? `title="来源子知识点：${escapeHTML(src.join('、'))}"` : ''}>
            <span class="rd-rel-name" style="color:${kpHexOf(t)}">${escapeHTML(t)}</span>
            ${evBadgeHtml(evT)}
            <span class="rd-rel-act">${prereqActionHtml(t, evT, availablePurposes)}</span>
        </div>`;
    }).join('');

    const confKeys = Object.keys(entry.confusable || {});
    const confRows = confKeys.map(t => {
        const evT = evidenceStateOf(t);
        const pair = confPairs.find(c => c.a === t || c.b === t);
        const pairHtml = pair ? `<span class="rd-conf-level">${pair.level} · 优先辨析</span>` : '';
        return `<div class="rd-rel-row" data-kp="${escapeHTML(t)}">
            <span class="rd-rel-name" style="color:${kpHexOf(t)}">${escapeHTML(t)}</span>
            ${evBadgeHtml(evT)}
            ${pairHtml}
            <span class="rd-rel-act">${availablePurposes.has('confuse') ? `<button type="button" class="rd-mini-btn rd-btn-confuse" data-act="confuse" data-kp="${escapeHTML(t)}">查看分组建议</button>` : ''}</span>
        </div>`;
    }).join('');

    const nextKeys = Object.keys(entry.followUps || {});
    const nextRows = nextKeys.map(t => {
        const evT = evidenceStateOf(t);
        return `<div class="rd-rel-row" data-kp="${escapeHTML(t)}">
            <span class="rd-rel-name" style="color:${kpHexOf(t)}">${escapeHTML(t)}</span>
            ${evBadgeHtml(evT)}
            <span class="rd-rel-act">${followUpActionHtml(t, evT, m, ev, availablePurposes)}</span>
        </div>`;
    }).join('');

    const GROUP_DEFS = [
        { key: 'diag' }, { key: 'pre' }, { key: 'solid' }, { key: 'next' }
    ];
    const groupsHtml = groups ? GROUP_DEFS.filter(g => availablePurposes.has(g.key)).map(g => {
        const grp = groups[g.key];
        const md = DRILL_PURPOSE_META[g.key];
        const cnt = grp.students.length;
        const chips = grp.students.map(s => `<span class="rd-chip">${escapeHTML(s)}</span>`).join('');
        return `<div class="rd-group-card g-${g.key}">
            <div class="rd-group-hd">
                <span class="rd-group-tag" style="background:${md.color}">${md.label}</span>
                <span class="rd-group-cnt">${cnt} 人</span>
            </div>
            <div class="rd-group-reason">${escapeHTML(grp.reason)}</div>
            <div class="rd-group-chips">${chips}</div>
            <button type="button" class="rd-mini-btn rd-btn-${g.key}" data-act="${g.key}" data-kp="${escapeHTML(name)}">查看分组建议</button>
        </div>`;
    }).join('') : '';

    body.innerHTML = `
        ${(() => {
            // 个人视角横幅（学生追踪图谱入口）：resolve 按当前目标点实时取个人值，抽屉内切换知识点后横幅同步更新
            if (!relDiagStudentCtx) return '';
            const sd = relDiagStudentCtx.resolve ? relDiagStudentCtx.resolve(name) : null;
            if (!sd) return '';
            const sdDiff = Math.round((sd.mastery - sd.classMastery) * 10) / 10;
            return `<div class="rd-student-banner">
                <i class="fas fa-user-graduate"></i>
                个人视角：<b>${escapeHTML(relDiagStudentCtx.student)}</b> · 个人掌握 <b style="color:${statusOf(sd.mastery).color}">${sd.mastery.toFixed(1)}%</b> · 与班级差 ${sdDiff > 0 ? '+' : ''}${sdDiff}pp${sd.faultRoot ? ` · 个人断层根因 <b>${escapeHTML(sd.faultRoot)}</b> 未牢固` : ' · 该点无个人断层根因'}
                <span class="rd-student-banner-note">下方证据链与分组为班级口径</span>
            </div>`;
        })()}
        <div class="rd-head">
            <div class="rd-head-top">
                <span class="rd-level">${['', '一级', '二级', '三级'][node.level]}知识点</span>
                ${evBadgeHtml(ev)}
                <button type="button" class="rd-close-x" id="rdCloseX" aria-label="关闭关联诊断"><i class="fas fa-times"></i></button>
            </div>
            <h3 class="rd-title">${escapeHTML(name)}</h3>
            <div class="rd-path">${escapeHTML(info.path)}</div>
            <div class="rd-stats">
                <span>周期汇总 ${ownRate}</span>
                <span>档位 <b>${st.name}</b></span>
                <span>未掌握 <b>${node.unmasteredCount || 0}</b> 人</span>
            </div>
        </div>
        ${relSection('前置知识', KP_RELATION_DEFS.prerequisite.color, preKeys, preRows)}
        ${relSection('易混淆知识点', KP_RELATION_DEFS.confusable.color, confKeys, confRows)}
        ${relSection('后续知识', '#22c55e', nextKeys, nextRows)}
        ${groupsHtml ? `<div class="rd-sec">
            <div class="rd-sec-title" style="color:#0f172a">学生分组建议 <span>按知识点作答证据，非总分分层</span></div>
            <div class="rd-groups">${groupsHtml}</div>
        </div>` : ''}
        <div class="rd-redline">
            <i class="fas fa-shield-halved"></i>
            判断边界：综合题失分 ≠ 全关联薄弱；班级均值 ≠ 人人有问题；无作答证据 = 未知，先诊断再下结论。
        </div>`;

    const closeX = document.getElementById('rdCloseX');
    if (closeX) closeX.onclick = closeRelDiagDrawer;
    // 快捷按钮 → 分目的加练抽屉定位对应目的区
    body.querySelectorAll('.rd-mini-btn').forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            openDrillDrawer(name, btn.dataset.act);
        };
    });
    // 关系行名称点击 → 抽屉内切换目标知识点
    body.querySelectorAll('.rd-rel-row .rd-rel-name').forEach(el => {
        el.onclick = () => {
            const t = el.closest('.rd-rel-row').dataset.kp;
            if (t && kgIndex.byName[t]) {
                relDiagTarget = t;
                renderRelDiagBody(t);
                body.scrollTop = 0;
            }
        };
    });
}

// 分组教学建议范围：各目的练的知识点不同（与关联诊断抽屉前序/混淆/后续行同源）
// diag=暂无证据前置（未知先诊断）/ pre=有证据且<70%前置（升序，最弱在前）/ confuse=当前点+易混淆项（成对）
// solid=当前点+子知识点 / next=后序知识点 / 其余（retest）=当前点（同点换情境红线）
function drillSecScope(name, secKey) {
    const entry = kgEntryOf(name);
    const pres = Object.keys(entry.prerequisite || {});
    switch (secKey) {
        case 'diag':
            return pres.filter(p => evidenceStateOf(p).state === 'none');
        case 'pre':
            return pres
                .map(p => ({ p, ev: evidenceStateOf(p) }))
                .filter(x => x.ev.state === 'period' && x.ev.rate < 70)
                .sort((a, b) => a.ev.rate - b.ev.rate)
                .map(x => x.p);
        case 'confuse':
            return [name, ...Object.keys(entry.confusable || {})];
        case 'solid': {
            const kids = (kgIndex.byName[name].node.children || []).map(c => c.name).filter(n => kgIndex.byName[n]);
            return [name, ...kids];
        }
        case 'next':
            return Object.keys(entry.followUps || {});
        default:
            return [name];
    }
}

// 分目的加练抽屉：目的区派生（diag→pre→confuse→solid→next，非空才显示；触发条件见 PRD 9.4.6）
function drillSectionsOf(name) {
    const node = kgIndex.byName[name].node;
    const m = masteryOf(node);
    const groups = groupsOf(name) || {
        diag: { students: [], reason: '' }, pre: { students: [], reason: '' },
        solid: { students: [], reason: '' }, next: { students: [], reason: '' }
    };
    const entry = kgEntryOf(name);
    const confKeys = Object.keys(entry.confusable || {});
    const confPairs = kgBuildConfusions().filter(c => c.a === name || c.b === name);

    const targetEv = evidenceStateOf(name);
    const secs = [];
    const diagScope = drillSecScope(name, 'diag');
    const preScope = drillSecScope(name, 'pre');
    const nextScope = drillSecScope(name, 'next');
    const canGroup = targetEv.state === 'period' && m < 80;
    if (canGroup && groups.diag.students.length && diagScope.length) {
        secs.push({ key: 'diag', students: groups.diag.students, basis: groups.diag.reason, scopeKps: diagScope });
    }
    if (canGroup && groups.pre.students.length && preScope.length) {
        secs.push({ key: 'pre', students: groups.pre.students, basis: groups.pre.reason, scopeKps: preScope });
    }
    if (targetEv.state !== 'unlearned' && confKeys.length) {
        const pairTxt = confPairs.length
            ? `；${confPairs.length} 个易混对按双端得分率需优先辨析`
            : '；双端得分率未形成优先辨析条件，仅作预防性辨析';
        secs.push({ key: 'confuse', students: null, scope: 'class', basis: `教研标注易混淆：${confKeys.join('、')}${pairTxt}；成对对比替代无效刷题`, scopeKps: drillSecScope(name, 'confuse') });
    }
    if (canGroup && groups.solid.students.length) {
        secs.push({ key: 'solid', students: groups.solid.students, basis: `${groups.solid.reason}；目标班级周期汇总 ${Math.round(m)}% <80%`, scopeKps: drillSecScope(name, 'solid') });
    }
    if (targetEv.state === 'period' && groups.next.students.length && nextScope.length) {
        secs.push({
            key: 'next', students: groups.next.students, basis: groups.next.reason,
            warn: m < 80 ? `目标班级周期汇总 ${Math.round(m)}% <80%，名单学生可先行，班级整体先完成同点巩固` : '',
            scopeKps: nextScope
        });
    }
    return { secs, m, groups };
}

// 布置名单：仅名单学生 → chips；全班关注 → 统一文案（概念辨析无学生粒度名单，固定全班）
function drillRosterHtml(sec, scope) {
    if (!sec.students) return '<div class="drill-roster all"><i class="fas fa-users"></i> 全班关注</div>';
    if (scope === 'class') return '<div class="drill-roster all"><i class="fas fa-users"></i> 全班关注（名单学生重点讲解）</div>';
    return `<div class="drill-roster">${sec.students.map(s => `<span class="rd-chip">${escapeHTML(s)}</span>`).join('')}</div>`;
}

function drillSectionHtml(sec) {
    const md = DRILL_PURPOSE_META[sec.key];
    const scope = drillState.scopes[sec.key] || sec.scope || 'list';
    const cnt = sec.students ? sec.students.length : null;
    const warnHtml = sec.warn ? `<div class="drill-warn"><i class="fas fa-triangle-exclamation"></i>${escapeHTML(sec.warn)}</div>` : '';
    const focus = sec.scopeKps && sec.scopeKps.length ? sec.scopeKps.join('、') : '按课堂诊断结果确定';
    return `<div class="drill-sec" data-act="${sec.key}">
        <div class="drill-sec-hd">
            <span class="drill-sec-tag" style="background:${md.color}">${md.label}</span>
        </div>
        <div class="drill-sec-desc">${escapeHTML(md.desc)}</div>
        ${cnt !== null ? `<div class="drill-scope">
            <label><input type="radio" name="scope_${sec.key}" value="list" ${scope === 'list' ? 'checked' : ''}> 仅名单学生 ${cnt} 人</label>
            <label><input type="radio" name="scope_${sec.key}" value="class" ${scope === 'class' ? 'checked' : ''}> 全班关注</label>
        </div>` : ''}
        ${drillRosterHtml(sec, scope)}
        ${warnHtml}
        <div class="drill-basis">关注范围：${escapeHTML(focus)}</div>
        <div class="drill-basis">依据：${escapeHTML(sec.basis)}</div>
    </div>`;
}

// 效果验证区：// 复测区：存在任一补练类目的时自动附带，开关可控（关闭仅不纳入计数与导出）
function drillRetestHtml(secs) {
    if (!secs.length) return '';
    const md = DRILL_PURPOSE_META.retest;
    return `<div class="drill-sec drill-sec-retest ${drillState.retest ? '' : 'off'}" data-act="retest">
        <div class="drill-sec-hd">
            <span class="drill-sec-tag" style="background:${md.color}">${md.label}</span>
            <label class="drill-toggle"><input type="checkbox" id="drillRetestChk" ${drillState.retest ? 'checked' : ''}> 附带效果验证建议</label>
        </div>
        <div class="drill-sec-desc">${escapeHTML(md.desc)}</div>
        <div class="drill-basis">原题订正只记订正完成，不直接计为掌握；须结合后续表现再次确认。</div>
    </div>`;
}

// 分组教学建议抽屉内容：// 分目的加练抽屉内容：头部 → 目的区 → 复测区 → 汇总计数
function renderDrillBody(name) {
    const body = document.getElementById('drillBody');
    if (!body) return;
    const info = kgIndex.byName[name];
    const node = info.node;
    const m = masteryOf(node);
    const st = statusOf(m);
    const ev = evidenceStateOf(name);
    const { secs } = drillSectionsOf(name);
    if (!secs.length) {
        body.innerHTML = `<div class="drill-empty"><i class="fas fa-circle-info"></i>当前没有满足生成规则的教学建议<br><em>仅在关系、作答证据、建议对象与关注范围同时满足对应条件时显示</em></div>`;
        updateDrillSummary([]);
        return;
    }
    const ownRate = ev.state === 'period'
        ? `<b style="color:${st.color}">${m.toFixed(1)}%</b>（周期内 ${ev.count} 场汇总）`
        : (ev.state === 'history'
            ? `<b style="color:${st.color}">${ev.rate}%</b>（历史证据 · ${escapeHTML(ev.source)}）`
            : '<b>—</b>（暂无周期证据）');
    body.innerHTML = `
        <div class="rd-head">
            <div class="rd-head-top">
                <span class="rd-level">${['', '一级', '二级', '三级'][node.level]}知识点</span>
                ${evBadgeHtml(ev)}
            </div>
            <h3 class="rd-title">${escapeHTML(name)} · 分组教学建议</h3>
            <div class="rd-path">${escapeHTML(info.path)}</div>
            <div class="rd-stats">
                <span>周期汇总 ${ownRate}</span>
                <span>档位 <b>${st.name}</b></span>
                <span>未掌握 <b>${node.unmasteredCount || 0}</b> 人</span>
            </div>
            <div class="rd-agg-tip">本页仅输出教学动作、关注范围、建议对象与判定依据，不包含题目内容。</div>
        </div>
        ${secs.map(sec => drillSectionHtml(sec)).join('')}
        ${drillRetestHtml(secs)}
        <div class="drill-summary" id="drillSummary"></div>`;
    bindDrillBodyEvents(secs);
    updateDrillSummary(secs);
}

// 抽屉内交互：// 抽屉内交互：布置范围切换（局部更新名单，不动滚动位置）/ 复测开关（联动计数）
function bindDrillBodyEvents(secs) {
    const body = document.getElementById('drillBody');
    if (!body) return;
    body.querySelectorAll('.drill-scope input[type="radio"]').forEach(radio => {
        radio.onchange = () => {
            const key = radio.name.replace('scope_', '');
            drillState.scopes[key] = radio.value;
            const sec = secs.find(s => s.key === key);
            const box = radio.closest('.drill-sec').querySelector('.drill-roster');
            if (box && sec) box.outerHTML = drillRosterHtml(sec, radio.value);
        };
    });
    const chk = document.getElementById('drillRetestChk');
    if (chk) chk.onchange = () => {
        drillState.retest = chk.checked;
        chk.closest('.drill-sec-retest')?.classList.toggle('off', !chk.checked);
        updateDrillSummary(secs);
    };
}

// 底部摘要：仅汇总建议类别，不输出题量或组卷信息
function updateDrillSummary(secs) {
    const el = document.getElementById('drillSummary');
    if (!el) return;
    if (!secs || !secs.length) {
        el.classList.add('empty');
        el.innerText = '暂无需分组干预的教学建议';
        return;
    }
    el.classList.remove('empty');
    el.innerHTML = `共 <b>${secs.length}</b> 类教学建议${drillState.retest ? ' · 含效果验证' : ''}`;
}

function openDrillDrawer(name, purposeKey) {
    if (!name || !kgIndex.byName[name]) return;
    closeRelDiagDrawer();   // 两抽屉互斥
    drillTarget = name;
    renderDrillBody(name);
    const overlay = document.getElementById('drillOverlay');
    const drawer = document.getElementById('drillDrawer');
    if (overlay && drawer) {
        overlay.classList.add('open');
        drawer.classList.add('open');
        document.getElementById('drillBody').scrollTop = 0;
    }
    // 从关联诊断前序 / 分组快捷按钮进入时，定位并高亮对应目的区
    if (purposeKey) {
        setTimeout(() => {
            const sec = document.querySelector(`#drillBody .drill-sec[data-act="${purposeKey}"]`);
            if (sec) {
                sec.scrollIntoView({ block: 'center', behavior: 'smooth' });
                sec.classList.add('rd-focus');
                setTimeout(() => sec.classList.remove('rd-focus'), 2400);
            }
        }, 280);
    }
}

function closeDrillDrawer() {
    const overlay = document.getElementById('drillOverlay');
    const drawer = document.getElementById('drillDrawer');
    if (overlay) overlay.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
}

// 导出分组教学建议 CSV（不包含题量、题型、难度或题目内容）
function exportDrillAdvice() {
    if (!drillTarget || !kgIndex.byName[drillTarget]) return;
    const { secs } = drillSectionsOf(drillTarget);
    if (!secs.length) return;
    const verifyNote = drillState.retest ? '结合后续课堂反馈或既有任务验证掌握情况' : '';
    const rows = [['教学动作', '目标知识点', '关注范围', '建议对象', '学生名单', '判定依据', '效果验证']];
    secs.forEach(sec => {
        const md = DRILL_PURPOSE_META[sec.key];
        const scope = drillState.scopes[sec.key] || sec.scope || 'list';
        const focus = sec.scopeKps && sec.scopeKps.length ? sec.scopeKps.join('、') : '按课堂诊断结果确定';
        rows.push([
            md.label, drillTarget, focus,
            scope === 'class' ? '全班关注' : '仅名单学生',
            sec.students ? sec.students.join('、') : '全班',
            sec.basis, verifyNote
        ]);
    });
    downloadCSV(`学科学情_分组教学建议_${drillTarget}.csv`, rows);
}

// 复制纯文本建议摘要// 复制纯文本建议摘要（剪贴板 API，失败降级 execCommand）
function copyDrillAdvice(btn) {
    if (!drillTarget || !kgIndex.byName[drillTarget]) return;
    const { secs, m } = drillSectionsOf(drillTarget);
    if (!secs.length) return;
    const lines = [`【${drillTarget} · 分组教学建议】周期汇总 ${m.toFixed(1)}%`];
    secs.forEach(sec => {
        const md = DRILL_PURPOSE_META[sec.key];
        const scope = drillState.scopes[sec.key] || sec.scope || 'list';
        const roster = sec.students
            ? (scope === 'list' ? `名单 ${sec.students.length} 人：${sec.students.join('、')}` : '全班关注（名单学生重点讲解）')
            : '全班关注';
        const focus = sec.scopeKps && sec.scopeKps.length ? sec.scopeKps.join('、') : '按课堂诊断结果确定';
        lines.push(`· ${md.label}｜关注范围：${focus}｜${roster}`);
        lines.push(`  教学建议：${md.desc}`);
        lines.push(`  依据：${sec.basis}`);
        if (sec.warn) lines.push(`  提示：${sec.warn}`);
    });
    if (drillState.retest) lines.push('· 效果验证｜结合后续课堂反馈或既有任务确认掌握情况');
    const text = lines.join('\n');
    const done = () => {
        if (!btn) return;
        const old = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> 已复制';
        setTimeout(() => { btn.innerHTML = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
        fallbackCopy(text, done);
    }
}

function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* 原型环境忽略 */ }
    document.body.removeChild(ta);
}

/* ---------------- 详情视图 ---------------- */

function openDetails(name) {
    El.detailsView.classList.add('show');
    currentDetailType = 'all';
    document.querySelectorAll('#detailsTypeFilter span').forEach(s => s.classList.toggle('active', s.dataset.type === 'all'));
    renderDetailsSidebar(name);
}
window.openDetails = openDetails;

function renderDetailsSidebar(initialActiveName) {
    const list = currentTree().children || [];
    El.detailsSidebarList.innerHTML = '';
    El.detailsSidebarLabel.innerText = dimensionLabel();

    list.forEach((node, index) => {
        const mastery = masteryOf(node);
        const icon = iconOf(1);
        const isActive = initialActiveName ? node.name === initialActiveName : index === 0;
        const div = document.createElement('div');
        div.className = `details-sidebar-item ${isActive ? 'active' : ''}`;
        div.dataset.name = node.name;
        div.innerHTML = `
            <div class="sidebar-item-left">
                <span class="tree-node-icon ${icon.c}" style="transform: scale(0.85);">${icon.t}</span>
                <span>${escapeHTML(node.name)}</span>
            </div>
            <span style="font-weight: 700; flex-shrink:0; color:${statusOf(mastery).color}">${formatRate(mastery)}</span>
        `;
        div.onclick = () => {
            El.detailsSidebarList.querySelectorAll('.details-sidebar-item').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            selectDetailItem(node);
        };
        El.detailsSidebarList.appendChild(div);
    });

    const active = list.find(n => n.name === initialActiveName) || list[0];
    if (active) selectDetailItem(active);
}

function selectDetailItem(node) {
    currentDetailItem = node;
    renderDetailsTable(node);
    if (document.getElementById('btnDetailsChart').classList.contains('active')) {
        renderDetailsChart(node);
        myDetailsChart?.resize();
    }
}

function detailRowsOf(name) {
    return detailSource()[name] || [];
}

function renderDetailsTable(node) {
    const all = detailRowsOf(node.name);
    const list = currentDetailType === 'all' ? all : all.filter(t => t.type === currentDetailType);

    El.detailsTableBody.innerHTML = list.length
        ? list.map(t => `<tr>
            <td style="text-align:left;">${escapeHTML(t.name)}</td>
            <td>${t.qno || '--'}</td>
            <td style="color:${statusOf(t.rate).color}; font-weight:700;">${t.rate}%</td>
            <td>${t.gradeRate}%</td>
            <td><span class="action-link" style="justify-content:center;" onclick="window.openReviewPage('${t.name}', '${t.type === 'exam' ? '试卷讲评页' : '作业讲评页'}')" title="跳转至该次${t.type === 'exam' ? '考试' : '作业'}讲评页（原型演示）">查看详情</span></td>
        </tr>`).join('')
        : `<tr><td colspan="5" style="padding: 40px; color: var(--text-muted);">暂无数据</td></tr>`;
}

// XK-11 操作列：行内「查看详情」→ 跳转该次作业 / 考试的讲评页
// 原型阶段仅 toast 提示；真实接入后按任务名路由至讲评模块（对接口径同「选题与布置由题库 / 讲评页承接」）
function openReviewPage(taskName, pageLabel) {
    mainToast(`已跳转至${pageLabel}：${taskName}（原型演示，待接入讲评模块）`);
}
window.openReviewPage = openReviewPage;

function renderDetailsChart(node) {
    if (!window.echarts) {
        setTimeout(() => renderDetailsChart(node), 500);
        return;
    }
    if (!myDetailsChart) myDetailsChart = echarts.getInstanceByDom(El.detailsChartContainer) || echarts.init(El.detailsChartContainer);

    const all = detailRowsOf(node.name);
    const list = currentDetailType === 'all' ? all : all.filter(t => t.type === currentDetailType);

    if (!list.length) {
        myDetailsChart.clear();
        myDetailsChart.setOption({
            title: { text: '暂无趋势数据', left: 'center', top: 'middle', textStyle: { color: '#94a3b8', fontSize: 14, fontWeight: 'normal' } }
        });
        return;
    }

    const names = list.map(t => t.name);
    myDetailsChart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['班级得分率', '年级得分率'], top: 0 },
        grid: { left: 60, right: 40, top: 48, bottom: 72 },
        xAxis: {
            type: 'category',
            data: names,
            axisLabel: {
                interval: 0,
                rotate: names.length > 2 ? 15 : 0,
                formatter: (v) => v.length > 10 ? v.slice(0, 10) + '…' : v
            }
        },
        yAxis: { type: 'value', max: 100, name: '得分率(%)' },
        series: [
            {
                name: '班级得分率', type: 'line', data: list.map(t => t.rate), smooth: true,
                lineStyle: { width: 3 }, itemStyle: { color: '#3b82f6' },
                areaStyle: { color: 'rgba(59, 130, 246, 0.08)' }
            },
            {
                name: '年级得分率', type: 'line', data: list.map(t => t.gradeRate), smooth: true,
                lineStyle: { width: 2, type: 'dashed' }, itemStyle: { color: '#94a3b8' }
            }
        ]
    }, true);
    myDetailsChart.resize();
}

/* ---------------- 弹窗：学情来源 ---------------- */

// 两栏合并的任务集与配额：上限对「作业 + 考试」总数生效
function sourceItems() {
    return ModalData.assignments.concat(ModalData.exams);
}
function sourceSelectedCount() {
    return sourceItems().filter(i => i.checked).length;
}
function sourceQuotaLeft() {
    return Math.max(0, SOURCE_MAX_SELECT - sourceSelectedCount());
}

// 栏头全选的两段式意图：配额截断后栏头仍是半选态，若不记录意图，第二次点击又会走「全选」并再次被拦下，
// 栏头就永远卡在半选、整栏取消无从下手。故约定：第一次点击 = 全选（按配额补入最近若干份），
// 被截断后紧接着的第二次点击 = 清空本栏；任何单行勾选变化或一键恢复都会清掉该意图。
const sourceAllIntent = { assign: false, exam: false };

// 默认 / 一键恢复：按日期从新到旧选中前 SOURCE_MAX_SELECT 份，其余全部取消
function applyRecentSourceDefault() {
    const all = sourceItems();
    all.forEach(i => { i.checked = false; });
    all.slice().sort(sourceDateDesc).slice(0, SOURCE_MAX_SELECT).forEach(i => { i.checked = true; });
    sourceAllIntent.assign = false;
    sourceAllIntent.exam = false;
}

// 配额回显（轻量化）：标题旁小字上限说明 + 底栏内联剩余/已达上限徽章；勾选被拦下时抖动底栏回显
function updateSourceQuota() {
    const total = sourceSelectedCount();
    const left = SOURCE_MAX_SELECT - total;
    const state = document.getElementById('sourceQuotaState');
    const echo = document.getElementById('sourceScopeEcho');
    const note = document.getElementById('sourceCapNote');
    if (state) {
        state.textContent = left === 0 ? '已达上限' : `还可再选 ${left} 份`;
        state.className = 'modal-scope-state' + (left === 0 ? ' is-full' : (left <= 3 ? ' is-near' : ''));
    }
    if (echo) echo.classList.toggle('is-full', left === 0);
    if (note) note.classList.toggle('is-full', left === 0);
    // 栏头全选框：悬停说明全选同样受配额约束；已截断时说明第二次点击是清空本栏
    [[El.checkAllAssignments, 'assign'], [El.checkAllExams, 'exam']].forEach(([cb, key]) => {
        if (!cb) return;
        cb.title = sourceAllIntent[key]
            ? `全选已被 ${SOURCE_MAX_SELECT} 份上限截断，再次点击栏头可清空本栏勾选`
            : (left === 0
                ? `已达 ${SOURCE_MAX_SELECT} 份上限，需先取消已选项才能继续勾选`
                : `全选本栏（受 ${SOURCE_MAX_SELECT} 份总上限约束，剩余配额 ${left} 份，超出部分只补入最近的若干份）`);
    });
}

let sourceQuotaFlashTimer = null;
function flashSourceQuota() {
    const echo = document.getElementById('sourceScopeEcho');
    if (!echo) return;
    echo.classList.remove('flash');
    void echo.offsetWidth;   // 强制重排，保证连续拦截时动画能重新播放
    echo.classList.add('flash');
    clearTimeout(sourceQuotaFlashTimer);
    sourceQuotaFlashTimer = setTimeout(() => echo.classList.remove('flash'), 600);
}

function renderModalList() {
    renderSourceColumn(ModalData.assignments, El.modalAssignList, El.checkAllAssignments, El.assignEmpty, 'assign');
    renderSourceColumn(ModalData.exams, El.modalExamList, El.checkAllExams, El.examEmpty, 'exam');
    updateSourceCounts();
    updateSourceQuota();
    syncScopeEcho();   // 勾选变化即时同步弹窗底栏与外部胶囊的已选份数
}

function renderSourceColumn(list, container, checkAll, emptyEl, key) {
    if (!container) return;
    if (list.length === 0) {
        container.innerHTML = '';
        checkAll.checked = false;
        checkAll.indeterminate = false;
        emptyEl.style.display = 'flex';
        return;
    }
    emptyEl.style.display = 'none';
    const checkedN = list.filter(i => i.checked).length;
    checkAll.checked = checkedN === list.length;
    checkAll.indeterminate = checkedN > 0 && checkedN < list.length;

    // 配额用尽后，未选项置灰并给出悬停原因；仍可点击，点击时由 onchange 拦下并提示
    const full = sourceQuotaLeft() === 0;
    container.innerHTML = list.map(item => {
        const capped = full && !item.checked;
        return `
        <label class="check-item${capped ? ' is-capped' : ''}"${capped ? ` title="已达 ${SOURCE_MAX_SELECT} 份上限，请先取消部分已选项"` : ''}>
            <input type="checkbox" class="modal-item-checkbox" data-id="${item.id}" ${item.checked ? 'checked' : ''}>
            <i class="fas fa-folder"></i>
            <span title="${escapeHTML(item.name)}">${escapeHTML(item.name)}</span>
            ${item.date ? `<span class="item-date">${item.date}</span>` : ''}
        </label>`;
    }).join('');

    container.querySelectorAll('.modal-item-checkbox').forEach(cb => {
        cb.onchange = (e) => {
            const item = list.find(i => i.id === e.target.dataset.id);
            if (!item) return;
            // 超上限：回滚勾选态，不写入数据，并给出明确原因与下一步动作
            if (e.target.checked && sourceQuotaLeft() === 0) {
                e.target.checked = false;
                flashSourceQuota();
                mainToast(`最多同时统计 ${SOURCE_MAX_SELECT} 份（作业 + 考试合计），请先取消部分已选项`);
                return;
            }
            sourceAllIntent[key] = false;   // 手动改过单行，栏头回到「第一次点击 = 全选」
            item.checked = e.target.checked;
            renderModalList();
        };
    });
}

// 栏头全选：取消不受限；勾选时只把剩余配额按日期从新到旧补入本栏，超出部分明确告知；
// 被截断后的下一次点击视为「清空本栏」，保证配额用尽时整栏取消仍然可达
function checkAllSourceColumn(list, on, key) {
    if (!on) {
        sourceAllIntent[key] = false;
        list.forEach(i => { i.checked = false; });
        renderModalList();
        return;
    }
    if (sourceAllIntent[key]) {
        sourceAllIntent[key] = false;
        const cleared = list.filter(i => i.checked).length;
        list.forEach(i => { i.checked = false; });
        renderModalList();
        mainToast(`已清空本栏 ${cleared} 份勾选，腾出的配额可换入其他任务`);
        return;
    }
    const hadChecked = list.filter(i => i.checked).length;
    let left = sourceQuotaLeft();
    const pending = list.filter(i => !i.checked).slice().sort(sourceDateDesc);
    let added = 0;
    pending.forEach(i => {
        if (left <= 0) return;
        i.checked = true;
        left--;
        added++;
    });
    // 本栏一份都没选上时不进入「再点清空」态（清空 0 份无意义），只提示配额已满
    sourceAllIntent[key] = added < pending.length && (hadChecked + added) > 0;
    renderModalList();
    if (added < pending.length) {
        flashSourceQuota();
        const tail = sourceAllIntent[key] ? '；再次点击栏头可清空本栏' : '';
        mainToast((added
            ? `已达 ${SOURCE_MAX_SELECT} 份上限，本栏仅补入最近 ${added} 份，其余 ${pending.length - added} 份未选`
            : `已达 ${SOURCE_MAX_SELECT} 份上限，请先取消部分已选项再全选本栏`) + tail);
    }
}

function updateSourceCounts() {
    const aChecked = ModalData.assignments.filter(i => i.checked).length;
    const eChecked = ModalData.exams.filter(i => i.checked).length;
    const elA = document.getElementById('labelAssignCount');
    const elE = document.getElementById('labelExamCount');
    if (elA) elA.innerText = `(${aChecked}/${ModalData.assignments.length})`;
    if (elE) elE.innerText = `(${eChecked}/${ModalData.exams.length})`;
}

// ISO 自然周解析：'2026-W38' → { year:2026, week:38, monday, sunday, start:'09-14', end:'09-20' }
// 周一=1 … 周日=7；周口径回显与弹窗周选择器右侧的起止日期提示共用这一份算法，避免两处各算一遍算出不同日期
function isoWeekRange(value) {
    const m = /^(\d{4})-W(\d{1,2})$/.exec(value || '');
    if (!m) return null;
    const jan4 = new Date(Number(m[1]), 0, 4);
    const day = jan4.getDay() || 7;
    const monday = new Date(jan4);
    monday.setDate(jan4.getDate() - (day - 1) + (Number(m[2]) - 1) * 7);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const fmt = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { year: Number(m[1]), week: Number(m[2]), monday, sunday, start: fmt(monday), end: fmt(sunday) };
}

// 时间范围回显文案：按当前激活档位与对应日期控件生成（弹窗内设定 → 外部胶囊同源回显）
function timeScopeText() {
    const active = document.querySelector('#timeSegment .segment-btn.active');
    const seg = active ? active.textContent.trim() : '月';
    const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
    if (seg === '学年') return val('yearPickSelect') || '—';
    if (seg === '月') {
        const m = val('monthPickInput');
        if (!m) return '—';
        const parts = m.split('-');
        return `${parts[0]}年${Number(parts[1])}月`;
    }
    if (seg === '周') {
        // 周口径回显只给「年 + 第 x 周 + 起始日期」：结束日由自然周隐含（周一 ~ 周日共 7 天），
        // 完整起止区间仍显示在弹窗周选择器右侧的 .week-hint 里
        const wk = isoWeekRange(val('weekPickInput'));
        return wk ? `${wk.year}年第${wk.week}周（${wk.start}）` : '—';
    }
    const s = val('customDateStart'), e = val('customDateEnd');
    return s && e ? `${s} ~ ${e}` : '—';
}

// 回显同步：筛选栏胶囊（时间范围 · 已选 N 份）与弹窗底栏已选份数，两处同读一份口径
function syncScopeEcho() {
    const total = ModalData.assignments.filter(a => a.checked).length + ModalData.exams.filter(e => e.checked).length;
    const range = timeScopeText();
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    set('filterRangeText', range);
    set('filterCountText', `已选 ${total} 份`);
    set('modalCountEcho', `已选 ${total} / ${SOURCE_MAX_SELECT} 份`);
    if (El.filterCount) El.filterCount.title = `统计范围 ${range} · 已选 ${total} / ${SOURCE_MAX_SELECT} 份（作业 + 考试合计上限 ${SOURCE_MAX_SELECT} 份，点击设置时间范围与学情来源）`;
}

function updateFilterCount() {
    syncScopeEcho();
}

/* ---------------- 筛选栏：年级/班级二级菜单 ---------------- */

function updateCascadeValue() {
    El.cascadeValue.textContent = cascadeState.class === '全部班级'
        ? `${cascadeState.grade}·全部班级`
        : `${cascadeState.grade}${cascadeState.class}`;
}

// 摘要卡显隐：一期隐藏卡4 班级平均得分率 / 卡6 年级平均得分率（结构与写值逻辑保留，恢复时删掉本函数体内两行）
// 原设计随班级筛选联动：选中具体班级 → 班级/年级双卡并列；「全部班级」→ 无单一班级口径，仅年级卡
function syncSummaryCards() {
    if (El.cardSummary4) El.cardSummary4.hidden = true;
    if (El.cardSummary6) El.cardSummary6.hidden = true;
}

function renderCascadeClasses() {
    const classes = gradeClassData[browseGrade] || [];
    const isSelectedGrade = browseGrade === cascadeState.grade;
    El.cascadeClasses.innerHTML = classes.map(c => `
        <li data-class="${c}" class="${isSelectedGrade && c === cascadeState.class ? 'active' : ''}">${c}</li>
    `).join('');
    El.cascadeClasses.querySelectorAll('li').forEach(li => {
        li.onclick = (e) => {
            e.stopPropagation();
            cascadeState.grade = browseGrade;
            cascadeState.class = li.dataset.class;
            updateCascadeValue();
            renderCascadeClasses();
            syncSummaryCards();   // 班级卡显隐联动（年级切换不影响 class，无需处理）
            El.gradeClassCascade.classList.remove('open');
        };
    });
}

function initCascadeMenu() {
    El.cascadeGrades.querySelectorAll('li').forEach(li => {
        li.classList.toggle('active', li.dataset.grade === browseGrade);
        li.onclick = (e) => {
            e.stopPropagation();
            browseGrade = li.dataset.grade;
            El.cascadeGrades.querySelectorAll('li').forEach(x => x.classList.remove('active'));
            li.classList.add('active');
            renderCascadeClasses();
        };
    });
    renderCascadeClasses();
    updateCascadeValue();
}

/* ---------------- 弹窗：掌握程度 ---------------- */

/* 姓名脱敏：姓 + 中间字星号（每字一个 *）+ 名末字 +（账号后四位）
 * 两字姓名：张伟 / T10032 → 张*（0032）（中间字为零时固定给一个 *，避免完全裸露）
 * 三字姓名：王建国 / T10088 → 王*国（0088）；四字：欧阳建国 → 欧**国
 * 单字姓名按两字规则处理（李 → 李*）；账号后四位是对同性同名、同掩码的最终区分手段 */
function desensitizeName(name, account) {
    const s = String(name || '').trim();
    const rawAcc = String(account || '').trim();
    const tail = rawAcc.length >= 4 ? rawAcc.slice(-4) : rawAcc.padStart(4, '0');
    if (!s) return `（${tail}）`;
    if (s.length === 1) return `${s}*（${tail}）`;
    if (s.length === 2) return `${s.charAt(0)}*（${tail}）`;
    return `${s.charAt(0)}${'*'.repeat(s.length - 2)}${s.charAt(s.length - 1)}（${tail}）`;
}

function currentRoleInfo() {
    return AUTH_ROLES[currentRoleKey] || AUTH_ROLES.teacher;
}

// 写权限：仅学科组长及以上（学科组长 / 教研主任）
function canEditMastery() {
    return !!currentRoleInfo().canEdit;
}

// 保存时间：yyyy-MM-dd HH:mm（本地时区）
function nowStamp() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

// 最后一次保存留痕：时间 + 脱敏操作人 + 操作时角色
function renderMasteryAudit() {
    const t = document.getElementById('masteryAuditTime');
    const u = document.getElementById('masteryAuditUser');
    if (t) t.textContent = masteryState.time || '—';
    if (u) u.textContent = `${desensitizeName(masteryState.operator, masteryState.account)} · ${masteryState.role}`;
}

/* 权限态同步：入口胶囊（图标 / 文案）+ 弹窗（提示条 / 单选禁用 / 按钮）
 * 只读角色仍可打开弹窗查看当前档位，但无法修改确认 */
function syncMasteryPermissionUI() {
    const role = currentRoleInfo();
    const editable = role.canEdit;

    const btn = document.getElementById('btnMasterySetup');
    if (btn) {
        btn.classList.toggle('is-readonly', !editable);
        btn.title = editable
            ? `当前角色：${role.label} · 可修改掌握程度档位（全校共用）`
            : `当前角色：${role.label}（只读） · 仅学科组长及以上可修改，如需调整请联系学科组长`;
        const icon = document.getElementById('masterySetupIcon');
        if (icon) icon.className = editable ? 'fas fa-cog' : 'fas fa-lock';
        const text = document.getElementById('masterySetupText');
        if (text) text.textContent = editable ? '设置掌握程度' : '查看掌握程度';
            }

    // 弹窗内权限说明条已取消：只读态不再用文案说明，改由「控件禁用 + 隐藏提交按钮」表达
    // 留痕条右侧提示：只读时改为权限引导
    const auditTip = document.getElementById('masteryAuditTip');
    if (auditTip) {
        auditTip.textContent = editable ? '修改将同步全体教师' : '如需调整请联系学科组长';
    }

    const panel = document.getElementById('masterySetupPanel');
    if (panel) panel.classList.toggle('is-readonly', !editable);
    document.querySelectorAll('input[name="masteryLevel"]').forEach(r => { r.disabled = !editable; });

    const confirmBtn = document.getElementById('btnConfirmMastery');
    if (confirmBtn) {
        confirmBtn.disabled = !editable;
        confirmBtn.title = editable ? '' : '当前角色无修改权限';
    }
    // 只读态不渲染取消 / 确认（CSS 隐藏），无需改文案，关闭统一走右上角 ×
}

function renderMasteryLevels(count) {
    const config = MASTERY_PRESETS[count] || MASTERY_PRESETS[3];
    El.masteryLevelContainer.innerHTML = config.map((c, i) => {
        const isLast = i === config.length - 1;
        return `
            <div class="level-config-item">
                <span class="level-name">${c.name}：</span>
                <div class="range-input white">${c.min} %</div>
                <span class="range-symbol">${isLast ? '≤' : '<'}</span>
                <span class="range-text">得分率</span>
                <span class="range-symbol">≤</span>
                <div class="range-input">${c.max} %</div>
            </div>`;
    }).join('');
}

function openMasteryModal() {
    El.masteryModal.classList.add('show');
    // 快照当前版本：确认时与最新版本比对识别并发写入
    masteryModalBaseVersion = masteryState.version;
    // 回填【已生效】档位：上次未保存的选择不残留
    const activeCount = MASTERY_PRESETS[masteryState.levelCount] ? masteryState.levelCount : masteryLevelCount;
    document.querySelectorAll('input[name="masteryLevel"]').forEach(r => { r.checked = Number(r.value) === activeCount; });
    renderMasteryLevels(activeCount);
    renderMasteryAudit();
    hideMasteryConflict();
    syncMasteryPermissionUI();
}
function closeMasteryModal() {
    El.masteryModal.classList.remove('show');
    hideMasteryConflict();
}

/* 保存：统一入口（正常确认 / 冲突时确认覆盖 / 演示模拟他人保存共用）
 * 以最后一次保存为准——每次成功保存都把 version + 1 并覆写留痕 */
function applyMasterySave(levelCount, operator) {
    const who = operator || { name: currentRoleInfo().name, account: currentRoleInfo().account, role: currentRoleInfo().label };
    masteryLevelCount = levelCount;
    masteryLevels = MASTERY_PRESETS[masteryLevelCount].map(l => ({ ...l }));
    masteryState = {
        version: masteryState.version + 1,
        time: nowStamp(),
        operator: who.name,
        account: who.account,
        role: who.role,
        levelCount: masteryLevelCount
    };
    renderMasteryAudit();
    // 档位变更后主面板配色、状态与统计实时刷新
    refreshDashboard();
}

// 冲突提示：打开弹窗后配置已被他人保存（不再静默覆盖）
function showMasteryConflict() {
    const bar = document.getElementById('masteryConflictBar');
    const txt = document.getElementById('masteryConflictText');
    if (txt) {
        txt.textContent = `该设置已于 ${masteryState.time} 被 ${desensitizeName(masteryState.operator, masteryState.account)}·${masteryState.role} 保存为 ${masteryState.levelCount} 档。`;
    }
    if (bar) bar.classList.add('show');
    const confirmBtn = document.getElementById('btnConfirmMastery');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.title = '请先在冲突提示中选择处理方式';
    }
}

function hideMasteryConflict() {
    const bar = document.getElementById('masteryConflictBar');
    if (bar) bar.classList.remove('show');
    const confirmBtn = document.getElementById('btnConfirmMastery');
    if (confirmBtn) {
        confirmBtn.disabled = !canEditMastery();
        confirmBtn.title = canEditMastery() ? '' : '当前角色无修改权限';
    }
}

function confirmMastery() {
    // 权限护栏：只读角色即使程序绕过按钮也不写档位（纯查看后关闭）
    if (!canEditMastery()) {
        closeMasteryModal();
        return;
    }
    // 并发护栏：打开弹窗后配置被他人保存 → 先提示，由用户决定覆盖或采用最新
    if (masteryState.version !== masteryModalBaseVersion) {
        showMasteryConflict();
        return;
    }
    const checked = document.querySelector('input[name="masteryLevel"]:checked');
    applyMasterySave(Number(checked ? checked.value : masteryLevelCount));
    closeMasteryModal();
}

/* 原型演示：模拟另一位组长在当前用户打开弹窗期间保存档位
 * 真实系统由后端推送 / 轮询触发同一冲突判定，上线时直接删除本函数与 btnSimulatePeerSave */
function simulatePeerSave() {
    const peers = [
        { name: '王建国', account: 'T10088', role: '学科组长', levelCount: 4 },
        { name: '李静', account: 'U20017', role: '教研主任', levelCount: 3 }
    ];
    const peer = peers.filter(p => p.account !== currentRoleInfo().account)[0] || peers[0];
    applyMasterySave(peer.levelCount, peer);
}

/* ---------------- 数据导出 ---------------- */

// 当前维度 / 层级 / 统一目录过滤条件下的表格数据
function currentTableRows(mode) {
    const isAll = mode === 0;
    const flat = [];
    const shown = dirStateOf();
    const walk = (n) => {
        if (n.level > 0 && (isAll || n.level === mode)) flat.push(n);
        // 范围开关（渲染层）：默认零覆盖一级模块整棵剔除、有覆盖模块内 none 节点剔除（kpScopeKeep）；勾选后全量
        if (n.children) n.children.filter(kpScopeKeep).forEach(walk);
    };
    // 渲染层过滤：目录中关闭的一级节点整棵子树不进表格；零覆盖模块由 kpScopeKeep 在入口剔除
    (currentTree().children || []).filter(c => shown[c.name] !== false && kpScopeKeep(c)).forEach(walk);
    return flat;
}

function downloadCSV(filename, rows) {
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function exportCurrentTable() {
    // 检测状态列与表格视图同口径：能力维度 '—'；模块行「已考x/y」；末级行四态文案；无本期证据的数值列置 —
    const rows = [['名称', '考察频次(次)', '班级得分率(%)', '年级得分率(%)', '得分率差值(%)', '班级未掌握人数', '掌握程度', '检测状态']];
    currentTableRows(currentTableMode).forEach(d => {
        const m = masteryOf(d);
        const grade = d.gradeMastery || 0;
        const ev = currentDimension === 'kp' ? evidenceStateOf(d.name) : null;
        const evState = ev ? ev.state : null;
        const noEv = evState === 'none' || evState === 'unlearned';
        const isHis = evState === 'history';
        const shownRate = isHis ? ev.rate : m;
        const noPeriod = noEv || isHis;
        let evText = '—';
        if (ev) {
            if (d.level === 1) {
                const c = kpModuleCoverage(d.name);
                evText = c.covered === 0 ? '本期未检测' : `已考${c.covered}/${c.total}`;
            } else if (evState === 'period') evText = '本期已检测';
            else if (isHis) evText = `历史证据（${ev.source || '周期外检测'}）`;
            else if (evState === 'none') evText = '本期未检测';
            else evText = '未学';
        }
        rows.push([
            d.name,
            noPeriod ? '—' : (d.freq || 10),
            noEv ? '—' : shownRate.toFixed(1),
            noPeriod ? '—' : grade,
            noPeriod ? '—' : (m - grade).toFixed(1),
            noPeriod ? '—' : (d.unmasteredCount || 0),
            noEv ? '—' : statusOf(shownRate).name,
            evText
        ]);
    });
    downloadCSV(`学科学情_${dimensionLabel()}明细.csv`, rows);
}

function exportDetailsTable() {
    if (!currentDetailItem) return;
    const all = detailRowsOf(currentDetailItem.name);
    const list = currentDetailType === 'all' ? all : all.filter(t => t.type === currentDetailType);
    const rows = [['作业考试名称', '对应题号', '班级得分率(%)', '年级得分率(%)']];
    list.forEach(t => rows.push([t.name, t.qno || '--', t.rate, t.gradeRate]));
    downloadCSV(`学科学情_${currentDetailItem.name}_作业考试明细.csv`, rows);
}

/* ---------------- 主页签切换：学情汇总 / 知识点分析 ---------------- */

// 学情汇总 / 知识点分析 = 选定学科后的两层下钻分析
function switchMainTab(tab) {
    if (!['summary', 'analysis'].includes(tab) || tab === currentMainTab) return;
    currentMainTab = tab;

    document.querySelectorAll('#subjectMainTabs .subject-main-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.mainTab === tab);
    });
    document.getElementById('summaryTabPanel').hidden = tab !== 'summary';
    document.getElementById('analysisTabPanel').hidden = tab !== 'analysis';
    updateDimGroupVisibility();   // 维度子导航随主页签展开 / 收起

    // 切页签回到顶部，避免停留在上一页签的滚动位置
    const body = document.querySelector('.content-body');
    if (body) body.scrollTop = 0;

    refreshActiveTabCharts();
}

// 恢复当前主页签内图表的尺寸（页签切换 / 学科学情视图重新显示后调用：
// 容器隐藏期间发生的 resize 会使 ECharts 图表尺寸失效）
function refreshActiveTabCharts() {
    if (currentMainTab === 'summary') {
        periodTrendChart ? periodTrendChart.resize() : initPeriodTrendChart();
    } else if (!analysisEmptyActive) {
        // 无知识点态下分析页签只渲染空态卡，不得在隐藏容器里画图
        myTreeChart ? myTreeChart.resize() : initTreeChart();
        causeStackChart ? causeStackChart.resize() : initCauseChart();
        kgRender();   // 力导向 / 放射布局依赖画布实际尺寸，整体重渲染
    }
    window.dispatchEvent(new Event('resize'));
}

/* ---------------- 视图切换 ---------------- */

function switchView(view) {
    currentView = view;
    document.getElementById('btnTree').classList.toggle('active', view === 'tree');
    document.getElementById('btnHeat').classList.toggle('active', view === 'heat');
    document.getElementById('btnTable').classList.toggle('active', view === 'table');
    document.getElementById('btnGraph').classList.toggle('active', view === 'graph');

    El.treeView.style.display = view === 'tree' ? 'block' : 'none';
    El.heatView.style.display = view === 'heat' ? 'block' : 'none';
    El.tableView.style.display = view === 'table' ? 'block' : 'none';
    document.getElementById('kgView').style.display = view === 'graph' ? 'block' : 'none';

    // 图谱专属控件（布局切换 / 适应画布 / 工具栏 / 详情面板）与三栏布局随视图切换
    document.getElementById('analysisSection').classList.toggle('graph-view', view === 'graph');
    El.analysisLayout.classList.toggle('view-graph', view === 'graph');
    // 目录数据源可能随视图变化（能力维度下图谱视图固定知识点模块）
    kgRenderModules();

    if (view === 'tree') {
        // 无条件重设 option：从其它视图切回时状态可能已变（如范围开关在图谱/表格视图勾选），
        // 仅 resize 会沿用旧数据；initTreeChart 幂等且带 panelVisible 门控
        initTreeChart();
        myTreeChart?.resize();
    } else if (view === 'heat') {
        renderHeatView();
    } else if (view === 'graph') {
        kgRender();   // 力导向 / 放射布局依赖画布实际尺寸，从隐藏恢复必须整体重渲染
    } else {
        renderTable(currentTableMode);
    }
    window.dispatchEvent(new Event('resize'));
}

function setChapterSidebarExpanded(expanded) {
    chapterSidebarExpanded = expanded;
    // 章节目录不再随维度隐藏：知识点 / 能力均为知识点类型，两个维度功能保持一致
    const visible = expanded;
    El.chapterSidebar.hidden = !visible;
    El.chapterToggle.hidden = false;
    El.chapterToggle.setAttribute('aria-expanded', String(visible));
    El.chapterToggle.setAttribute('aria-label', visible ? '收起章节目录' : '展开章节目录');
    El.chapterToggle.querySelector('span').textContent = visible ? '收起目录' : '展开目录';
    El.chapterToggle.querySelector('i').className = visible ? 'fas fa-outdent' : 'fas fa-indent';
    El.analysisLayout.classList.toggle('chapters-collapsed', !visible);

    // 等待布局更新后适配图表宽度，不刷新或修改分析数据。
    requestAnimationFrame(() => {
        if (currentView === 'tree') myTreeChart?.resize();
    });
}

/* ---------------- 页面级空态：无数据 E0 / 无知识点 E1（PRD XK-13） ----------------
   演示口径：教务配了数学 / 语文 / 英语三个学科，不存在「无学科」形态。
   数学有完整知识体系；语文有任务、有批改但题库未接入其知识体系 → 无知识点；
   英语本周期没有任何作业考试 → 无数据（它连学情来源里都是空的，所以任务池为 0 就是 E0）。
   空态收敛为三级，页面级只区分「无数据」与「无知识点」，两态共用同一套组件：
   同一张占位图 + 同一句主文案（一字不改）。 */
// 无知识点学科：有任务有批改，但题库没接入该学科的知识体系。
// 语文的 2 份任务写在 SUBJECT_SOURCE_POOLS（学情来源），此处只记「哪个学科没有知识体系」，不重复一份任务数据
const NO_KP_SUBJECTS = new Set(['语文']);

// 需要按原因变换的空态主文案（唯一出处）：页面任何位置不得另写一句「暂无数据」。
// E1（无知识点）的主文案写死在 #analysisEmptyTitle 上——卡内文案固定、不随原因变化，没必要过 JS：
// 它只有图 + 一句主文案两层，没有补充说明可填。
const EMPTY_TEXT = {
    nodata: '当前统计范围暂无数据'
};

// 演示挂钩：地址栏 #empty=nodata|nokp|cause 强制某一级空态，用于验收；去掉 hash 即恢复真实判定
function emptyDemoOverride() {
    const m = /(?:^|[#&])empty=(nodata|nokp|cause)(?:&|$)/.exec(location.hash || '');
    return m ? m[1] : null;
}

function currentSubjectValue() {
    const el = document.getElementById('subjectSelect');
    return el ? el.value : '数学';
}

// 知识点派生指标的统一门控：达标率 / 顽固薄弱 / 首要薄弱点都依赖知识点体系，
// 无知识点学科一律「—」。用于避免同一屏里卡片说没有、周期结论与任务清单却仍在点名知识点
function kpDataMissing() {
    return !!noKpReason(currentSubjectValue());
}

// 学科切换后知识点派生指标必须整块重算（KPI 卡 / 周期结论 / 任务清单三处同源，漏一处就自相矛盾）
function rerenderKpDerived() {
    renderPeriodInsights();
    renderPeriodKpis();
    renderPeriodTaskTable();
}
// 上次渲染时的「无知识点」状态：只在翻转时重算，避免每次切学科都全量重建周期概览
let lastKpEmptyState = false;

// 已勾选的任务份数：与筛选栏「已选：N 份」同一口径
function currentSourceTotal() {
    return ModalData.assignments.filter(a => a.checked).length
        + ModalData.exams.filter(e => e.checked).length;
}

// E0 无数据命中：① 当前学科本周期没有任何作业 / 考试（演示：英语）；② 有任务但学情来源已选 0 份
// 不看学科名，只看已经挂到 ModalData 上的任务池——学科切换时 bindSourcePool 已把它对齐过
function noDataReason() {
    if (emptyDemoOverride() === 'nodata') return 'demo';
    const pool = ModalData.assignments.length + ModalData.exams.length;
    if (pool === 0) return 'noTask';
    if (currentSourceTotal() === 0) return 'unchecked';
    return null;
}

// E1 无知识点命中：体系未接入 / 题目未关联知识点 —— 对使用者是同一件事：没有知识点数据
function noKpReason(subject) {
    if (emptyDemoOverride() === 'nokp') return 'demo';
    if (NO_KP_SUBJECTS.has(subject)) return 'offline';
    // 真实数据接入后：所选任务均无知识点挂接 → 'unlinked'（演示数据恒有挂接）
    return null;
}

// 无数据 E0 空态渲染：主文案写死在 HTML 上，此处只负责按原因决定要不要补一行说明与按钮。
// 说明与按钮只给教师能自己处置的那一种原因——「已取消全部勾选」可以自己勾回去；
//「本周期没有任务」（英语）无处可点，写了也只是复述主文案，故不写，与 E1 一致
function renderPageEmpty(reason) {
    const setText = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
    };
    setText('pageEmptyTitle', EMPTY_TEXT.nodata);

    let desc = '';
    let showReselect = false;
    if (reason === 'unchecked') {
        desc = '学情来源中已取消全部任务勾选，当前没有可分析的任务；重新选择后即可查看统计。';
        showReselect = true;
    }

    const descEl = document.getElementById('pageEmptyDesc');
    if (descEl) {
        descEl.textContent = desc;
        descEl.hidden = !desc;
    }
    // 「重新选择任务」只给能自助处置的情形（已选 0 份），其余原因不给无效动作
    const btn = document.getElementById('btnReselectTasks');
    if (btn) btn.hidden = !showReselect;
}

// 无知识点 E1 空态：卡内文案固定（图 + 「暂无知识点，请先设置」），不按原因换文案、不写补充说明——
// 体系未接入 / 题目未关联对教师是同一动作（先把知识点设置好），拆文案只会再次制造无效区分。
// 本函数只负责把两支原因归一后开关卡片，见 applySubjectView。
function applySubjectView(subject) {
    subject = subject || currentSubjectValue();
    const pageEmpty = document.getElementById('pageEmptySection');
    if (!pageEmpty) return;
    // 学情来源先对齐到该学科（数学 24 份 / 语文 2 份 / 英语 0 份），否则下面会用别的学科的任务数判定有无数据
    bindSourcePool(subject);
    syncScopeEcho();   // 筛选栏「已选 N 份」同步（切英语 → 已选 0 份）
    const tabs = document.getElementById('subjectMainTabs');
    const panels = ['summaryTabPanel', 'analysisTabPanel']
        .map(id => document.getElementById(id)).filter(Boolean);
    const analysisContent = document.getElementById('analysisContent');
    const analysisEmpty = document.getElementById('analysisEmptySection');

    // 判定顺序 E0 → E1，命中即停：无数据时连「无知识点」都无从谈起
    const e0 = noDataReason();
    if (e0) {
        // E0 无数据：学情汇总与知识点分析都无内容 → 主页签与全部分析面板整块让位（不叠加模块级空态）
        analysisEmptyActive = false;
        if (analysisContent) analysisContent.hidden = false;   // 复位，避免下次进入分析页签时仍被隐藏
        if (analysisEmpty) analysisEmpty.hidden = true;
        pageEmpty.hidden = false;
        if (tabs) tabs.style.display = 'none';
        panels.forEach(p => { p.hidden = true; });
        renderPageEmpty(e0);
        updateDimGroupVisibility();
        return;
    }
    pageEmpty.hidden = true;

    // E1 无知识点：只让「知识点分析」让位，「学情汇总」照常展示（有任务有批改就有汇总数据）
    const e1 = noKpReason(subject);
    analysisEmptyActive = !!e1;
    if (analysisContent) analysisContent.hidden = !!e1;
    if (analysisEmpty) analysisEmpty.hidden = !e1;

    if (tabs) tabs.style.display = '';
    const active = document.querySelector('.subject-main-tab.active');
    const key = active ? active.dataset.mainTab : 'summary';
    const targetId = key === 'analysis' ? 'analysisTabPanel' : 'summaryTabPanel';
    panels.forEach(p => { p.hidden = p.id !== targetId; });
    updateDimGroupVisibility();   // 无知识点时收起维度子导航（没有考核项可切）
    // 「有知识点 ↔ 无知识点」翻转：知识点派生指标重算（E0 不在此列——面板全隐藏，无需重算）
    if (analysisEmptyActive !== lastKpEmptyState) {
        lastKpEmptyState = analysisEmptyActive;
        rerenderKpDerived();
    }
    // 面板隐藏期间被 window resize 压成 0：必须补渲染当前页签图表（力导向 / 放射布局仅 resize 不够），
    // refreshActiveTabCharts 内部已广播一次 window resize，且已跳过无知识点时的分析图表
    if (typeof refreshActiveTabCharts === 'function') refreshActiveTabCharts();
}

/* ---------------- 事件绑定 ---------------- */

function bindEvents() {
    // 筛选栏 → 学情来源弹窗
    El.filterCount.onclick = () => {
        syncScopeEcho();
        El.filterModal.classList.add('show');
        renderModalList();
    };
    const closeFilterModal = () => El.filterModal.classList.remove('show');
    document.getElementById('closeModalIcon').onclick = closeFilterModal;
    document.getElementById('btnCancelModal').onclick = closeFilterModal;
    document.getElementById('btnConfirmModal').onclick = () => {
        updateFilterCount();
        closeFilterModal();
        // 勾选结果变化后重新判定页面级空态（已选 0 份 → 无数据 E0）
        applySubjectView();
    };

    // 两栏全选（受 20 份总配额约束：只补入最近的若干份，超出部分提示）
    El.checkAllAssignments.onchange = (e) => checkAllSourceColumn(ModalData.assignments, e.target.checked, 'assign');
    El.checkAllExams.onchange = (e) => checkAllSourceColumn(ModalData.exams, e.target.checked, 'exam');

    // 一键恢复默认口径：按日期从新到旧重选最近 20 份（覆盖当前勾选）
    const btnSourceRecent = document.getElementById('btnSourceRecent');
    if (btnSourceRecent) {
        btnSourceRecent.onclick = () => {
            const pool = ModalData.assignments.length + ModalData.exams.length;
            // 该学科本周期没有任务（英语）：恢复动作无意义，且不能说「已恢复为最近 20 份」
            if (!pool) {
                mainToast('本学科在当前时间范围内没有作业或考试，无需恢复');
                return;
            }
            applyRecentSourceDefault();
            renderModalList();
            mainToast(`已恢复为最近 ${Math.min(pool, SOURCE_MAX_SELECT)} 份（按日期从新到旧）`);
        };
    }

    // 学科筛选：演示三学科权限（数学 / 语文 / 英语）——语文进「无知识点」E1，英语进「无数据」E0（见 applySubjectView）
    const subjectSelectEl = document.getElementById('subjectSelect');
    if (subjectSelectEl) {
        subjectSelectEl.onchange = () => applySubjectView(subjectSelectEl.value);
    }
    // 无数据空态出口：重新打开学情来源弹窗（自助恢复，不依赖刷新页面）
    const btnReselect = document.getElementById('btnReselectTasks');
    if (btnReselect) {
        btnReselect.onclick = () => {
            syncScopeEcho();
            El.filterModal.classList.add('show');
            renderModalList();
        };
    }
    // 空态演示挂钩（#empty=...）与页面级空态重判：hash 变化重新跑一次三级空态判定
    window.addEventListener('hashchange', () => {
        applySubjectView();
        initCauseChart();
        renderCauseFindings();
        renderTeachAdvice();
        window.dispatchEvent(new Event('resize'));
    });

    // 年级 / 班级二级垂直菜单
    initCascadeMenu();
    El.cascadeTrigger.onclick = (e) => {
        e.stopPropagation();
        El.gradeClassCascade.classList.toggle('open');
        if (El.gradeClassCascade.classList.contains('open')) {
            renderCascadeClasses();   // 打开时同步当前选中高亮
        }
    };
    document.addEventListener('click', (e) => {
        if (!El.gradeClassCascade.contains(e.target)) {
            El.gradeClassCascade.classList.remove('open');
        }
    });

    // 章节目录展开 / 收起，仅影响明细模块布局
    El.chapterToggle.onclick = () => setChapterSidebarExpanded(!chapterSidebarExpanded);

    // 时间筛选分段（学年/月/周/自定义）——选中档位联动显示对应日期控件
    const timeSegment = document.getElementById('timeSegment');
    const customDateRange = document.getElementById('customDateRange');
    if (timeSegment && customDateRange) {
        // 自然周提示：由 ISO 周号推算周一~周日日期范围（与回显文案共用 isoWeekRange）
        const updateWeekHint = () => {
            const input = document.getElementById('weekPickInput');
            const hint = document.getElementById('weekPickHint');
            if (!input || !hint) return;
            const wk = isoWeekRange(input.value);
            hint.innerText = wk ? `${wk.start} ~ ${wk.end}` : '--';
        };
        const pickers = {
            '学年': document.getElementById('yearRangePicker'),
            '月': document.getElementById('monthPicker'),
            '周': document.getElementById('weekPicker'),
            '自定义': customDateRange
        };
        const showPicker = (label) => {
            Object.entries(pickers).forEach(([name, el]) => {
                if (el) el.style.display = name === label ? 'flex' : 'none';
            });
            if (label === '周') updateWeekHint();
        };
        const timeBtns = timeSegment.querySelectorAll('.segment-btn');
        timeBtns.forEach(btn => {
            btn.onclick = () => {
                timeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                showPicker(btn.textContent.trim());
                syncScopeEcho();      // 档位变化即时回显时间范围（弹窗内设定，外部胶囊同步）
                refreshDashboard();   // 档位切换后重算周期模块
            };
        });
        // 自定义区间 / 月 / 周 / 学年 picker 变更：统计区间变化 → 重算周期模块
        ['customDateStart', 'customDateEnd', 'monthPickInput', 'weekPickInput', 'yearPickSelect'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.onchange = () => {
                if (id === 'weekPickInput') updateWeekHint();   // 周档内改周号时同步起止日期提示（原先只在切到周档时更新）
                syncScopeEcho();
                refreshDashboard();
            };
        });
        // 初始档位（默认"月"）同步显示对应日期控件，并把时间范围回显到胶囊与弹窗底栏
        const initBtn = timeSegment.querySelector('.segment-btn.active');
        if (initBtn) showPicker(initBtn.textContent.trim());
        syncScopeEcho();
    }

    // 学年下拉：只切换查询学年。班级范围恒取当前学年任教班级，不做年级-班级联动、不在页面呈现历史学年的年级班级
    const yearAuthSelect = document.getElementById('yearAuthSelect');
    if (yearAuthSelect) {
        yearAuthSelect.onchange = () => {
            const y = TEACHER_AUTH_YEARS.find(it => it.label === yearAuthSelect.value);
            if (!y) return;
            syncSummaryCards();
            refreshDashboard();
            mainToast(`已切换至${y.label}，已按当前任教班级回查该学年数据`);
        };
    }

    // 主页签切换：学情汇总 / 知识点分析
    document.querySelectorAll('#subjectMainTabs .subject-main-tab').forEach(tab => {
        tab.onclick = () => switchMainTab(tab.dataset.mainTab);
    });

    // 图谱诊断标签切换
    document.querySelectorAll('#kgDiagTabs .kg-diag-tab').forEach(tab => {
        tab.onclick = () => switchKgDiagTab(tab.dataset.diag);
    });

    // 维度切换（chip 组事件委托，替代原 tabKp/tabAbility 行内标签；知识点 / 能力均为知识点类型，两维度功能一致）
    const dimChipGroup = document.getElementById('dimChipGroup');
    if (dimChipGroup) {
        dimChipGroup.onclick = (e) => {
            const chip = e.target.closest('.dim-chip');
            if (!chip) return;
            const key = chip.dataset.dim;
            if (!key || currentDimension === key) return;
            currentDimension = key;
            refreshDashboard();
        };
    }

    // 视图切换（树状 / 热力 / 表格 / 关联图谱）
    document.getElementById('btnTree').onclick = () => switchView('tree');
    document.getElementById('btnHeat').onclick = () => switchView('heat');
    document.getElementById('btnTable').onclick = () => switchView('table');
    document.getElementById('btnGraph').onclick = () => switchView('graph');

    // 层级 Tab
    El.kpTableTabs.querySelectorAll('span').forEach(tab => {
        tab.onclick = () => {
            currentTableMode = Number(tab.dataset.mode);
            El.kpTableTabs.querySelectorAll('span').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderTable(currentTableMode);
        };
    });

    // 统计卡片下钻（卡1 / 卡2 取消下钻：集合统计与单节点详情 / 过滤清单维度不统一）
    // 周期指标卡下钻：周期学情概览位于「学情汇总」页签，先切页签再滚动
    document.getElementById('cardSummary4').onclick = () => {
        switchMainTab('summary');
        El.periodOverviewSection.scrollIntoView({ behavior: 'smooth' });
    };
    document.getElementById('cardSummary5').onclick = () => {
        setHeatFocus({ stubborn: true });   // 高亮当前维度全部顽固行并滚动定位（与诊断区顽固名单同源）
        switchView('heat');
    };
    // 共性错题卡下钻：切页签 → 滚动到共性错题清单 → 高亮脉冲提示落点
    document.getElementById('cardSummary3').onclick = () => {
        switchMainTab('analysis');
        const sec = document.getElementById('mistakeSection');
        sec.scrollIntoView({ behavior: 'smooth' });
        sec.classList.remove('pulse-flash');
        void sec.offsetWidth;   // 强制回流以重启动画
        sec.classList.add('pulse-flash');
    };
    // 共性错题清单：全选 / 单选 / 行操作（一期仅保留历史数据）
    document.getElementById('mistakeCheckAll').onchange = (e) => {
        mistakeSel = e.target.checked ? new Set(commonMistakes().map(m => m.id)) : new Set();
        renderCommonMistakes();
    };
    document.getElementById('mistakeListBody').onclick = (e) => {
        const ck = e.target.closest('.mistake-ck');
        if (ck) {
            if (ck.checked) mistakeSel.add(ck.dataset.id); else mistakeSel.delete(ck.dataset.id);
            const list = commonMistakes();
            const ckAll = document.getElementById('mistakeCheckAll');
            ckAll.checked = mistakeSel.size === list.length && list.length > 0;
            ckAll.indeterminate = mistakeSel.size > 0 && mistakeSel.size < list.length;
            updateMistakeSelInfo();
            return;
        }
        if (e.target.closest('[data-act="origin"]')) showProtoToast('打开原卷查看作答分布（原型演示）');
    };

    // 掌握程度
    document.getElementById('btnMasterySetup').onclick = openMasteryModal;
    document.getElementById('btnCancelMastery').onclick = closeMasteryModal;
    document.getElementById('closeMasteryIcon').onclick = closeMasteryModal;
    document.getElementById('btnConfirmMastery').onclick = confirmMastery;
    document.querySelectorAll('input[name="masteryLevel"]').forEach(radio => {
        radio.onchange = (e) => renderMasteryLevels(Number(e.target.value));
    });
    // 掌握程度权限：角色切换（原型演示） + 首屏权限态渲染
    const masteryRoleSelect = document.getElementById('masteryRoleSelect');
    if (masteryRoleSelect) {
        masteryRoleSelect.value = currentRoleKey;
        masteryRoleSelect.onchange = (e) => {
            currentRoleKey = e.target.value;
            syncMasteryPermissionUI();
        };
    }
    // 并发冲突：以我的修改为准（覆盖）/ 使用最新设置（放弃本次）
    const btnConflictOverwrite = document.getElementById('btnConflictOverwrite');
    if (btnConflictOverwrite) {
        btnConflictOverwrite.onclick = () => {
            const checked = document.querySelector('input[name="masteryLevel"]:checked');
            const levelCount = Number(checked ? checked.value : masteryState.levelCount);
            hideMasteryConflict();
            applyMasterySave(levelCount);
            closeMasteryModal();
        };
    }
    const btnConflictDiscard = document.getElementById('btnConflictDiscard');
    if (btnConflictDiscard) {
        btnConflictDiscard.onclick = () => {
            // 采用最新：丢弃本次选择，档位与区间回填为对方已保存的结果
            hideMasteryConflict();
            masteryLevelCount = masteryState.levelCount;
            masteryLevels = MASTERY_PRESETS[masteryLevelCount].map(l => ({ ...l }));
            document.querySelectorAll('input[name="masteryLevel"]').forEach(r => { r.checked = Number(r.value) === masteryState.levelCount; });
            renderMasteryLevels(masteryState.levelCount);
            closeMasteryModal();
        };
    }
    // 原型演示：模拟他人并发保存（上线删除）
    const btnSimulatePeerSave = document.getElementById('btnSimulatePeerSave');
    if (btnSimulatePeerSave) btnSimulatePeerSave.onclick = simulatePeerSave;
    syncMasteryPermissionUI();

    // 导出
    document.getElementById('btnExport').onclick = exportCurrentTable;
    document.getElementById('btnExportDetails').onclick = exportDetailsTable;

    // 详情视图
    document.getElementById('closeDetails').onclick = () => El.detailsView.classList.remove('show');
    document.querySelectorAll('#detailsTypeFilter span').forEach(span => {
        span.onclick = () => {
            currentDetailType = span.dataset.type;
            document.querySelectorAll('#detailsTypeFilter span').forEach(s => s.classList.remove('active'));
            span.classList.add('active');
            if (currentDetailItem) {
                renderDetailsTable(currentDetailItem);
                if (document.getElementById('btnDetailsChart').classList.contains('active')) renderDetailsChart(currentDetailItem);
            }
        };
    });
    document.getElementById('btnDetailsTable').onclick = () => {
        document.getElementById('btnDetailsTable').classList.add('active');
        document.getElementById('btnDetailsChart').classList.remove('active');
        El.detailsChartContainer.style.display = 'none';
        El.detailsTableWrapper.style.display = 'block';
    };
    document.getElementById('btnDetailsChart').onclick = () => {
        document.getElementById('btnDetailsChart').classList.add('active');
        document.getElementById('btnDetailsTable').classList.remove('active');
        El.detailsChartContainer.style.display = 'block';
        El.detailsTableWrapper.style.display = 'none';
        if (currentDetailItem) renderDetailsChart(currentDetailItem);
    };

    // F14：关联诊断抽屉 / 分目的加练抽屉（两抽屉互斥，Esc 关闭最上层）
    document.getElementById('relDiagClose').onclick = closeRelDiagDrawer;
    document.getElementById('relDiagGenDrill').onclick = () => { if (relDiagTarget) openDrillDrawer(relDiagTarget); };
    // 分目的加练抽屉顶部面包屑：返回上一层「前后序关联诊断」（同一目标点；学生追踪入口的个人视角上下文保留）
    document.getElementById('drillBackRelDiag').onclick = () => {
        if (drillTarget && kgIndex.byName[drillTarget]) openRelDiagDrawer(drillTarget, null, relDiagStudentCtx);
    };
    document.getElementById('drillClose').onclick = closeDrillDrawer;
    document.getElementById('drillCopy').onclick = (e) => copyDrillAdvice(e.currentTarget);
    document.getElementById('drillExport').onclick = exportDrillAdvice;
    [['relDiagOverlay', closeRelDiagDrawer], ['drillOverlay', closeDrillDrawer]].forEach(([id, fn]) => {
        const ov = document.getElementById(id);
        if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) fn(); });
    });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (document.getElementById('drillDrawer').classList.contains('open')) closeDrillDrawer();
        else if (document.getElementById('relDiagDrawer').classList.contains('open')) closeRelDiagDrawer();
    });

    // 全局 resize
    window.addEventListener('resize', () => {
        myTreeChart?.resize();
        myDetailsChart?.resize();
        periodTrendChart?.resize();
        causeStackChart?.resize();
        kgChart?.resize();
    });
}

/* ---------------- Init ---------------- */

function init() {
    applyRecentSourceDefault();   // 学情来源默认选中最近 20 份（作业 + 考试合计上限）
    kgBuildIndex();   // 证据索引提前构建：refreshDashboard 卡1 覆盖口径依赖 evidenceStateOf（幂等）
    bindEvents();
    renderModalList();        // 首屏即把底栏配额回显 / 置灰态 / 栏头半选态 / 已选计数渲染到位，不等到开弹窗才一致
    refreshDashboard();
    applySubjectView();       // 首屏判定页面级空态（无数据 / 无知识点），带 #empty=... 演示时也在此生效
    switchView('tree');       // 默认树状图
    renderCauseFindings();    // 错因关键发现（与维度无关，初始化一次）
    initKnowledgeGraph();     // 知识点关联图谱（echarts 延迟加载，内部自动重试）

    // 重型图表延后渲染，保证首屏速度
    setTimeout(() => {
        initTreeChart();
        initPeriodTrendChart();   // 周期趋势图
        initCauseChart();         // 错因结构堆叠图
        window.dispatchEvent(new Event('resize'));
        // 图表渲染引发的布局变化可能导致容器滚动，复位到首屏
        document.querySelector('.content-body').scrollTop = 0;
    }, 300);
}

init();

/* ============================================================
   学生追踪模块（sub-nav「学生追踪」tab）
   依据原型截图还原：左侧学生列表 + 作业表格 + 得分变化曲线
   ============================================================ */
(function () {
    'use strict';

    /* ---------------- 工具 ---------------- */
    const st$ = (id) => document.getElementById(id);
    const stEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const stFmtDiff = (v) => { const n = Math.round(v * 100) / 100; return n === 0 ? '0' : String(n); };

    let stToastTimer = null;
    function stToast(msg) {
        const t = st$('stToast');
        if (!t) return;
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(stToastTimer);
        stToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    /* ---------------- 演示数据 ----------------
       注：ST_STUDENTS（学生名册）与 stSeed（稳定伪随机）已上移至顶层，
       供「学生状态判定引擎」与周期概览 KPI 卡共用，此处直接引用不再重复定义 */

    // 刘鸿锦 英语作业（截图精确数据：均分差 = 得分 - 班级平均分）
    const ST_HW_EN_LIU = [
        { subject: '英语', name: '3.21作文限时练', date: '2026-09-29 10:44:29', rank: 4, full: 40, score: 32, classAvg: 30.62, gradeAvg: 29.8 },
        { subject: '英语', name: '书面表达', date: '2026-09-28 11:11:26', rank: 1, full: 15, score: 12, classAvg: 12, gradeAvg: 11.4 }
    ];

    // 刘鸿锦 物理作业（学科切换演示数据）
    const ST_HW_PHY_LIU = [
        { subject: '物理', name: '机械能守恒定律 课时练', date: '2026-09-25 09:12:40', rank: 12, full: 100, score: 78, classAvg: 74.5, gradeAvg: 72.1 },
        { subject: '物理', name: '功和功率 随堂检测', date: '2026-09-18 15:02:11', rank: 23, full: 60, score: 45, classAvg: 47.8, gradeAvg: 46.2 },
        { subject: '物理', name: '重力势能 课时作业', date: '2026-09-11 10:35:00', rank: 8, full: 50, score: 42, classAvg: 38.9, gradeAvg: 37.5 }
    ];

    // 考试分析数据（依据原型截图还原）
    // 学科页签序列（截图：总分/语文/数学/英语/物理/化学/生物/政治/历史/物化生/文科综合-1）
    const ST_EXAM_SUBJECTS = ['总分', '语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '物化生', '文科综合-1'];
    // 历次考试时间轴（截图 8 个日期）
    const ST_EXAM_DATES = ['2025-10-13', '2025-11-05', '2025-12-16', '2025-12-31', '2026-03-05', '2026-03-25', '2026-05-25', '2026-08-24'];
    const ST_EXAM_NAMES = ['月考（一）', '期中考试', '周测（12月）', '月考（二）', '开学摸底考', '月考（三）', '期中考试（下）', '暑期返校考'];

    // 刘鸿锦考试数据（按截图精确复刻：95/D · 95/95 · 95/95 · 1/1 · T 分数 50）
    const ST_EXAM_HUB_LIU = {
        latest: {
            name: '0924测试1', trend: 'up', trendLabel: '连续上升',
            score: 95, grade: 'D',
            classAvg: 95, gradeAvg: 95,
            classMax: 95, gradeMax: 95,
            classRank: 1, gradeRank: 1,
            tScore: 50
        },
        subjects: [
            { name: '总分', score: 95, classAvg: 95, classMax: 95, classMin: 95, classMedian: 95 },
            { name: '英语', score: 95, classAvg: 95, classMax: 95, classMin: 95, classMedian: 95 }
        ],
        history: {
            '总分': { scores: [62, 71, 58, 75, 68, 80, 74, 95], classRanks: [28, 22, 30, 19, 24, 15, 18, 1], gradeRanks: [130, 112, 141, 96, 118, 84, 95, 6] },
            '英语': { scores: [55, 66, 60, 70, 65, 76, 71, 92], classRanks: [31, 25, 27, 21, 23, 14, 17, 2], gradeRanks: [150, 121, 133, 104, 115, 80, 90, 11] }
        }
    };

    // 为任意学生生成稳定的考试分析演示数据
    function stGenExamHub(student) {
        if (student.id === 40313) return ST_EXAM_HUB_LIU;
        const extra = ['数学', '物理', '化学'][Math.floor(stSeed(student.id * 5) * 3)];
        const history = {};
        const mkScores = (off) => {
            const arr = [];
            let v = 55 + stSeed(student.id + off) * 25;
            for (let i = 0; i < ST_EXAM_DATES.length; i++) {
                v = Math.max(40, Math.min(98, v + (stSeed(student.id * 3 + i * 7 + off) - 0.45) * 18));
                arr.push(Math.round(v));
            }
            return arr;
        };
        const mkRanks = (off, max) => ST_EXAM_DATES.map((_, i) => 1 + Math.floor(stSeed(student.id * 7 + i * 11 + off) * max));
        ['总分', '英语', extra].forEach((sub, idx) => {
            history[sub] = { scores: mkScores(idx + 1), classRanks: mkRanks(idx + 21, 44), gradeRanks: mkRanks(idx + 41, 200) };
        });
        const lastScore = history['总分'].scores[7];
        const prev = history['总分'].scores.slice(0, 7);
        const trend = (lastScore > prev[6] && prev[6] >= prev[5]) ? 'up' : ((lastScore < prev[6] && prev[6] <= prev[5]) ? 'down' : 'flat');
        const classAvg = Math.round(60 + stSeed(student.id * 13) * 30);
        return {
            latest: {
                name: '0924测试1',
                trend,
                trendLabel: trend === 'up' ? '连续上升' : (trend === 'down' ? '连续下降' : '波动变化'),
                score: lastScore,
                grade: lastScore >= 85 ? 'A' : (lastScore >= 70 ? 'B' : (lastScore >= 55 ? 'C' : 'D')),
                classAvg,
                gradeAvg: Math.max(40, classAvg - 3),
                classMax: 98, gradeMax: 100,
                classRank: history['总分'].classRanks[7],
                gradeRank: history['总分'].gradeRanks[7],
                tScore: Math.round(50 + (lastScore - classAvg) * 0.8)
            },
            subjects: ['总分', '英语', extra].map((sub) => ({
                name: sub,
                score: history[sub].scores[7],
                classAvg: Math.round(60 + stSeed(student.id * 17 + sub.length) * 30),
                classMax: 98, classMin: 35, classMedian: 65
            })),
            history
        };
    }

    // 刘鸿锦 错题本
    const ST_MISTAKES_LIU = [
        { subject: '英语', source: '书面表达', date: '2026-09-28', stem: '书面表达（建议信）：开头段未点明写信目的，第二段建议要点缺少衔接词，句式单一。', kps: ['应用文写作', '衔接与连贯'], rate: 60, wrongCnt: '得分 12/15' },
        { subject: '英语', source: '3.21作文限时练', date: '2026-09-29', stem: '读后续写：情节推进与前文伏笔衔接不足，动作描写链条断裂，结尾升华突兀。', kps: ['读后续写', '细节描写'], rate: 70, wrongCnt: '得分 32/40' },
        { subject: '物理', source: '机械能守恒定律 课时练', date: '2026-09-25', stem: '第 7 题：链条/圆弧轨道机械能守恒问题，漏算重力势能参考面导致方程列式错误。', kps: ['机械能守恒定律', '能量守恒思想'], rate: 55, wrongCnt: '错 3 空' },
        { subject: '物理', source: '功和功率 随堂检测', date: '2026-09-18', stem: '第 4 题：机车以额定功率启动的加速度求解，误将匀加速阶段公式用于变加速阶段。', kps: ['功率', '牛顿第二定律'], rate: 40, wrongCnt: '错 5 空' }
    ];

    const ST_HW_POOL = {
        '英语': ['书面表达', '3.21作文限时练', 'Unit 1 词汇检测', '阅读理解限时练', '语法填空专项'],
        '物理': ['机械能守恒定律 课时练', '功和功率 随堂检测', '重力势能 课时作业', '牛顿运动定律 章末练习']
    };
    const ST_PAGE_SIZE = 10;

    // 为任意学生生成稳定的演示作业记录
    function stGenHomework(student, subject) {
        if (student.id === 40313) return subject === '英语' ? ST_HW_EN_LIU : ST_HW_PHY_LIU;
        const pool = ST_HW_POOL[subject];
        const cnt = 2 + Math.floor(stSeed(student.id + (subject === '英语' ? 1 : 2)) * 3); // 2~4 条
        const list = [];
        for (let i = 0; i < cnt; i++) {
            const r1 = stSeed(student.id * 7 + i * 13 + (subject === '英语' ? 3 : 5));
            const r2 = stSeed(student.id * 11 + i * 29 + (subject === '英语' ? 7 : 9));
            const full = subject === '英语' ? [15, 40][i % 2] : [50, 60, 100][i % 3];
            const score = Math.max(1, Math.round(full * (0.55 + r1 * 0.4)));
            const classAvg = Math.round(full * (0.6 + r2 * 0.2) * 100) / 100;
            const gradeAvg = Math.round((classAvg - 1.2 + r1 * 2.4) * 100) / 100;
            const day = 25 - i * 7 - Math.floor(r2 * 4);
            list.push({
                subject, name: pool[i % pool.length],
                date: '2026-09-' + (day < 10 ? '0' + day : day) + ' ' + (8 + i) + ':' + (10 + Math.floor(r1 * 40)) + ':' + (10 + Math.floor(r2 * 40)),
                rank: 1 + Math.floor(r2 * 40), full, score, classAvg, gradeAvg
            });
        }
        return list;
    }

    function stGenMistakes(student) {
        if (student.id === 40313) return ST_MISTAKES_LIU;
        const out = [];
        for (let i = 0; i < 4; i++) {
            const r = stSeed(student.id * 13 + i * 31);
            out.push({
                subject: i % 2 === 0 ? '英语' : '物理',
                source: ST_HW_POOL[i % 2 === 0 ? '英语' : '物理'][i % 3],
                date: '2026-09-' + (26 - i * 3),
                stem: '演示错题题干：本题考查' + (i % 2 === 0 ? '英语写作篇章结构' : '物理基本规律应用') + '，学生作答在关键步骤出现偏差，失分集中于第 ' + (i + 1) + ' 问。',
                kps: ['演示知识点A', '演示知识点B'],
                rate: 30 + Math.floor(r * 45), wrongCnt: '错 ' + (1 + Math.floor(r * 3)) + ' 空'
            });
        }
        return out;
    }


    /* ---------------- 状态 ---------------- */
    const stState = {
        studentId: 40313,
        tab: 'homework',        // homework | exam | mistake
        subject: '英语',        // 表格学科筛选
        chartSubject: '英语',   // 图表学科筛选
        metric: 'score',       // score | rate
        examSubject: '总分',    // 考试分析当前学科
        examView: 'table',      // 考试历次统计视图：table | line
        examMetric: 'score',   // 考试图表指标：score | classRank | gradeRank
        rankVisible: true,
        rangeStart: '2026-03-29',
        rangeEnd: '2026-09-29',
        hwPage: 1,
        search: '',
        group: 'all',
        mistakeSubject: 'all'
    };

    function stCurrentStudent() {
        return ST_STUDENTS.find((s) => s.id === stState.studentId) || ST_STUDENTS[0];
    }

    function stHomeworkInRange(list) {
        const s = stState.rangeStart.replace(/-/g, '');
        const e = stState.rangeEnd.replace(/-/g, '');
        return list.filter((r) => {
            const d = r.date.slice(0, 10).replace(/-/g, '');
            return d >= s && d <= e;
        });
    }

    /* ---------------- 学生列表 ---------------- */
    function stRenderStudentList() {
        const kw = stState.search.trim().toLowerCase();
        const list = ST_STUDENTS.filter((s) => {
            if (stState.group === 'starred' && !s.starred) return false;
            if (kw && s.name.toLowerCase().indexOf(kw) < 0 && String(s.id).indexOf(kw) < 0) return false;
            return true;
        });
        const html = list.map((s) => {
            const star = '<i class="' + (s.starred ? 'fas' : 'far') + ' fa-star st-stu-star' + (s.starred ? ' starred' : '') + '"></i>';
            return '<li class="st-student-item' + (s.id === stState.studentId ? ' active' : '') + '" data-id="' + s.id + '">' +
                star + '<span class="st-stu-name">' + stEsc(s.name) + ' (' + s.id + ')</span></li>';
        }).join('');
        const box = st$('stStudentList');
        box.innerHTML = html || '<div class="st-stu-empty">未找到匹配学生</div>';
        const active = box.querySelector('.st-student-item.active');
        if (active) active.scrollIntoView({ block: 'nearest' });
    }

    /* ---------------- 学生头部 ---------------- */
    function stRenderStudentHeader() {
        const s = stCurrentStudent();
        st$('stStudentName').textContent = s.name;
        st$('stStudentNo').textContent = '(' + s.id + ')';
        const starBtn = st$('stStarBtn');
        starBtn.classList.toggle('starred', !!s.starred);
        starBtn.querySelector('i').className = s.starred ? 'fas fa-star' : 'far fa-star';

        document.querySelectorAll('.st-data-tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === stState.tab));
        st$('stViewHomework').hidden = stState.tab !== 'homework';
        st$('stViewExam').hidden = stState.tab !== 'exam';
        st$('stViewMistake').hidden = stState.tab !== 'mistake';
        // 切到考试页签时激活图表渲染（容器此前 hidden，柱状图被 offsetWidth===0 跳过）
        if (stState.tab === 'exam') stRenderExamView();
        // 切到作业页签时补渲染趋势图（容器 hidden 期间 ECharts 无法测量尺寸）
        if (stState.tab === 'homework') stRenderTrendChart();
    }

    /* ---------------- 作业表格 ---------------- */
    function stRateClass(rate) {
        if (rate >= 85) return 'rate-good';
        if (rate >= 70) return '';
        if (rate >= 50) return 'rate-mid';
        return 'rate-low';
    }

    function stRowHtml(r) {
        const rate = Math.round(r.score / r.full * 1000) / 10;
        const diff = Math.round((r.score - r.classAvg) * 100) / 100;
        const diffCls = diff > 0 ? 'st-diff-pos' : (diff < 0 ? 'st-diff-neg' : 'st-diff-zero');
        return '<tr>' +
            '<td>' + stEsc(r.subject) + '</td>' +
            '<td class="st-th-name"><span class="st-name-link" data-hw="' + stEsc(r.name) + '">' + stEsc(r.name) + '</span></td>' +
            '<td>' + stEsc(r.date) + '</td>' +
            '<td class="st-col-rank">' + r.rank + '</td>' +
            '<td>' + r.full + '</td><td>' + r.score + '</td>' +
            '<td class="' + diffCls + '">' + stFmtDiff(diff) + '</td>' +
            '<td><span class="st-rate-wrap"><span class="st-rate-bar"><i class="' + stRateClass(rate) + '" style="width:' + Math.min(100, rate) + '%"></i></span>' + rate + '%</span></td>' +
            '<td><span class="st-op-link" data-detail="' + stEsc(r.name) + '">作答详情</span><span class="st-op-link" data-image="' + stEsc(r.name) + '">作答图像</span></td>' +
            '</tr>';
    }

    function stRenderHomeworkTable() {
        const records = stHomeworkInRange(stGenHomework(stCurrentStudent(), stState.subject))
            .sort((a, b) => (a.date < b.date ? 1 : -1)); // 最新在前，与截图一致
        const pages = Math.max(1, Math.ceil(records.length / ST_PAGE_SIZE));
        if (stState.hwPage > pages) stState.hwPage = 1;
        const slice = records.slice((stState.hwPage - 1) * ST_PAGE_SIZE, stState.hwPage * ST_PAGE_SIZE);

        const body = st$('stHwBody');
        body.innerHTML = slice.length
            ? slice.map(stRowHtml).join('')
            : '<tr><td colspan="9"><div class="st-empty">当前筛选条件下暂无作业记录</div></td></tr>';

        // 班名列显隐（表头 + 单元格同步）
        document.querySelectorAll('#stHwTable .st-col-rank').forEach((cell) => {
            cell.style.display = stState.rankVisible ? '' : 'none';
        });

        // 分页
        let pg = '<span class="st-page-arrow' + (stState.hwPage <= 1 ? ' disabled' : '') + '" data-pg="prev"><i class="fas fa-angle-left"></i></span>';
        for (let p = 1; p <= pages; p++) {
            pg += '<span class="st-page-num' + (p === stState.hwPage ? ' active' : '') + '" data-pg="' + p + '">' + p + '</span>';
        }
        pg += '<span class="st-page-arrow' + (stState.hwPage >= pages ? ' disabled' : '') + '" data-pg="next"><i class="fas fa-angle-right"></i></span>';
        st$('stHwPagination').innerHTML = pg;
    }

    /* ---------------- 考试分析（依据原型截图：最近考试汇总 / 学科成绩柱状图 / 历次学情统计） ---------------- */
    let stExamBarChart = null;
    let stExamTrendEChart = null;
    const ST_EXAM_METRIC_LABELS = { score: '个人得分', classRank: '班级排名', gradeRank: '年级排名' };

    function stExamHub() {
        return stGenExamHub(stCurrentStudent());
    }

    // 1. 最近考试成绩汇总：考试名 + 趋势标记 + 5 张指标卡
    function stRenderExamKpis() {
        const L = stExamHub().latest;
        st$('stExamLatestName').textContent = L.name;
        const trendEl = st$('stExamLatestTrend');
        trendEl.className = 'st-exam-trend ' + (L.trend || 'flat');
        const icon = L.trend === 'up' ? 'fa-arrow-trend-up' : (L.trend === 'down' ? 'fa-arrow-trend-down' : 'fa-arrow-right-long');
        trendEl.innerHTML = '<i class="fas ' + icon + '"></i> ' + stEsc(L.trendLabel);

        const kpis = [
            { label: '总分/等级', value: L.score + '/' + L.grade },
            { label: '平均分（班级/年级）', value: L.classAvg + '/' + L.gradeAvg },
            { label: '最高分（班级/年级）', value: L.classMax + '/' + L.gradeMax },
            { label: '排名（班级/年级）', value: L.classRank + '/' + L.gradeRank },
            { label: 'T分数', value: L.tScore }
        ];
        st$('stExamKpis').innerHTML = kpis.map((k) =>
            '<div class="st-exam-kpi"><div class="st-exam-kpi-label">' + k.label + '</div><div class="st-exam-kpi-value">' + k.value + '</div></div>'
        ).join('');
    }

    // 1.1 学科成绩汇总：五系列柱状图
    function stRenderExamBarChart() {
        const dom = st$('stExamBarChart');
        if (!dom || dom.offsetWidth === 0) return; // 容器不可见时跳过，待激活后渲染
        if (!window.echarts) { setTimeout(stRenderExamBarChart, 500); return; }
        if (!stExamBarChart) stExamBarChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        const subs = stExamHub().subjects;
        const bar = (name, key, color) => ({
            name, type: 'bar', data: subs.map((s) => s[key]),
            itemStyle: { color, borderRadius: [3, 3, 0, 0] }, barGap: '20%'
        });
        stExamBarChart.setOption({
            grid: { left: 48, right: 24, top: 30, bottom: 36 },
            tooltip: { trigger: 'axis' },
            xAxis: {
                type: 'category', data: subs.map((s) => s.name),
                axisLabel: { color: '#6b7487', fontSize: 12 },
                axisLine: { lineStyle: { color: '#dfe4ec' } },
                axisTick: { alignWithLabel: true }
            },
            yAxis: {
                type: 'value', max: 100,
                axisLabel: { color: '#97a0b3' },
                splitLine: { lineStyle: { color: '#eef1f6' } }
            },
            series: [
                bar('得分', 'score', '#3b82f6'),
                bar('班级平均', 'classAvg', '#06b6d4'),
                bar('班级最高', 'classMax', '#10b981'),
                bar('班级最低', 'classMin', '#ef4444'),
                bar('班级中位数', 'classMedian', '#8b5cf6')
            ]
        }, true);
    }

    // 2. 历次学情统计：学科页签 + 表格/折线图切换
    function stRenderExamHistory() {
        const hub = stExamHub();
        st$('stExamSubjectTabs').innerHTML = ST_EXAM_SUBJECTS.map((sub) => {
            const has = !!hub.history[sub];
            return '<span class="st-exam-sub-tab' + (sub === stState.examSubject ? ' active' : '') + (has ? '' : ' disabled') +
                '" data-sub="' + sub + '"' + (has ? '' : ' title="该生未参加此学科考试"') + '>' + sub + '</span>';
        }).join('');

        const h = hub.history[stState.examSubject];
        const body = st$('stExamHistoryBody');
        body.innerHTML = h
            ? ST_EXAM_DATES.map((d, i) =>
                '<tr><td>' + d + '</td><td>' + stEsc(ST_EXAM_NAMES[i]) + '</td>' +
                '<td class="st-exam-val-col">' + h.scores[i] + '</td>' +
                '<td class="st-exam-val-col">' + h.classRanks[i] + '</td>' +
                '<td class="st-exam-val-col">' + h.gradeRanks[i] + '</td></tr>'
            ).join('')
            : '<tr><td colspan="5"><div class="st-empty">该生未参加此学科考试</div></td></tr>';

        st$('stExamBtnTable').classList.toggle('active', stState.examView === 'table');
        st$('stExamBtnLine').classList.toggle('active', stState.examView === 'line');
        st$('stExamHistoryTableWrap').hidden = stState.examView !== 'table';
        st$('stExamChartWrap').hidden = stState.examView !== 'line';
        if (stState.examView === 'line') stRenderExamTrendChart();
    }

    // 历次折线：指标随下拉切换（个人得分 / 班级排名 / 年级排名），排名采用倒轴（第 1 名在顶部）
    function stRenderExamTrendChart() {
        const dom = st$('stExamTrendChart');
        if (!dom || dom.offsetWidth === 0) return;
        if (!window.echarts) { setTimeout(stRenderExamTrendChart, 500); return; }
        if (!stExamTrendEChart) stExamTrendEChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

        const title = ST_EXAM_METRIC_LABELS[stState.examMetric] || '个人得分';
        st$('stExamChartTitle').textContent = title;
        const h = stExamHub().history[stState.examSubject];
        if (!h) { stExamTrendEChart.clear(); return; }

        const key = stState.examMetric === 'score' ? 'scores' : (stState.examMetric === 'classRank' ? 'classRanks' : 'gradeRanks');
        const isRank = key !== 'scores';
        stExamTrendEChart.setOption({
            grid: { left: 48, right: 24, top: 30, bottom: 64 },
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(48, 59, 86, 0.92)', borderWidth: 0,
                textStyle: { color: '#fff', fontSize: 12 }
            },
            xAxis: {
                type: 'category', data: ST_EXAM_DATES,
                axisLabel: { color: '#97a0b3', interval: 0, rotate: 30 },
                axisLine: { lineStyle: { color: '#dfe4ec' } }
            },
            yAxis: {
                type: 'value',
                inverse: isRank,
                max: isRank ? (value) => value.max + 1 : 100,
                axisLabel: { color: '#97a0b3' },
                splitLine: { lineStyle: { color: '#eef1f6' } }
            },
            series: [{
                name: title, type: 'line', data: h[key],
                symbol: 'circle', symbolSize: 7,
                lineStyle: { width: 2, color: '#3b82f6' },
                itemStyle: { color: '#3b82f6' },
                label: { show: true, position: 'top', fontSize: 11, fontWeight: 600, color: '#3b82f6' }
            }]
        }, true);
    }

    // 考试视图汇总刷新（图表仅在视图可见时渲染）
    function stRenderExamView() {
        stRenderExamKpis();
        stRenderExamHistory();
        if (!st$('stViewExam').hidden) {
            setTimeout(() => {
                stRenderExamBarChart();
                if (stState.examView === 'line') stRenderExamTrendChart();
                stExamBarChart?.resize();
                stExamTrendEChart?.resize();
            }, 0);
        }
    }

    // 历次学情统计导出 CSV
    function stExportExamHistory() {
        const h = stExamHub().history[stState.examSubject];
        const rows = [['考试日期', '考试名称', '个人得分', '班级排名', '年级排名']];
        if (h) {
            ST_EXAM_DATES.forEach((d, i) => {
                rows.push([d, ST_EXAM_NAMES[i], h.scores[i], h.classRanks[i], h.gradeRanks[i]]);
            });
        }
        stExportCsv(stCurrentStudent().name + '-' + stState.examSubject + '历次学情统计.csv', rows);
    }

    /* ---------------- 错题本 ---------------- */
    function stRenderMistakeList() {
        let records = stGenMistakes(stCurrentStudent());
        if (stState.mistakeSubject !== 'all') {
            records = records.filter((m) => m.subject === stState.mistakeSubject);
        }
        const box = st$('stMistakeList');
        box.innerHTML = records.length ? records.map((m, idx) =>
            '<div class="st-mistake-item">' +
            '<div class="st-mi-index">' + (idx + 1) + '</div>' +
            '<div class="st-mi-main">' +
            '<div class="st-mi-top"><span class="st-mi-subject">' + stEsc(m.subject) + '</span><span class="st-mi-source">来源：' + stEsc(m.source) + '</span><span class="st-mi-source">' + stEsc(m.date) + '</span></div>' +
            '<div class="st-mi-stem">' + stEsc(m.stem) + '</div>' +
            '<div class="st-mi-bottom"><span class="st-mi-kp">知识点：<b>' + m.kps.map(stEsc).join('</b>、<b>') + '</b></span><span>' + stEsc(m.wrongCnt) + '</span></div>' +
            '</div>' +
            '<div class="st-mi-right"><div class="st-mi-rate">' + m.rate + '%</div><div class="st-mi-rate-sub">得分率</div></div>' +
            '</div>'
        ).join('') : '<div class="st-empty">当前筛选条件下暂无错题</div>';
    }


    /* ---------------- 得分变化曲线（ECharts） ---------------- */
    let stTrendChart = null;

    function stChartData() {
        // 按提交时间升序（从早到晚），与截图 X 轴一致
        return stHomeworkInRange(stGenHomework(stCurrentStudent(), stState.chartSubject))
            .sort((a, b) => (a.date > b.date ? 1 : -1));
    }

    function stMetricValue(r, key) {
        if (stState.metric === 'rate') return Math.round(r.score / r.full * 1000) / 10;
        if (key === 'classAvg') return r.classAvg;
        if (key === 'gradeAvg') return r.gradeAvg;
        return r.score;
    }

    function stRenderTrendChart() {
        const dom = st$('stTrendChart');
        if (!dom || dom.offsetWidth === 0) return;   // 页签隐藏期间跳过，切页签时再渲染
        if (!window.echarts) { setTimeout(stRenderTrendChart, 500); return; }
        if (!stTrendChart) stTrendChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

        const data = stChartData();
        const names = data.map((r) => r.name);
        const dates = data.map((r) => r.date);

        let yMax = 100;
        if (stState.metric === 'score' && data.length) {
            let maxV = 0;
            data.forEach((r) => {
                ['score', 'classAvg', 'gradeAvg'].forEach((k) => { maxV = Math.max(maxV, stMetricValue(r, k)); });
            });
            yMax = Math.max(35, Math.ceil(maxV * 1.08 / 5) * 5);
        }

        const seriesDefs = [
            { key: 'score', name: '个人得分', color: '#10b981' },
            { key: 'classAvg', name: '班级平均分', color: '#f59e0b' },
            { key: 'gradeAvg', name: '年级平均分', color: '#3b82f6' }
        ];
        const showLabel = data.length > 0 && data.length <= 4; // 点位少时直接标值

        stTrendChart.setOption({
            grid: { left: 48, right: 24, top: 40, bottom: 64 },
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(48, 59, 86, 0.92)',
                borderWidth: 0,
                textStyle: { color: '#fff', fontSize: 12 },
                formatter: (params) => {
                    const i = params[0].dataIndex;
                    const rows = params.map((p) =>
                        '<div>' + p.marker + p.seriesName + '：<b>' + p.value + (stState.metric === 'rate' ? '%' : ' 分') + '</b></div>').join('');
                    return '<div style="font-weight:600;margin-bottom:2px">' + stEsc(data[i].name) + '</div>' +
                        '<div style="color:#b8c0d4">' + stEsc(data[i].date) + '</div>' + rows;
                }
            },
            legend: {
                top: 0, right: 0, icon: 'circle', itemWidth: 10, itemHeight: 10, itemGap: 18,
                textStyle: { fontSize: 12, color: '#64748b' }
            },
            xAxis: {
                type: 'category',
                data: names,
                axisTick: { alignWithLabel: true },
                axisLine: { lineStyle: { color: '#dfe4ec' } },
                axisLabel: {
                    interval: 0,
                    color: '#6b7487',
                    lineHeight: 18,
                    formatter: (v, i) => (v.length > 12 ? v.slice(0, 12) + '…' : v) + '\n' + dates[i]
                }
            },
            yAxis: {
                type: 'value',
                max: yMax,
                name: stState.metric === 'rate' ? '%' : '分',
                nameTextStyle: { color: '#97a0b3', align: 'right', padding: [0, 6, 0, 0] },
                axisLabel: { color: '#97a0b3' },
                splitLine: { lineStyle: { color: '#eef1f6' } }
            },
            series: seriesDefs.map((d) => ({
                name: d.name,
                type: 'line',
                color: d.color,
                data: data.map((r) => stMetricValue(r, d.key)),
                symbol: 'circle',
                symbolSize: 7,
                lineStyle: { width: 2 },
                emphasis: { focus: 'series' },
                label: showLabel ? {
                    show: true, position: 'top', distance: 6,
                    fontSize: 11, fontWeight: 600, color: d.color
                } : { show: false }
            }))
        }, true);
    }

    /* ---------------- 弹窗 ---------------- */
    function stOpenModal(title, html) {
        st$('stModalTitle').textContent = title;
        st$('stModalBody').innerHTML = html;
        st$('stModalOverlay').classList.add('show');
    }

    function stCloseModal() {
        st$('stModalOverlay').classList.remove('show');
    }


    function stModalDetail(name) {
        const student = stCurrentStudent();
        const pool = stGenHomework(student, stState.subject)
            .concat(stGenHomework(student, stState.subject === '英语' ? '物理' : '英语'));
        const rec = pool.find((r) => r.name === name) || ST_HW_EN_LIU[0];
        const rate = Math.round(rec.score / rec.full * 1000) / 10;
        stOpenModal('作答详情 · ' + rec.name,
            '<div class="st-mb-meta">' +
            '<span>学生：<b>' + stEsc(student.name) + ' (' + student.id + ')</b></span>' +
            '<span>学科：<b>' + stEsc(rec.subject) + '</b></span>' +
            '<span>提交日期：<b>' + stEsc(rec.date) + '</b></span>' +
            '<span>班名：<b>' + rec.rank + '</b></span>' +
            '<span>得分：<b>' + rec.score + ' / ' + rec.full + '</b></span>' +
            '<span>得分率：<b>' + rate + '%</b></span>' +
            '</div>' +
            '<div class="st-mb-section-title">作答内容（演示摘录）</div>' +
            '<div class="st-mb-essay">Dear Jim,<br>How is everything going? I am writing to tell you about our school sports meeting held last Friday. It was a great success. …<br><br>（原型演示：此处展示该生完整作答原文与逐题得分明细）</div>' +
            '<div class="st-mb-op-row"><button class="st-mb-btn ghost" data-st-close="1">关闭</button><button class="st-mb-btn primary" data-st-close="1">查看智批报告</button></div>');
    }

    function stModalImage(name) {
        stOpenModal('作答图像 · ' + name,
            '<div class="st-mb-meta"><span>来源：<b>扫描原图</b></span><span>状态：<b>已识别</b></span></div>' +
            '<div class="st-mb-image-ph"><i class="far fa-image"></i><span>原型演示：此处展示学生作答扫描原图（支持缩放与旋转）</span></div>');
    }

    /* ---------------- 导出 ---------------- */
    function stExportCsv(filename, rows) {
        const csv = '\uFEFF' + rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
        stToast('已导出：' + filename);
    }

    function stExportHomework() {
        const student = stCurrentStudent();
        const records = stHomeworkInRange(stGenHomework(student, stState.subject));
        const rows = [['学科', '作业名称', '提交日期', '班名', '满分', '得分', '均分差', '得分率']];
        records.forEach((r) => {
            rows.push([r.subject, r.name, r.date, r.rank, r.full, r.score,
                stFmtDiff(Math.round((r.score - r.classAvg) * 100) / 100),
                Math.round(r.score / r.full * 1000) / 10 + '%']);
        });
        stExportCsv(student.name + '-' + stState.subject + '作业记录.csv', rows);
    }

    /* ---------------- 视图切换（sub-nav） ---------------- */
    function stShowView(name) {
        const isTrack = name === 'track';
        st$('subjectView').style.display = isTrack ? 'none' : '';
        st$('studentTrackView').hidden = !isTrack;
        document.querySelectorAll('.sub-nav-item').forEach((i) => {
            i.classList.toggle('active', i.dataset.view === name);
        });
        if (isTrack) {
            // ECharts 需容器可见后才能正确测量宽度，下一帧再渲染
            setTimeout(() => { stRenderTrendChart(); if (stTrendChart) stTrendChart.resize(); }, 0);
            const body = document.querySelector('.content-body');
            if (body) body.scrollTop = 0;
        } else {
            // 学科学情视图重新显示：视图隐藏期间的窗口 resize 会使页签内图表尺寸失效
            setTimeout(refreshActiveTabCharts, 0);
        }
    }

    /* ---------------- 事件绑定 ---------------- */
    function stBindEvents() {
        // sub-nav 视图切换
        document.querySelectorAll('.sub-nav-item').forEach((item) => {
            item.addEventListener('click', () => {
                const v = item.dataset.view;
                if (v === 'subject' || v === 'track') stShowView(v);
                else stToast('原型演示：「' + item.textContent.trim() + '」模块待接入');
            });
        });

        // 学生列表点击（事件委托）
        st$('stStudentList').addEventListener('click', (e) => {
            const li = e.target.closest('.st-student-item');
            if (!li) return;
            const id = Number(li.dataset.id);
            if (id !== stState.studentId) {
                stState.studentId = id;
                stState.hwPage = 1;
                stRenderStudentList();
                stRenderStudentHeader();
                stRefreshData();
            }
        });

        // 搜索 / 分组
        st$('stSearchInput').addEventListener('input', function () {
            stState.search = this.value;
            stRenderStudentList();
        });
        st$('stGroupFilter').addEventListener('change', function () {
            stState.group = this.value;
            stRenderStudentList();
        });

        // 星标切换
        st$('stStarBtn').addEventListener('click', () => {
            const s = stCurrentStudent();
            s.starred = !s.starred;
            stRenderStudentHeader();
            stRenderStudentList();
            stToast(s.starred ? '已加入星标学生' : '已取消星标');
        });

        // 数据页签：作业 / 考试 / 错题本
        st$('stDataTabs').addEventListener('click', (e) => {
            const tab = e.target.closest('.st-data-tab');
            if (!tab) return;
            stState.tab = tab.dataset.tab;
            stRenderStudentHeader();
        });

        // 考试-历次学情统计：学科页签切换（未参加学科禁用不可点）
        st$('stExamSubjectTabs').addEventListener('click', (e) => {
            const t = e.target.closest('.st-exam-sub-tab');
            if (!t || t.classList.contains('disabled') || t.classList.contains('active')) return;
            stState.examSubject = t.dataset.sub;
            stRenderExamHistory();
        });

        // 考试-历次学情统计：表格 / 折线图视图切换
        st$('stExamBtnTable').addEventListener('click', () => {
            if (stState.examView === 'table') return;
            stState.examView = 'table';
            stRenderExamHistory();
        });
        st$('stExamBtnLine').addEventListener('click', () => {
            if (stState.examView === 'line') return;
            stState.examView = 'line';
            stRenderExamHistory();
        });

        // 考试-折线图指标切换（个人得分 / 班级排名 / 年级排名，排名倒轴）
        st$('stExamRankSelect').addEventListener('change', (e) => {
            stState.examMetric = e.target.value;
            if (stState.examView === 'line') stRenderExamTrendChart();
        });

        // 考试-历次学情统计导出 CSV
        st$('stExamHistoryExport').addEventListener('click', stExportExamHistory);

        // 作业表格学科切换（注意：不能用箭头函数 + this，严格模式下 this 为 undefined）
        st$('stSubjectSwitch').addEventListener('click', (e) => {
            const chip = e.target.closest('.st-sub-chip');
            if (!chip) return;
            stState.subject = chip.dataset.subject;
            stState.hwPage = 1;
            st$('stSubjectSwitch').querySelectorAll('.st-sub-chip').forEach((c) => c.classList.toggle('active', c === chip));
            stRenderHomeworkTable();
        });

        // 日期区间弹层
        st$('stDateDisplay').addEventListener('click', (e) => {
            e.stopPropagation();
            st$('stDatePop').classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.st-date-wrap')) st$('stDatePop').classList.remove('show');
        });
        st$('stDateApply').addEventListener('click', () => {
            const s = st$('stDateStart').value;
            const en = st$('stDateEnd').value;
            if (!s || !en) { stToast('请选择完整的起止日期'); return; }
            if (s > en) { stToast('开始日期不能晚于结束日期'); return; }
            stState.rangeStart = s;
            stState.rangeEnd = en;
            stState.hwPage = 1;
            st$('stDateText').textContent = s + ' ~ ' + en;
            st$('stDatePop').classList.remove('show');
            stRenderHomeworkTable();
            stRenderTrendChart();
        });
        st$('stDateReset').addEventListener('click', () => {
            st$('stDateStart').value = '2026-03-29';
            st$('stDateEnd').value = '2026-09-29';
        });

        // 显示排名
        st$('stRankToggle').addEventListener('change', function () {
            stState.rankVisible = this.checked;
            stRenderHomeworkTable();
        });

        // 分页（事件委托）
        st$('stHwPagination').addEventListener('click', (e) => {
            const el = e.target.closest('[data-pg]');
            if (!el || el.classList.contains('disabled') || el.classList.contains('active')) return;
            const records = stHomeworkInRange(stGenHomework(stCurrentStudent(), stState.subject));
            const pages = Math.max(1, Math.ceil(records.length / ST_PAGE_SIZE));
            if (el.dataset.pg === 'prev') stState.hwPage = Math.max(1, stState.hwPage - 1);
            else if (el.dataset.pg === 'next') stState.hwPage = Math.min(pages, stState.hwPage + 1);
            else stState.hwPage = Number(el.dataset.pg);
            stRenderHomeworkTable();
        });

        // 导出 / 电子作业本（考试视图导出按钮已随二期重构移除，不再绑定）
        st$('stExportBtn').addEventListener('click', stExportHomework);
        st$('stMistakeExport').addEventListener('click', () => stToast('原型演示：错题本导出'));
        st$('stEbookBtn').addEventListener('click', () => stToast('原型演示：打开 ' + stCurrentStudent().name + ' 的电子作业本'));

        // 作业表格操作（事件委托）
        st$('stHwBody').addEventListener('click', (e) => {
            const detail = e.target.closest('[data-detail]');
            if (detail) { stModalDetail(detail.dataset.detail); return; }
            const image = e.target.closest('[data-image]');
            if (image) { stModalImage(image.dataset.image); return; }
            const hw = e.target.closest('[data-hw]');
            if (hw) stModalDetail(hw.dataset.hw);
        });

        // （考试旧表格 stExamBody 已随二期重构移除，操作绑定同步移除）

        // 错题本点击
        st$('stMistakeList').addEventListener('click', () => stToast('原型演示：打开错题详情'));

        // 错题本学科筛选
        st$('stMistakeSubject').addEventListener('click', function (e) {
            const chip = e.target.closest('.st-sub-chip');
            if (!chip) return;
            stState.mistakeSubject = chip.dataset.msub;
            this.querySelectorAll('.st-sub-chip').forEach((c) => c.classList.toggle('active', c === chip));
            stRenderMistakeList();
        });

        // 图表学科切换
        st$('stChartSubject').addEventListener('click', function (e) {
            const chip = e.target.closest('.st-chart-sub');
            if (!chip) return;
            stState.chartSubject = chip.dataset.subject;
            this.querySelectorAll('.st-chart-sub').forEach((c) => c.classList.toggle('active', c === chip));
            stRenderTrendChart();
        });

        // 图表指标切换（得分 / 得分率）
        st$('stMetricSelect').addEventListener('change', function () {
            stState.metric = this.value;
            stRenderTrendChart();
        });



        // 弹窗关闭
        st$('stModalClose').addEventListener('click', stCloseModal);
        st$('stModalOverlay').addEventListener('click', (e) => {
            if (e.target === st$('stModalOverlay')) stCloseModal();
        });
        st$('stModalBody').addEventListener('click', (e) => {
            if (e.target.closest('[data-st-close]')) stCloseModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') stCloseModal();
        });

        // 窗口尺寸变化同步图表
        window.addEventListener('resize', () => {
            if (!st$('studentTrackView').hidden) {
                stTrendChart?.resize();
                stExamBarChart?.resize();
                stExamTrendEChart?.resize();
            }
        });
    }

    /* ---------------- 汇总刷新 ---------------- */
    function stRefreshData() {
        stRenderHomeworkTable();
        stRenderExamView();
        stRenderMistakeList();
        stRenderTrendChart();
    }

    /* ---------------- init ---------------- */
    function stInit() {
        stRenderStudentList();
        stRenderStudentHeader();
        stRefreshData();
        stBindEvents();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', stInit);
    } else {
        stInit();
    }
})();

/* ================= PRD 查看器（内嵌需求文档 + 模块编号徽章联动定位） ================= */
// 与《学科学情（班级层）-PRD.md》同源；章节正文 body 唯一格式为 Markdown（页内渲染 / 编辑 / 导出导入同源）。
// 页面各模块标题旁的编号徽章（XK-nn / ST-nn）点击后自动展开抽屉并定位、高亮对应章节。

(function () {
    'use strict';

    const PRD_GROUPS = [
        { key: 'XK', name: '一、学科学情' },
        { key: 'ST', name: '二、学生追踪' },
        { key: 'CALC', name: '三、指标口径与计算公式' },
        { key: 'CHG', name: '附、更新记录' }
    ];

    // 导出 Markdown 文档的标题与文件名前缀：首行 = PRD_APP_NAME + 产品需求文档（PRD），文件 <PRD_EXPORT_NAME>-yyyyMMdd-HHmm.md
    const PRD_APP_NAME = '学科学情（班级层）';
    const PRD_EXPORT_NAME = '学科学情（班级层）-PRD';

    // 章节 body 一律为 Markdown 原文（逐行字符串数组 join('\n')），不要写成 HTML 模板字符串
    const PRD_SECTIONS = [
        {
            id: 'XK-01', group: 'XK', title: '全局导航与视图框架',
            body: [
                '- **范围**：学情分析新增「学科学情」；按选定周期的作业与考试数据做知识点分析并输出教学建议（班级口径）。',
                '- **互斥显示**：两侧视图同一时刻只显示一侧；切回页签须重绘该页图表，否则因容器此前不可见而空白。',
                '- **前置条件**：作业与考试数据须打通，未打通时周期汇总、顽固判定与前序归因均不成立。',
                '- **一期边界**：校级报告、班级报告仅占位入口，不实现。'
            ].join('\n')
        },
        {
            id: 'XK-02', group: 'XK', title: '顶部筛选栏',
            body: [
                '筛选条件对两个主页签全局生效。',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 学年 | 默认当前学年（演示 2025-2026）；下拉只列学年（含 2024-2025、2023-2024），不展示各学年所带年级班级；切换后按所选学年回查该班学生群体的作业与考试数据，年级班级选中保持不变，全量重算 |',
                '| 班级 | 默认当前学年任教班级（演示高二 1 班）；列表随所选年级的任教权限生成；「班级平均得分率」卡一期不展示（选「全部班级」本就无单一班级可算均值） |',
                '| 学科 | 范围为教务权限内学科，恒 ≥1 个：单学科固定不可切，多学科按列表切换，默认选中第一个；演示配三学科（数学、语文、英语）——语文无知识体系 → 切语文进入「无知识点」空态（XK-13），英语本周期无任何任务 → 切英语进入「无数据」空态，切回数学恢复原页签与图表 |',
                '| 时间 | 学年 / 月 / 周（默认）/ 自定义四档，档位切换对应日期控件显隐；月、周、自定义可跨学年选择（范围取教务权限数据并集）；档位与日期控件收在「学情来源与统计范围」弹窗顶部的时间条内，筛选栏只回显「时间范围 · 已选 N 份」胶囊，不再直放时间控件；周档胶囊文案为「年 + 第 x 周（起始日期）」（默认周显示 2026年第38周（09-14），结束日由自然周隐含，完整起止区间仅在弹窗周选择器右侧提示），默认档位为「周」，学生追踪-知识点分析的时间筛选与本页同档同周，两处默认值不得各写一套 |',
                '| 学情来源 | 筛选栏胶囊点开弹窗（XK-12）：顶部设统计时间范围、下方勾选作业 / 考试，一次设定；选择即时生效，取消不回滚；**作业 + 考试合计最多 20 份**，默认选中最近 20 份（两栏合并后按日期从新到旧，同日按列表原序、作业列在前）；**任务池按学科分开**：切换学科后两栏换成该学科在当前时间范围内的任务（演示：数学 24 份 / 语文 2 份 / 英语 0 份），各学科勾选状态互不影响、切回不变；任务池为空时两栏显示「暂无作业 / 暂无考试」与「已选 0 份」；数据时效：作业截止到前一天（不含今天），考试以完整学情发布为准 |',
                '| 掌握程度 | 「设置掌握程度」打开弹窗（XK-12）；档位全校共用并同步学生追踪；学科组长及以上可写，学科教师 / 班主任为只读查看（悬停提示联系学科组长） |',
                '',
                '> 已知限制：学科切换只重挂学情来源与空态，不重算学情汇总的周期数据——周期模块恒为数学那 6 场演示任务（2025-09-28 ~ 2025-12-11），因此切到语文（学情来源 2 份）时，汇总页的 KPI / 趋势 / 任务清单仍是数学口径；英语因任务池为 0 整块让位为空态，不受影响。',
                '> 已知限制：时间档位只改统计区间回显，不改演示周期任务集——周期模块恒为 6 场演示任务（2025-09-28 ~ 2025-12-11），与默认周 2026-W38 不同年，属原型演示数据的固有取舍；接入真实数据后按档位重取任务集。',
            ].join('\n')
        },
        {
            id: 'XK-03', group: 'XK', title: '主页签',
            body: [
                '- 两个主页签：学情汇总（默认）/ 知识点分析，同一时刻只显示一个面板。',
                '- 维度子导航：「知识点分析」激活时页签后展开维度 chip，维度项由学科配置决定；单维度学科不显示，超宽横向滚动；chip 仅显示维度名称，不带数量。',
                '- 切页签后补渲染面板内图表（隐藏期间不渲染）；页签只控制显示，不改变数据口径。'
            ].join('\n')
        },
        {
            id: 'XK-04', group: 'XK', title: '周期学情概览',
            body: [
                '位置：学情汇总页签。统计区间 = 当前时间档位区间（默认周 2026-W38 = 09-14 ~ 09-20，与筛选栏胶囊同源），展示纳入任务数（作业/考试分列）。维度口径与维度切换解耦：两卡都不随维度切换，且同源于本周期题目挂接集合（定义见 CALC-01 的 `mSet`）——达标率取该集合内掌握度达标的节点占比，顽固薄弱取该集合内满足「≥3 场失分率 ≥40%」者（含能力末级节点）。两卡同源但不可互推：一个看掌握档，一个看连续失分次数。',
                '',
                '| 卡 | 口径 |',
                '| --- | --- |',
                '| 平均得分率 | 各次任务班级得分率的算术平均（按任务次数，不按分值加权） |',
                '| 稳定度 | 100 − 各次得分率的总体标准差，越高越稳；仅 `n` ≥ 2 时计算，仅 1 次时卡值与副行置「—」并由副行写明原因 |',
                '| 知识点达标率 | 本周期题目挂接集合（`mSet`）中掌握度 ≥ 达标线的节点数 ÷ 集合节点数（挂接集合 = 题目挂接的末级知识点 + 有派生值的能力末级节点；不是全树末级节点，集合内不设「无证据」节点、不做证据过滤）；达标 / 薄弱 / 未掌握三类一律正算、互不反算；阈值随掌握档位联动；无知识点学科（体系未接入）无数据，置「—」；点击下钻明细模块 |',
                '| 顽固薄弱知识点 | 挂接集合内同一节点 ≥3 次不同任务失分率 ≥40%（含能力末级节点）；无知识点学科（体系未接入）无数据，置「—」；点击下钻热力演进 |',
                '| 提交率 | 实交人次 ÷ 应交人次 × 100，应交人次 = 班级人数 × 任务数（不设迟交单列，迟交计入已交） |',
                '',
                '**周期结论**：由声明式规则表驱动，每条规则定义「出现条件 / 语义色 / 文案模板」，数字按当次统计实时计算。',
                '',
                '| 规则 | 出现条件 | 语义色 | 文案要点 |',
                '| --- | --- | --- | --- |',
                '| 趋势 | 必出 | 恒蓝 | 平均得分率、首末变化（升绿降红）+ 趋势档位：升 ≥3 个百分点显著回升 / 升 1~3 缓慢回升 / 相差 1 个点内基本持平 / 降 1~3 缓慢下滑 / 降 ≥3 明显下滑 |',
                '| 稳定度 | `n` ≥ 2 时必出（仅 1 次时整条不出） | 不设语义色（只给数值与文字后缀） | 稳定度、标准差、最高最低与极差；后缀判定指标：`σ` ≥5 → 波动偏大，提升尚未稳定；3 ≤ `σ` <5 → 波动中等，起伏偏大；`σ` <3 → 表现稳定。`σ` = 各次班级得分率的总体标准差（除以 n），保留 1 位小数后比较。**`n` = 1 时 `σ` 恒为 0、稳定度恒为 100，是「只考一次所以极其稳定」的假结论，故 n < 2 时整条不生成**（见 CALC-01 稳定度行） |',
                '| 年级对比 | 必出 | 胜率 ≥60% 绿 / <40% 红 / 其余琥珀 | N 次任务中 X 次高于年级均值；落后清单逐条列「任务名（班级% vs 年级%）」；考试另行统计领先场次 |',
                '| 顽固薄弱 | 全维度末级顽固非空 | 恒红 | 命中数 + 名单（含能力维度）+ 判定口径；定性「结构性问题，建议专项复习而非重复讲题」 |',
                '| 行动建议 | 全维度末级顽固非空 | 恒琥珀 | 针对平均失分率最高的一项优先安排专项课时；验证目标失分率降至 40% 以下 |',
                '',
                '- **得分趋势图**：本班得分率（蓝实线，考试三角、作业圆点）与年级得分率（灰虚线）双折线。**只看本班有成绩的场次**：得分率缺失（未批改 / 缺考 / 本班未参加）或实交 0 人的场次整场剔除，x 轴不占位，也不进均值 / 极值 / 趋势判定 / 年级对比；剔除不上任何提示、不报剔除数量（静默剔除，页面只呈现纳入的场次）。',
                '- **任务清单**：列头可排序。每行「首要薄弱点」= 该场任务**已考查末级知识点中得分率最低**者（得分率 = 100 − 失分率，同一末级知识点挂多题时按分值加权）；并列最低的全部展示、顿号分隔；列宽不足截断为「…」，悬停单元格弹出气泡显示全部（并列时标注并列项数）；该场无挂接末级知识点置「—」。合计行口径不同：取 `mSet` 内周期累计失分率最高的一项（考核项 / 能力末级节点口径，与卡4 顽固薄弱同源），悬停同样显示气泡说明。',
                '- **查看明细分流**：作业 → 作业讲评页，考试 → 试卷讲评页，携带该行任务标识落地到具体任务；跳转前按角色判定讲评页菜单权限，无权限不跳转并提示「暂无查看权限」（约 2.2 秒消失，入口仍可见）；原型阶段点击仅提示「打开作业详情」，真实跳转与权限判定待讲评模块接入。'
            ].join('\n')
        },
        {
            id: 'XK-05', group: 'XK', title: '维度切换与摘要卡',
            body: [
                '- **维度切换**：chip 组内嵌主页签栏（「知识点分析」页签后展开），切换整页维度（标题、卡片、目录、树、表格、图谱、诊断联动）；两维度功能一致；单维度学科不渲染，≥3 维横向滚动。',
                '',
                '| 卡 | 口径与交互 |',
                '| --- | --- |',
                '| 卡1 周期已检测知识点 / 考核项数量 | 知识点：有检测证据（本期任务或历史考试）的节点数，不随「查看全部知识点」开关变化；能力：非根节点总数；无点击交互 |',
                '| 卡2 未掌握数量 | 掌握度低于未掌握阈值（默认 60%）的节点数，随档位联动；无点击交互 |',
                '| 卡3 共性错题数 | 一期隐藏（页面结构保留），二期恢复；清单仅保留历史错题数据，本版不提供题目生成或组卷 |',
                '| 卡4 班级平均得分率 | 一期隐藏（页面结构保留）；原口径：周期平均得分率，仅选中具体班级时显示 |',
                '| 卡5 年级平均得分率 | 一期隐藏（页面结构保留）；原口径：纳入任务的年级得分率均值 |',
                '| 卡6 顽固薄弱项 | 顽固薄弱项数量，徽章「≥3次失分率≥40%」；点击切换热力演进视图并脉冲高亮顽固行 |'
            ].join('\n')
        },
        {
            id: 'XK-06', group: 'XK', title: '知识点分析明细',
            body: [
                '- **标题联动**：模块标题随维度显示「知识点分析明细」或「能力分析明细」，主页签名恒为「知识点分析」。',
                '- **统一目录**：一级节点多选开关 + 「已开/总数」计数 + 覆盖徽章「已考 x/y」（子树有检测证据节点数 ÷ 子树节点总数）；关闭项灰显加删除线，再次点击恢复，只影响展示层；零覆盖一级模块默认隐藏，勾选「查看全部知识点」后显示（琥珀提醒，得分率位改「未检测」）；目录色点 = 该模块掌握度档位色，无证据恒灰，不按模块类型取色。',
                '- **查看全部知识点**：默认不勾选，仅知识点维度渲染；勾选后目录、树状图、表格、关联图谱显示全部 111 个节点；统计口径（摘要卡、KPI、诊断计数、教学建议）不随开关变化，属统计红线；知识点与能力两个维度的开关状态分别记忆。',
                '- **树状图（默认）**：节点按掌握度档位着色；暂无证据与未学恒灰（勾选后仍灰，悬停提示证据状态）；有历史得分的按历史得分率着色；底部图例随掌握档位实时生成。',
                '- **表格**：层级页签「全部/一级/二级/三级」；不显示检测状态列；无本期证据的行数值显示「—」，未知不算未掌握。',
                '- **关联图谱**：深度一级 / 二级 / 三级（默认）；关系类型不给筛选开关（关联关系按需加载、数据量过大无法一次性取全，画布固定按默认口径渲染：前置·后续 + 树状结构）；另有标签策略（简洁 / 自动 / 全显，控制画布文字说明）、仅看关联、力导向 / 放射布局。画布只渲染知识点节点及其间边，能力、题型、方法、易错点四类关联对象只在节点详情面板的关联清单出现，不占节点也不连边（清单显示口径见下节「详情面板关联清单显示口径」）；节点填充色 = 掌握度档位色，断层节点改红色描边 + 红晕 + 加粗线宽（填充仍表掌握度）；断层红边只画有证据的前置关系；统计条只给两个数字「知识点 当前显示数 / 总数」（总数不随目录模块开关变化，目录隐藏模块时只有显示数减少；未检测数量与口径见悬停提示）。',
                '- **导出**：按当前维度、层级、目录过滤后的同口径数据导出 CSV（带 BOM），含检测状态列。',
                '',
                '**详情面板关联清单显示口径**',
                '',
                '点击画布节点打开节点详情面板。面板自上而下：层级标签（一级 / 二级 / 三级知识点）+ 节点周期得分率、节点名、层级路径、两个统计项、清单区；节点无本期证据时头部改显「未检测」灰字，未学与已学无证据的悬停文案不同。统计项固定两项——「关联关系 N」与「子节点 N」，同时是清单切换入口；「前后序关联诊断」按钮只在关联关系清单出现，子节点清单不出现；切换节点时默认回到关联关系清单。',
                '',
                '关联关系固定 8 组、按序渲染；某组无数据则整组不渲染，组标题后带该组条数。所有关系类型的对端都是知识点，只是分属不同维度（知识点树 / 能力树 / 题库标签），行尾一律取对端自己的周期得分率：',
                '',
                '| 分组（按序） | 对端维度 | 行尾得分率 |',
                '| --- | --- | --- |',
                '| 1 前置知识 | 知识点树 | 该前置自己的周期得分率 |',
                '| 2 后续知识 | 知识点树 | 该后续自己的周期得分率 |',
                '| 3 易混淆知识点 | 知识点树 | 该点自己的周期得分率 |',
                '| 4 考查能力 | 能力树 | 该能力自己的周期得分率（按能力标签挂接分值加权） |',
                '| 5 依赖能力 | 能力树 | 同上，取该能力自己的分 |',
                '| 6 考查题型 | 题库标签 | 恒出「-」 |',
                '| 7 常用方法 | 题库标签 | 恒出「-」 |',
                '| 8 易错点 | 题库标签 | 恒出「-」 |',
                '',
                '行格式（8 组通用）：',
                '',
                '- 一行 = 行首色点 + 名称 + 行尾周期得分率；行内不挂层级或类型标签胶囊，身份由分组标题表达（面板窄，标签会挤压名称）。',
                '- 行首色点取对端自身掌握情况：无证据恒灰，仅有周期外历史证据时按历史得分率取色（与图谱同口径）；行尾数字按掌握档位着色、保留整数。',
                '- 得分率位只有两种结果：本期有作答证据 → 数字；本期无证据 / 未学 / 仅有周期外历史证据 → 「-」，三种情形的悬停文案不同。未知 ≠ 未掌握，禁止补 0 或写「未检测」冒充数值。',
                '- 不出现任何派生均值：「引用它的知识点均分」「关联点均值」不得冒充对端得分率——那是别的维度的分，不是这个对象的表现。',
                '- 每组最多列 8 行，超出显示「… 及另外 N 项」；统计项计数取全部条数，不受 8 行截断影响。',
                '- 断层标记只在「前置知识」组判定：当前节点未掌握（<60%）且前置 <70% 时行加红底与「断层」标记（与画布断层红边同源）。',
                '- 能力行取该能力自己维度的周期得分率，按该能力标签挂接题目的分值加权，时间衰减与知识点同口径。',
                '- 题库未回传题型 / 方法 / 易错点标签的作答挂接，这三组在真实数据上恒为「-」；不得用关联知识点均分顶替。',
                '',
                '点击与空态：',
                '',
                '- 点击行选中该对端：知识点或能力 → 换为该对象的详情面板；题型 / 方法 / 易错点不在任何树内 → 只在画布上脉冲高亮，不换面板。',
                '- 关联关系为空出「该知识点暂未维护关联关系」；子节点为空出「该知识点暂无直接子节点」；未选中节点时面板出「点击图谱中的节点 / 查看知识点关联详情」。',
                '',
                '能力详情（能力作为知识点被点开时）：',
                '',
                '- 头部为「一级 / 二级 / 三级能力」+ 该能力自己的周期得分率；无题目挂接该能力标签时出「未检测」。',
                '- 两个统计项：「关联知识点 N」（同一知识点同时挂考查与依赖只计一次）、「子能力 N」。',
                '- 两个清单「挂接为考查能力的知识点」「挂接为依赖能力的知识点」按关系类型分列，行尾出各知识点自己的周期得分率；同一知识点同时挂两类时两个分组都出现，计数不重复。两个清单都是全量引用集，不等于薄弱子集；规则 6 只看该能力自身得分率，不计算依赖侧薄弱占比。',
                '- 子能力清单行尾出子能力自己的周期得分率；无子能力出「该能力暂无子能力」。',
                '- 行点击进入对应详情；能力不在画布上画点画线，因此不提供「前后序关联诊断」入口。',
                '',
                '**节点得分率**：按时间衰减加权计算——单场得分率 = 100 − 该场失分率，权重 = 0.5 的（距周期结束天数 ÷ 半衰期 30 天）次幂，加权求和后除以权重之和。完整步骤、数值示例、边界与口径边界见 XK-06A；热力演进累计列用未加权的有效场次算术平均，两者不可互相引用。',
                '',
                '**热力演进**',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 单元格 | 失分率五档着色：<20% 轻度 / 20~40% 中度 / 40~60% 较重 / 60~75% 严重 / ≥75% 极重；五档固定，不随掌握档位的 3 档 / 4 档切换；0% 单独一档（与未考查区分；失分率与掌握度是两套口径，40% 分界是得分率 60% 未掌握线的镜像，属固定锚点） |',
                '| 累计列 | 有效场次失分率的算术平均，不做时间衰减；得分率 = 100 − 失分率 |',
                '| 顽固判定 | 失分率 ≥40% 的场次达到 3 次及以上（与摘要卡同名口径） |',
                '| 行尾判定章 | 顽固 / 反复 / 偶发 / 恶化 / 回升 / 稳定六种，规则见下节「行尾判定章：六态判定规则」 |',
                '',
                '**行尾判定章：六态判定规则**',
                '',
                '判定按固定顺序短路，先命中先定档。先数重度场次：**H = 本行有效考查场次中失分率 ≥40% 的次数**，再按下表依次命中——H ≥ 3 判顽固、H = 2 判反复、H = 1 判偶发；只有 H = 0（全程没有任何一场失分率 ≥40%）时才进入趋势判定，用前后两半段均值差 Δ 分出恶化 / 回升 / 稳定。',
                '',
                '| 判定章 | 触发条件 | 章面文字 | 悬停判定依据 |',
                '| --- | --- | --- | --- |',
                '| 顽固 | H ≥ 3 | 顽固 · H 次 | H 次失分 ≥40%，结构性薄弱，重复讲题无效，建议专项课时 |',
                '| 反复 | H = 2 | 反复 | 2 次失分 ≥40%，顽固苗头，需盯紧后续任务 |',
                '| 偶发 | H = 1 | 偶发 | 仅 1 次重度失分，倾向偶发（题难 / 粗心），暂不专项处理 |',
                '| 恶化 | H = 0 且 Δ ≥ 5 | 恶化 | 后半段失分均值较前半段 +Δ%，失分加重，建议尽快介入 |',
                '| 回升 | H = 0 且 Δ ≤ −5 | 回升 | 后半段失分均值较前半段 Δ%，失分收窄，前期干预在起效 |',
                '| 稳定 | H = 0 且 Δ 落在 −5 与 5 之间 | 稳定 | Δ ≠ 0 时显示「前后两半均值差 ±Δ%，基本稳定」；Δ = 0 时显示「前后两半均值持平」 |',
                '',
                '**趋势差 Δ 的算法**',
                '',
                '1. 取本行**实际考查**的场次（格子为「·」的未考查场次直接跳过，不按 0 计入），按任务日期正序排成 v₁ … vₙ；',
                '2. 前半段 = 前 ⌊n ÷ 2⌋ 场，后半段 = 其余场次；n 为奇数时中间那一场归后半段；',
                '3. 两段各取算术平均——不按分值加权，也不做时间衰减；',
                '4. Δ = 后半段均值 − 前半段均值，四舍五入保留 1 位小数；',
                '5. Δ ≥ 5 判恶化（失分变重）；Δ ≤ −5 判回升（失分收窄）；其余判稳定。n = 1 时无两段可比，Δ 记为 0，直接判稳定。',
                '',
                '**六态验算示例**（序列为按时间正序的失分率 %）',
                '',
                '| 考查序列 | 计算 | 判定 |',
                '| --- | --- | --- |',
                '| 55 / 30 / 45 / 38 / 52 | H = 3（55、45、52），趋势不参与 | 顽固 · 3 次 |',
                '| 60 / 15 / 10 | H = 1；趋势虽为 Δ = 12.5 − 60 = −47.5 | 偶发（趋势被优先级吞并） |',
                '| 38 / 22 / 30 / 18 | H = 0；前半 30，后半 24，Δ = −6 | 回升 |',
                '| 12 / 20 / 26 / 18 / 32 | H = 0；前半 16，后半 25.3，Δ = +9.3 | 恶化 |',
                '| 20 / 25 / 22 | H = 0；前半 20，后半 23.5，Δ = +3.5 | 稳定 |',
                '',
                '**边界与已知取舍**',
                '',
                '- **优先级吞并**：趋势只在 H = 0 时生效。只要本行出现过 1 次及以上重度失分，判定章就只回答「这块是否结构性薄弱」，不回答「是否在好转」。因此「回升」不等于「顽固项在好转」——它只描述全程失分率均 <40% 的行。要判断顽固项是否收窄，看矩阵末两列数值或行悬停叙事里的「最近一次」值。',
                '- **考查场次的半，不是任务数的半**：未考查场次不参与前后切分，n 只数实际考到的次数；同一行在一场未考查的周期里，切分点会随之平移。',
                '- **奇数取整方向**：n 为奇数时中间一场归后半段（n = 3 即「前 1 场对后 2 场」，n = 5 即「前 2 场对后 3 场」），让「最近」一侧多占一场。',
                '- **阈值含等号**：Δ = 5 判恶化，Δ = −5 判回升；Δ 先四舍五入保留 1 位小数再比较，4.9 仍判稳定。',
                '- **0% 与「·」不可混同**：0% 是一场有效考查且无失分，会拉低所在段均值、把走势推向「回升」；「·」是未考查，直接跳过，不影响判定。',
                '- **与累计列无关**：累计列（有效场次算术平均）只决定行排序与「最突出短板」，不参与六态计算。两者可以背离——长周期累计偏高但近两场在下行，判定章照样可能是顽固。',
                '- **必有且仅有一态**：六态互斥，考查场次 ≥1 的行必命中一态；行首「顽固」标记与判定章「顽固」同源（同为 H ≥ 3），不是两套判定。',
                '- **口径同源**：摘要卡6 顽固薄弱项、周期结论的顽固薄弱规则都取 H ≥ 3，与判定章同一阈值，改动须三处同改。',
                '',
                '**底部结论生成规则**（按当次数据实时生成，无固定文案）',
                '',
                '| 取数项 | 规则 |',
                '| --- | --- |',
                '| 统计行数 | 当前维度可展示的考核项行数；目录关闭的模块不计入，「共 N 个」同步变小 |',
                '| 顽固数 | 可展示行中命中顽固的行数，与行首「顽固」标记同源 |',
                '| 顽固名单 | 命中行按表格顺序（累计失分率降序）顿号连接，不按命中场次排序 |',
                '| 最突出短板 | 固定取表格首行（累计失分率最高）的名称与累计值，可以不是顽固项 |',
                '| 累计失分率 | 有效场次失分率的算术平均取整，不做时间衰减；与周期得分率加权口径不同，两者不可互相引用 |',
                '',
                '| 分支 | 触发条件 | 文案 |',
                '| --- | --- | --- |',
                '| 无可展示行 | 目录一级模块全部关闭 | 当前目录下没有可展示的知识点（或能力），请恢复左侧已关闭的模块后再查看 |',
                '| 有顽固项 | 顽固数 > 0 | 共 N 个知识点，其中 X 个命中顽固薄弱：逐项点名；累计最高项失分率 Y% 为当前最突出短板，建议安排专项课时集中突破 |',
                '| 无顽固项 | 顽固数 = 0 且行数 > 0 | 共 N 个知识点，暂无顽固薄弱项（≥3 次失分率 ≥40%），整体失分以偶发性为主，保持当前教学节奏 |',
                '',
                '> 取数顺序：先按目录过滤行，再算累计失分率与顽固标记，最后按累计失分率降序排列，因此首行一定是当前可展示行中累计失分率最高的一项。'
            ].join('\n')
        },
        {
            id: 'XK-06A', group: 'XK', title: '周期得分率与时间衰减模型',
            body: [
                '**要解决的问题**：同一知识点在一个周期内常被多次考查。直接取算术平均，两个月前的一次低分会与上周的一次高分同权，已经补上的漏洞被旧证据继续拖着，教师看到的掌握状态滞后于现实。时间衰减模型以「周期结束日」为锚点，越靠近锚点的证据权重越高。',
                '',
                '**计算步骤**',
                '',
                '1. 单场知识点得分率（`qRate`）：作业、考试两类任务已分别实现计算，本 PRD 不展开算式；下游只消费其结果，场次之间不再按分值加权；',
                '2. 距锚点天数 Δ = 周期结束日 − 该场任务日期（自然日，当日为 0 天）；',
                '3. 单场权重 w = 0.5 的（Δ ÷ H）次幂，H 为半衰期，默认 30 天，属后台常量、前端不开放配置；',
                '4. 周期得分率 = Σ（w × 单场得分率）÷ Σw，四舍五入保留 1 位小数；',
                '5. 加权结果按掌握档位映射为掌握状态（3 档 80 / 60，4 档 90 / 80 / 60）；达标线 = 「掌握」档下限，3 档与 4 档均为 80%——4 档的 90% 是「优秀」下限，不参与达标判定。',
                '',
                '**权重随距锚点时间的衰减（H = 30 天）**',
                '',
                '| 距周期结束 | 权重 w | 相对影响 |',
                '| --- | --- | --- |',
                '| 0 天（当天） | 1.000 | 与基准同权 |',
                '| 7 天 | 0.851 | 八成半 |',
                '| 15 天 | 0.707 | 七成 |',
                '| 30 天 | 0.500 | 半权（半衰期定义点） |',
                '| 45 天 | 0.354 | 约三分之一 |',
                '| 60 天 | 0.250 | 四分之一 |',
                '',
                '> 权重只用于同一周期内的相对比较：全部 w 同乘一个常数，结果不变，因此只看各场占比、不必关心绝对量级。锚点取周期结束日而非「今天」，是为了同一周期在任何一天打开都得到同一个得分率。',
                '',
                '**数值示例**（周期结束日 10-31，H = 30 天）',
                '',
                '| 任务 | 日期 | Δ | 权重 w | 单场得分率 | w × 得分率 |',
                '| --- | --- | --- | --- | --- | --- |',
                '| A | 10-03 | 28 天 | 0.524 | 60.0% | 31.4 |',
                '| B | 10-14 | 17 天 | 0.675 | 72.0% | 48.6 |',
                '| C | 10-28 | 3 天 | 0.933 | 88.0% | 82.1 |',
                '| 合计 | — | — | Σw = 2.132 | 算术均值 73.3% | Σ = 162.1 |',
                '',
                '- 周期得分率 = 162.1 ÷ 2.132 = **76.1%**，比算术均值高 2.8 个百分点：最近两场权重合计 1.608（占 75%），最远一场只占 25%。',
                '- 敏感性：把 A 改成 100%、C 改成 50% 后，算术均值 73.3% → 74.0%（几乎不动），加权结果 76.1% → 69.3%（下移 6.8 个百分点）——加权模型对最近一次的变化更敏感，这正是「学生最近补上了没有」要看的东西。',
                '',
                '**边界与豁免**',
                '',
                '| 情形 | 处理 |',
                '| --- | --- |',
                '| 周期内仅 1 场考查 | 直接取该场得分率（权重归一后为 1，与算术均值一致） |',
                '| 0 场考查（未挂接） | 该节点不在挂接集合内，因而不进达标率分母；不显示 0 与档位色（未知 ≠ 未掌握） |',
                '| 某场未考查该点 | 该场不参与，也不按 0 分计入（按 0 算会系统性压低得分率） |',
                '| 分值缺失 / 满分为 0 | 剔除该场并计入数据异常，不改变分母 |',
                '| 换周期或改时间档 | 全部场次按新锚点重算权重，不做增量复用 |',
                '| 同一任务多次批改改分 | 取最终生效成绩，一场任务只算一次 |',
                '| 半衰期调整 | 全量重算并留痕，历史报表不回溯改写 |',
                '',
                '**口径边界（不可混用）**',
                '',
                '| 位置 | 用的口径 |',
                '| --- | --- |',
                '| 树状图、表格、关联图谱的节点得分率与掌握状态 | 本模型加权值 |',
                '| 摘要卡班级 / 年级平均得分率、周期 KPI 平均得分率、稳定度 | 按任务次数的算术平均（不按分值、不加权） |',
                '| 热力演进单元格 | 单场失分率原值，不做聚合 |',
                '| 热力演进累计列、顽固判定、最突出短板、结论里的累计失分率 | 有效场次的算术平均，与加权口径互不引用 |',
                '| 达标率 | 分子为集合内加权得分率 ≥ 达标线的节点数，分母为 `mSet`（本周期题目挂接的末级知识点，加上关联知识点至少 1 个被挂接的能力末级节点），不是知识树的末级节点；三档正算，不得反算 |',
                '',
                '**口径选择理由与调参**',
                '',
                '- 用指数衰减而非线性衰减：线性衰减在半衰期处直接截断，会让「刚过窗口」的一次低分突然消失，产生断崖；指数衰减连续、单调、可累加。',
                '- 场次之间等权（只按时间衰减），不按分值或题量加权：掌握状态关心「这个点会不会」，不关心「这个点占多少分」，否则一道 12 分大题会主导判断。',
                '- 保留未加权均值：两个口径并列展示才能看出「近期是否偏离长期水平」，只给加权值会把波动藏起来。',
                '- 半衰期取 30 天：与月档统计周期对齐，一个月前的证据恰好半权；调大则旧证据久拖不散，调小则单次考试波动主导结论，调整须走后台常量并留痕。',
                '',
                '> 原型现状：树节点掌握度与得分率均为内置静态演示值，页面未实现本模型；以上为真实作业与考试数据接入后的计算规范，须由数据侧聚合产出，前端只负责展示与档位映射。'
            ].join('\n')
        },
        {
            id: 'XK-07', group: 'XK', title: '知识图谱诊断',
            body: [
                '> 本节只说明五类标签的**判断口径、排序计数、文案模板与降级规则**。关系清单见 XK-06、XK-12.3，阈值唯一定义见 CALC-01；原子章节已合并，避免重复维护。',
                '',
                '### 1. 通用规则',
                '',
                '- **数据范围**：当前学科、班级、周期与维度；失分率 = 100% − 得分率，掌握度按 CALC-01 计算。',
                '- **五标签独立判断**：同一知识点可同时进入顽固、断层、混淆等标签，不强制合并成唯一主因；教学建议在 XK-09 统一汇总。',
                '- **两类文案**：标签顶部说明与底部教学提示是固定文案；列表、计数、数据依据和建议由「固定模板 + 数据字段」生成，不依赖大模型。',
                '- **无证据不作结论**：暂无证据不等于 0 分、未掌握或未达标；缺关系与无问题必须分开描述。',
                '- **空态分开**：有数据但未命中显示「本周期暂无……」；所需关系或作答数据未接入显示「暂无法诊断」及缺失原因，不显示「本班无问题」。',
                '- **标签摘要**：固定拼接为「N 顽固 · N 断层 · N 混淆 · N 易错 · N 已达标」；计数为 0 的标签灰显但可点击。',
                '- **配色**：知识点名称按掌握度档位取色，无证据恒灰；动作与状态徽章按语义色，不按模块或关系类型取色。',
                '',
                '> 实现边界：五类标签已按本章同步页面。证据四态继续用于图谱、断层回溯和关联诊断，但不作为独立诊断标签。易混淆使用当前演示知识树中实际存在的同级节点及双方本周期独立得分率，在页面执行双端点 ID 无序归一、双端周期数据过滤、至少一侧低于未掌握线出卡、分级排序和固定依据文案；易错点使用 `pitfallRelationData` 演示关系及易错点 ID、独立得分率，页面执行双未掌握过滤、同一知识点合并多易错点、易错点得分率排序和双端展示。演示关系与得分率均非真实题库或阅卷接入。',
                '',
                '### 2. 五类标签总览',
                '',
                '| 标签 | 回答的问题 | 进入清单的核心条件 | 排序与计数 |',
                '| --- | --- | --- | --- |',
                '| 顽固 | 哪些错反复出现 | 同一考核项 ≥3 次不同任务失分率 ≥40% | 累计失分率降序，列表最多 5 项；徽标与当前列表同源 |',
                '| 断层 | 薄弱是否卡在前序 | 目标掌握度 <60%，有周期或历史证据，并进入前置回溯 | 目标掌握度升序，最多 5 项；徽标为「有根因数/断层数」 |',
                '| 混淆 | 哪对题库易混关系需要优先辨析 | A/B 均有本周期独立得分率，且至少一侧低于未掌握线 | 双弱优先，再按较低侧得分率升序，列表前 3 对；徽标为全部符合条件对数 |',
                '| 易错 | 哪个知识点关联的哪一步需要优先巩固 | 题库已维护易错关系；当前点与易错点均有本周期独立得分率，且均低于未掌握线 | 易错点得分率升序，再按知识点得分率升序，列表前 7 项；徽标为全部符合条件关系数 |',
                '| 已达标 | 哪些内容可减量维持 | 末级挂接单元掌握度 ≥ 达标线，且有效场次 ≥3 场 | 掌握度降序；徽标为已达标数 |',
                '',
                '### 3. 顽固',
                '',
                '**判断与计算**',
                '',
                '- `heavyCnt` = 失分率 ≥40% 的不同任务数，`heavyCnt ≥3` 才进入。',
                '- `avg` = 全部有效任务失分率的算术平均，四舍五入取整数；不是只平均 ≥40% 的任务。',
                '- `recent` = 时间顺序最后一个非空失分率；没有则不显示最近一次。',
                '- 强度分档只作内部优先级参考，见 CALC-01；本期不做概念、基础、方法、习惯、孤立五类病型，界面不出现病型徽章。',
                '',
                '**卡片文案**',
                '',
                '| 位置 | 生成模板 |',
                '| --- | --- |',
                '| 标题 | `{知识点}` +「顽固 · {heavyCnt} 次」；首项追加「优先专项」 |',
                '| 数据行 | `累计失分率 {avg}% · 命中 {heavyCnt}/{周期任务数} 任务` |',
                '| 最近表现 | 有值时追加 `· 最近一次 {recent}%` |',
                '| 建议 | 固定 `· 建议 同点巩固` |',
                '| 章节 | 固定前缀 `· ` + 知识点章节路径 |',
                '| 建议悬停 | 固定「统一建议（本期不区分病型）：先复盘该考核项各次失分题、归类错因，再用同知识点变式题连续 2 次复测，失分率降到 40% 以下即退出顽固名单」 |',
                '',
                '**教学建议**：名单非空时生成「专项突破」，模板为「N 个{维度}命中顽固薄弱（≥3 次失分率 ≥40%）：{名单}。统一建议：{统一建议全文}；重复讲题对结构性问题无效，建议安排专项课时。」',
                '',
                '**空态**：「本周期暂无顽固薄弱项（≥3 次失分率 ≥40%）」。',
                '',
                '### 4. 断层',
                '',
                '**判断与回溯**',
                '',
                '1. 候选为知识点树二级及以下、掌握度 <60%、有周期或历史作答证据的节点。',
                '2. 沿 `prerequisite` 前置关系回溯，每步选择掌握度最低的有证据前置；前置 ≥70% 即停止，最多回溯 8 层，并做环路保护。',
                '3. 暂无证据前置只记录为断点，不参与最弱前置比较，不得判为根因。',
                '4. 结果按「关系未建 → 根因在前序 → 前置无证据 → 前序已达标」顺序归类；链路按「根因 → 中间层 → 当前点」展示，节点附掌握度。',
                '',
                '**四态卡片文案**',
                '',
                '| 结果态 | 状态标签 | 处置文案模板 |',
                '| --- | --- | --- |',
                '| 前置关系未建 | `前置关系未建 · 无法归因` +「待标注」 | `处置：可直接针对 {当前点} 做专项巩固；前置归因待题库补充标注后自动升级。` |',
                '| 根因在前序 | `根因在前序：{根因点}` +「前置补练」 | `处置：先补 {根因点}（{根因掌握度}%），再讲 {当前点}。直接讲后者，学生会卡在前序步骤上。` |',
                '| 前置暂无证据 | `根因未知 · 前置暂无证据` +「前置诊断」 | `处置：前置「{断点列表}」暂无作答证据，先诊断再归因，不得直接判定为基础不牢。` |',
                '| 前序已达标 | `前序已达标 · 本点自身问题` +「同点巩固」 | `处置：可直接针对 {当前点} 做专项，前置节点均已达标。` |',
                '',
                '**联动文案**：点击卡片打开关联诊断抽屉；教学建议「前序补偿」依次使用有根因、有断点、关系未建三分支，完整模板见 XK-09。关系覆盖度只用于降级提示，不是独立诊断标签。',
                '',
                '**证据断点汇总**：断层区顶部固定显示回溯说明；存在「根因未知且至少一个前置暂无证据」的断层时，追加「N 个断层因前置暂无证据暂不能归因，请查看对应卡片安排前置诊断」。断点继续显示在对应卡片和关联诊断抽屉，不再另设全量证据 Tab、周期内考查清单或待诊断计数。',
                '',
                '**空态**：「本班无掌握度 <60% 且有作答证据的知识点，无需前序回溯」。',
                '',
                '### 5. 混淆',
                '',
                '#### 5.1 出卡与分级',
                '',
                '- **候选来源**：只使用题库已维护的易混淆关系；每对仅含同级 A/B 两端点，知识点、题点、微题点不得跨级混组。A→B 与 B→A 按端点 ID 无序归一去重；只有共同低分、共同失分或名称相似，不得自动创建易混对。同一节点内部的概念方向混淆记为该节点的易错点标签，不创建易混对。',
                '- **关系数据**：题库只维护 `pairId + level + aId/A + bId/B + source`，无需定义、口诀或第三关联知识点；本模块不使用题目级命中、选项映射、阅卷标注或学生 × 任务记录，也不生成命中人次、覆盖任务数、混淆方向等统计。',
                '- **周期得分率**：A/B 分别读取自身本周期独立得分率。历史证据、暂无证据和未学均视为未知；不得用当前点、关联点均分或历史得分率补位。',
                '- **出卡条件**：A/B 均有本周期独立得分率，且至少一侧低于未掌握线（默认 60%）。任一侧未知时不进入正式清单、Tab 徽标、排序或综合教学建议。',
                '- **分级**：双弱 = 两侧均未达标且至少一侧低于未掌握线；单弱 = 一侧低于未掌握线、另一侧达标。两侧均达标时不进入正式清单。',
                '- **排序与展示**：双弱优先、单弱其次；同级按较低侧得分率升序，再按 `pairId` 稳定排序，列表取前 3 对，徽标为全部符合条件对数。标题为 `{A} 易混 {B}`，A/B 分别显示自身周期得分率，右侧显示「{双弱或单弱} · 优先辨析」。',
                '- **结论边界**：得分率只用于确定题库中哪些易混关系需要优先辨析，不能证明学生已发生混淆，也不能识别混淆方向或具体概念错误。',
                '',
                '#### 5.2 卡片依据与数据降级',
                '',
                '| 双端数据状态 | 正式清单 | 关联抽屉与加练 |',
                '| --- | --- | --- |',
                '| 双端均有周期得分率，且至少一侧低于未掌握线 | 进入清单，显示双端得分率及分级 | 关系行显示「{分级} · 优先辨析」；加练依据显示符合优先辨析条件的对数 |',
                '| 任一端暂无周期得分率 | 不进入，未知不等于未掌握 | 保留关系及各自证据状态，不显示优先辨析；当前点非未学时可作预防性辨析 |',
                '| 双端均有周期得分率，但均不低于未掌握线 | 不进入 | 当前点非未学时可作预防性辨析，不生成正式诊断结论 |',
                '',
                '卡片固定显示「**判断依据：**题库易混关系 + 双端本周期独立得分率；仅用于确定辨析优先级，不代表学生已发生概念混淆」。不设置典型混淆表现、作答明细或题型统计栏目，不生成「把定义记反」「把公式混用」等具体学科解释。',
                '',
                '#### 5.3 辨析建议：先生成教学动作，不生成知识内容',
                '',
                '| 分级 | 通用建议模板 |',
                '| --- | --- |',
                '| 双弱 | `分别回顾 {A} 与 {B} 的适用条件，各选 1 道本周期代表错题，按「判断对象—适用条件—结论」进行对比，再由学生互讲差异。` |',
                '| 单弱 | `以 {较弱一侧} 为重点，选取同时涉及 {A} 与 {B} 的错题，按「判断对象—适用条件—结论」逐项对比，再完成 1 道变式复测。` |',
                '',
                '题库没有定义、口诀、公式或概念对比内容时，上述栏目标为「**通用辨析建议**」，只描述教学步骤。教师或教研后续可维护「对比要点、辨析建议、代表例题、审核状态」；审核通过后才展示为「教研辨析建议」，系统不得自动编造口诀或学科结论。',
                '',
                '默认采用确定性模板即可，不需要调用大模型。若后续使用大模型润色，只能重组已提供的结构化证据和教研内容，不得新增定义、公式、口诀、错误方向或例题答案；新增学科内容必须经教研审核。',
                '',
                '**教学建议**：「N 对易混淆需优先辨析，优先「{A} vs {B}」（较低侧 {X}%）。建议 10 分钟辨析课 + 学生互讲差异，替代无效刷题。」',
                '',
                '**空态**：有关系但双端得分率未满足出卡条件时显示「本周期暂无符合双端得分率条件的易混淆对」；关系未接入时显示「题库尚未提供易混淆关系，暂无法生成此类诊断」。',
                '',
                '### 6. 易错',
                '',
                '**判断口径**：易错点是题库维护的关联关系，不是阅卷标注或客观题现象。关系归一与双未掌握过滤以「知识点 × 易错点」为单元，同一关系的跨题型来源先归一；卡片展示以知识点为单元，同一知识点的多条符合条件关系合并为一张卡，右侧列出全部符合条件的关联易错点。诊断只使用双端本周期独立得分率，不使用命中人次、参与人次或命中率。当前原型读取 `pitfallRelationData` 演示关系。',
                '',
                '**出卡条件（双未掌握）**：同时满足以下条件才生成正式易错点诊断：①当前知识点有本周期独立得分率且低于未掌握线（默认 60%）；②题库已维护易错关联关系；③易错点有自身本周期独立得分率且低于同一未掌握线。关系是否成立由题库维护，得分率只决定是否进入诊断清单，不反向创建或修改关系。',
                '',
                '| 当前知识点 | 易错点 | 处理 |',
                '| --- | --- | --- |',
                '| 周期得分率 <未掌握线 | 独立周期得分率 <未掌握线 | 生成正式易错点诊断 |',
                '| 周期得分率 <未掌握线 | 独立周期得分率 ≥未掌握线 | 不生成易错点诊断，易错点不得描述为薄弱 |',
                '| 周期得分率 <未掌握线 | 暂无本周期独立得分率 | 不生成正式诊断，不计数、不排序、不生成教学建议 |',
                '| 当前知识点暂无本周期独立得分率 | 任意 | 不判断，不得以易错点得分率代替 |',
                '| 当前知识点周期得分率 ≥未掌握线 | 任意 | 不生成易错点诊断 |',
                '',
                '**易错点得分率**：每条易错关系至少提供「易错点 ID（`pitId`）」与可空的「易错点本周期独立得分率（`pitRate`）」。数值只读该易错点自身周期聚合结果；`null` 表示暂无数据，不等于 0 分，也不等于未掌握。不得以当前知识点得分率、关联均分或历史得分率替代。同一关系的多条来源记录必须返回同一 `pitId` 与 `pitRate`，不得按题型拆分或平均。',
                '',
                '**暂无数据展示**：易错点暂无周期数据只在关联关系详情中灰色显示「易错点暂无本周期独立得分率，暂不能判断是否共同未掌握」；不进入易错点清单和 Tab 徽标，不另设待诊断汇总。',
                '',
                '**实现边界**：当前原型已提供演示 `pitId + pitRate` 并启用双未掌握过滤；真实接入后按同一字段契约替换演示值，不再增加命中统计作为补充条件。',
                '',
                '**题型边界**：题型不参与出卡条件、关系归一、计数和排序，只作为题库关系的辅助情境。同一知识点合并关系后 `qts` 的首项为主要出现题型，卡片显示「主要出现：{题型}」，存在多类题型时追加类型数；未提供题型时隐藏该说明。',
                '',
                '**排序与计数**：正式清单按知识点得分率升序，再按最低关联易错点得分率升序，最后按知识点名称稳定排序；卡内易错点按自身得分率升序排列，同分按 `pitId`。列表取前 7 项，Tab 徽标为合并后符合条件的知识点数。',
                '',
                '**卡片文案与样式**',
                '',
                '| 位置 | 生成规则 |',
                '| --- | --- |',
                '| 关系结构 | 左侧「知识点：{kp}」→ 中间「常见易错」→ 右侧「易错点：{pit}」；多个符合条件关联易错点时右侧角色标签显示「易错点 × N」并逐行列出；两端使用独立底色与角色标签，不得仅以「关联：{kp}」表达 |',
                '| 关系语义 | 中间方向只区分关系两端，不表示前序、因果或掌握度传导；知识点与易错点名称均完整可读 |',
                '| 知识点指标 | 左侧名称下显示 `知识点得分率 {kpRate}%`，只取当前知识点本周期独立得分率 |',
                '| 易错点指标 | 单易错点在名称下显示 `易错点得分率 {pitRate}%`；多易错点每行行尾显示 `得分率 {pitRate}%`，均只取该易错点自身本周期独立得分率，不做均分 |',
                '| 指标边界 | 不显示人次、命中率或命中率轨道；双端得分率不得互相推算，也不合并成单一分数 |',
                '| 名称悬停 | 知识点固定 `知识点：{kp}`，易错点固定 `易错点：{pit}` |',
                '| 题型情境 | 取合并后 `qts` 首项作为主要出现题型，放在底部辅助信息；不参与关系计数与排序 |',
                '| 跨点提示 | 同一易错点在 ≥3 个知识点的双未掌握关系中出现时，才在底部追加「跨点习惯性错误」及审题或书写规范建议 |',
                '',
                '本标签不直接生成独立教学建议卡；面板不显示顶部判定注释与底部固定说明，口径统一以本 PRD 为准，页面只保留清单与卡片本身。',
                '',
                '**空态**：有关系但双端得分率未满足条件时显示「本周期暂无符合双端得分率条件的易错点」；关系未接入时显示「题库易错点关联关系未接入，暂无法生成易错点诊断」。',
                '',
                '### 7. 已达标',
                '',
                '**判断口径**：统计当前维度题目挂接的末级单元；掌握度 ≥ 达标线且有效场次 ≥3 场进入已达标。达标线为「掌握」档下限，默认 80%；熟练线 = `max(90%, 达标线)`。1～2 场标「待确认」，不计入已达标数。',
                '',
                '**摘要文案**：「{good} 个已达标 · 占可判达标 {judgeable} 个的 {pct}% · 其中熟练掌握 {skilled} 个」。达标说明同时给出挂接单元数、可判达标数与待确认数。',
                '',
                '**正向变化文案**：仅统计有效场次 ≥3 场的行，得分率 = 100% − 失分率，按以下顺序归类：',
                '',
                '| 类型 | 判断 | 行模板 |',
                '| --- | --- | --- |',
                '| 稳定达标 | 各有效场次均 ≥ 达标线 | `{名称}　首场 {first}% → 末场 {last}%（{delta}）` |',
                '| 新晋达标 | 非稳定达标，且末场 ≥ 达标线 | 同上，徽章为「新晋达标」 |',
                '| 明显进步 | 未达以上两类，且末场 − 首场 ≥8 个百分点 | 同上，徽章为「明显进步」 |',
                '',
                '**清单与建议**：已达标按掌握度降序生成 chips，分为「熟练掌握」「达标」两组，超过 12 个折叠；教学建议为「N 个{维度}已达掌握线（≥{达标线}%）。建议转为每周 1 次滚动复测防回退，把课时让给薄弱项。」新晋达标需换情境再测一次后，再移出重点清单。',
                '',
                '**空态**：无正向变化时显示「本周期{维度}维度暂未出现达标或明显进步项——能力养成通常滞后于知识掌握，属正常现象」；熟练组为空时显示「暂无 ≥{熟练线}% 的{维度}」，达标组为空时显示「暂无 {达标线}%–{熟练线}% 的{维度}」。',
                '',
                '### 9. 数据变化与重算',
                '',
                '- 周期、班级、学科、维度或掌握档位变化后，六标签与教学建议同源重算；列表、徽标、摘要、导出不得各算一套。',
                '- 诊断结论绑定周期末关系快照；关系撤回、对象失效或类型变化后标「待重算」，不得沿用旧结论，也不得改判为「无问题」。',
                '- 页面级整块无数据按 XK-13 处理；本节只处理标签与条目级空态，不叠加多套提示。'
            ].join('\n')
        },
        {
            id: 'XK-08', group: 'XK', title: '错因结构分析',
            body: [
                '- **堆叠柱状图**：横向 100% 堆叠，一条横柱一次任务，段长 = 该错因占该次任务全部失分的比例，每条合计 100%。',
                '- **悬停**：停在任一段上，高亮该错因在所有场次的段、淡化其余；气泡给出该错因的周期均值、Δ 徽章和逐场占比，当前场次那一行加亮。图例只作说明，不能点击显隐。',
                '- **配色**：错因种类随题库扩展，颜色优先取题库定义，未定义的按色板循环取色，柱段、气泡、关键发现三处同源。',
                '',
                '关键发现只回答两件事：本周期失分原因的构成变没变，变的那几条该先做什么。它不随维度筛选变化，初始化时算一次；演示用的是内置矩阵（6 场 × 6 种错因），不是真实数据。',
                '',
                '**一、取数：每个错因算四个量**',
                '',
                '| 量 | 怎么算 | 用途 |',
                '| --- | --- | --- |',
                '| 首次占比 | 矩阵第一行（最早场次）中该错因的占比 | 与末次占比配对求 Δ |',
                '| 末次占比 | 矩阵最后一行（最近场次）中该错因的占比 | 求 Δ；另在「高位」判断里单独使用 |',
                '| Δ | 末次减首次，四舍五入保留 1 位小数，展示带正负号 | 定升降、定是否成条、定红绿 |',
                '| 逐场序列 | 该错因在各场次的占比按时间先后排列 | 只定方向短语说「持续」还是「波动」 |',
                '',
                '矩阵按时间先后排，首行最早、末行最近，取数与柱子的上下位置无关。首末两点只说明变没变，逐场序列才说明怎么变，不能只用首末两点推中间有没有反复。',
                '',
                '**二、分拣：成条还是合并**',
                '',
                '| 归类 | 条件 | 页面输出 |',
                '| --- | --- | --- |',
                '| 显著迁移 | Δ 绝对值 ≥3 个百分点 | 单独成行，按 Δ 绝对值从大到小排；Δ 为正红色、为负绿色 |',
                '| 基本稳定 | Δ 绝对值 <3 个百分点 | 合并为一条蓝色汇总，明细见下 |',
                '',
                '- 成条行的固定结构：错因名 + 首次占比 → 末次占比（加粗）+ Δ 徽章（如 +9%、-7%）+ 一行处置句。错因名只作数据展示，不写进文案句子。',
                '- 汇总文案：「基本稳定：A、B 的占比变化均在 ±3% 以内，错因结构未发生明显迁移。」名单按错因体系当前顺序用顿号拼接，不按 Δ 或末次排序。',
                '- 汇总内若有错因末次占比 ≥30%，追加：「其中 A、B 末次占比仍 ≥30%，属高位稳定：建议纳入常态讲评，不因「未迁移」而忽略。」',
                '',
                '**三、方向短语（四态）**',
                '',
                '| 方向 | 逐场走势 | 短语 |',
                '| --- | --- | --- |',
                '| 上升 | 一路不降 | 占比逐场持续上升 |',
                '| 上升 | 中途有回落 | 占比波动上行 |',
                '| 下降 | 一路不升 | 占比逐场稳步下降 |',
                '| 下降 | 中途有反弹 | 占比波动回落 |',
                '',
                '单调性按 Δ 的方向单向校验：上升项要求每一步相邻差 ≥0，持平算不降，出现任一步回落即判波动；下降项对称。只有 1 场任务时无差分可比，按波动处理，但此时 Δ 必为 0，不会成条，页面上看不到这种措辞。',
                '',
                '**四、处置句（只对成条的错因）**',
                '',
                '方向短语在前、处置句在后，两段拼成完整一句。',
                '',
                '| 分支 | 条件 | 方向短语之后的原文 |',
                '| --- | --- | --- |',
                '| 急升 | Δ ≥6 个百分点 | 「，升幅达 Δ 个百分点：建议先复盘近期任务中该错因的典型题、定位共性触发条件，再安排专项干预」 |',
                '| 高位 | Δ 为正且 <6，末次 ≥30% | 「且末次占比已 ≥30%：建议列为本周期首要干预错因，短时高频专项讲练 + 下周期复测验证」 |',
                '| 上升常规 | Δ 为正且 <6，末次 <30% | 「：建议安排短时、高频率的针对性讲练，并在下周期复测验证是否退出上升名单」 |',
                '| 低位 | Δ 为负，末次 ≤10% | 「且末次占比已 ≤10%：干预见效，转为滚动观察，把课时让给上升错因」 |',
                '| 下降常规 | Δ 为负，末次 >10% | 「：保持当前干预节奏并持续观察，防止反弹」 |',
                '',
                '- 命中顺序：上升侧先试急升、再高位、最后上升常规；下降侧先试低位、再下降常规。急升与高位同时满足时只出急升。',
                '- 两段都由通用指标生成，不含错因名与学科名，换学科、新增错因种类都不用补文案。',
                '',
                '**五、边界**',
                '',
                '- **区间补全**：上升常规实际覆盖 3 ≤ Δ <6，下降常规实际覆盖 Δ ≤ -3 且末次 >10%；Δ 绝对值在 1 到 2 的错因进蓝色汇总，拿不到这两条文案。',
                '- **Δ 为 0**：一律进基本稳定（实现上落下降侧，但不成条、不出文案）。',
                '- **30% 有两个身份**：分支里的「高位」给处置建议，汇总里的「高位稳定」只提醒别忽略，两处文案不互用。',
                '- **场次口径**：矩阵覆盖周期内全部场次，含考试，不按作业 / 考试过滤；只有 1 场任务时首末同值，Δ=0，全部进基本稳定。',
                '- **与教学建议不是同一套**：教学建议的限时短训只取 Δ ≥3 的上升项、按 Δ 降序，文案固定写「占比持续上升」，不套本节四态——逐场有波动的错因在那里同样写成持续上升。',
                '',
                '> 用演示数据验一遍：计算失误 28→37（Δ+9，逐场 28/30/32/33/35/37 一路不降）走急升；概念混淆 26→19（Δ-7，末次 19%）、审题不清 16→12（Δ-4，末次 12%）走下降常规；方法选择 14→14、书写规范 10→12（Δ+2）、未作答 6→6 进基本稳定，末次都低于 30%，不触发高位稳定句。'
            ].join('\n')
        },
        {
            id: 'XK-09', group: 'XK', title: '教学建议',
            body: [
                '由建议规则表驱动，把各诊断结论汇总为可执行建议条目；一期只输出建议、数据依据与诊断直达，不提供题目生成或组卷。每条建议 = 标题 + 语义色左边条与同色极浅底 + 数据依据段落 + 右侧直达按钮；数字与名单全部按当前周期数据实时派生。综合教学建议卡片底部的「导出综合建议」是本模块唯一导出入口（无入选条目时随卡片一起隐藏）：只导出综合教学建议（教学路径 + 综合建议句 + 序号 / 类型 / 关注范围 / 关注项数 / 使用场景 / 页面入口），数据依据不进表格、只在页面查看，页面入口列即回页面核对依据的落点；关注范围给去重后全量名单。',
                '',
                '**建议的数据依据（全部实时派生，不写死）**',
                '',
                '| 数据 | 口径与计算公式 |',
                '| --- | --- |',
                '| 顽固薄弱名单 | 按当前维度热力数据：同一考核项在 ≥3 次不同任务中失分率 ≥40%；按各次平均失分率降序 |',
                '| 前序断层清单 | 知识点树二级及以下节点（一级模块不入）中掌握度 <60% 且有本周期或历史作答证据者；按掌握度升序，最多 5 项 |',
                '| 根因回溯 | 对每个断层项沿前置链回溯：取有作答证据且掌握度最低的前置继续上溯，该前置掌握度 ≥70% 即停，最多 8 层并做环路保护（与 XK-07「断层」、CALC-01 §3「断层回溯层数」同一口径）；链上除起点外存在 <70% 的薄弱节点即判「根因在前序」，取最深层薄弱节点为根因；暂无作答证据的前置只记为断点，不判薄弱 |',
                '| 上升错因 | 错因末次任务占比 − 首次任务占比 ≥3 个百分点；按差值降序 |',
                '| 前置关系覆盖度 | 有作答证据且已建前置关系的知识点数 ÷ 有作答证据的知识点数 ×100%，四舍五入取整；能力维度或完全无证据时无值 |',
                '| 无关系薄弱点 | 顽固名单与断层清单取并集去重，保留无前置关系标注者；按失分热度降序（顽固项取平均失分率，断层项取 100 − 掌握度） |',
                '| 易混淆对数据 | 双端均有本周期独立得分率且至少一侧低于未掌握线的易混对；按双弱优先、较低侧得分率升序；原始关系为空时关系建设引导追加同步补充提示 |',
                '| 已达标数 | 掌握度 ≥ 80% 且有效场次 ≥3 场的末级节点数（3 档与 4 档相同，90% 是 4 档「优秀」下限、不作达标线；1~2 场标「待确认」不计入，见 CALC-01 §3） |',
                '',
                '**六类建议（一期实际产出 6 条；文案中的维度名随当前「知识点 / 能力」维度）**',
                '',
                '| 类型与语义色 | 触发条件 | 数据依据文案 | 直达按钮 |',
                '| --- | --- | --- | --- |',
                '| 专项突破 #EF4444 | 顽固薄弱名单非空 | 「N 个{维度}命中顽固薄弱（≥3 次失分率 ≥40%）：名单。统一建议：先复盘该考核项各次失分题、归类错因，再用同知识点变式题连续 2 次复测，失分率降到 40% 以下即退出顽固名单；重复讲题对结构性问题无效，建议安排专项课时。」 | 「查看顽固薄弱」→ 诊断区「顽固」标签 |',
                '| 前序补偿 #F97316 | 前序断层清单非空 | 按下表三分支取文案 | 「查看断层归因」→ 诊断区「断层」标签 |',
                '| 成对辨析 #F59E0B | 符合双端得分率条件的易混淆对非空 | 「N 对易混淆需优先辨析，优先「A vs B」（较低侧 X%）。建议 10 分钟辨析课 + 学生互讲差异，替代无效刷题。」 | 「查看易混淆」→ 诊断区「混淆」标签 |',
                '| 限时短训 #EF4444 | 上升错因非空 | 「错因迁移：错因名 +Δ%，最多列 3 项、超出追加「等 N 项」，占比持续上升。建议安排短时、高频率的针对性讲练，并优先讲解对应错因。」 | 「查看错因分析」→ 错因分析区 |',
                '| 减量维持 #10B981 | 已达标数 >0 | 「N 个{维度}已达掌握线（≥80%，3 档与 4 档相同）。建议转为每周 1 次滚动复测防回退，把课时让给薄弱项。」 | 「查看已达标」→ 诊断区「已达标」标签 |',
                '| 关系建设引导 #64748B | 无关系薄弱点非空 | 「N 个薄弱{维度}尚无前置关系标注，前序归因能力受限。建议题库优先标注：失分热度前 3 名；易混淆数据为空时追加「易混淆对数据为空，建议同步补充」。」 | 「查看断层归因」→ 诊断区「断层」标签 |',
                '| 空态·疑似优先 | 六类全不命中，但折叠带存在 ≥1 条 B 级疑似（疑似短板或其他仅 1~2 场命中的结论） | 「本周期 N 个{维度}仅 1~2 场证据，暂判疑似（如「疑似短板」），不出教学动作；补测 ≥1 场后自动重判。」N = 折叠带疑似条目去重数 | 「查看疑似」→ 诊断区折叠带 |',
                '| 空态·全无 | 六类建议全不命中，折叠带无 B 级疑似 | 「本周期未生成需要处置的诊断项；未考查内容不作掌握结论」 | 无按钮 |',
                '',
                '**空态判定顺序（不得跳步）**：① 折叠带内有 B 级疑似 → 用「疑似优先」，**不得说「无异常」**；② 无疑似且六类建议均无命中 → 用「全无」，文案不得扩张为「所有知识点均正常」。与当前诊断无关的未考节点不阻止空态；全模块不可诊断时的页面级文案见 XK-13，不叠用本表。',
                '',
                '**前序补偿的三分支文案（按序判定，取第一个命中）**',
                '',
                '| 分支条件 | 数据依据文案 |',
                '| --- | --- |',
                '| 有根因 | 「N 个{维度}掌握度 <60%，其中 R 个根因在前序（如「首个根因名」）。直接讲薄弱点无效，须先补前序再讲当前。」 |',
                '| 无根因但存在无证据前置 | 「N 个{维度}掌握度 <60%，根因暂未定位：B 个前置暂无作答证据，须先诊断再归因。」 |',
                '| 其余（前置关系未建） | 「N 个{维度}掌握度 <60%，前置关系尚未建立（前置关系标注覆盖 C%），暂按同点巩固处理；题库补充标注后自动升级为前序归因。」覆盖度无值时省略括号 |',
                '',
                '**本期不做（不列预留参数，避免被当成待办）**：方法专题与考法覆盖两条诊断本期不做；能力专项按 CALC-01「能力聚合」口径产出（A 级判短板、B 级只出疑似并进折叠带）。',
                '',
                '**综合教学建议（建议列表下方的整合执行块）**',
                '',
                '| 部件 | 生成规则 |',
                '| --- | --- |',
                '| 入选与顺序 | 只取「前序补偿、专项突破、成对辨析、限时短训、减量维持」五类中的命中项，按此固定顺序（先补差 → 再突破 → 后巩固）；关系建设引导不进综合建议；「差距补齐」项为二期学生追踪预留，班级版不产出 |',
                '| 标题与副题 | 标题「综合教学建议」；副题「将上方 N 条建议按「先补差、再突破、后巩固」整合为一周期执行建议」，N = 入选条数 |',
                '| 覆盖度提醒 | 入选含前序补偿且覆盖度有值并 <60% 时，路径上方追加一行「前置关系标注覆盖 C% · 前序补偿按同点巩固口径，归因能力受限」 |',
                '| 教学路径 | 入选项按序编号 1 至 N，编号底色 = 该条语义色，条目间用箭头连接 |',
                '| 综合建议句 | 按固定语序拼接分句，用「；」分隔、只拼命中项，句末加「。」：前序补偿有根因「先补 R 个前序根因，否则当前薄弱点讲不透」/ 无根因「直接对 F 个断层点做同点巩固（前置关系未建，暂不归因）」；专项突破「再对 S 个顽固薄弱做同点巩固 + 变式复测」；成对辨析「课中穿插成对辨析，替代重复刷题」；限时短训「课后限时短训压制上升错因」；减量维持「已达标 A 项转为滚动复测，让出课时」 |',
                '| 三列明细表 | 教学动作 = 语义色圆点 + 条目标题；关注范围与使用场景见下表 |',
                '| 空态与导出 | 唯一导出入口是综合块底部的「导出综合建议」；无入选条目时整块（含按钮）隐藏，即无导出入口——没有可执行方案就不给导出，也不产空文件；数据依据不进导出，一律回页面查看 |',
                '',
                '**关注范围与使用场景（综合建议明细表逐行口径）**',
                '',
                '| 类型 | 关注范围（名单口径） | 使用场景（固定文案） |',
                '| --- | --- | --- |',
                '| 前序补偿 | 根因名单；无根因时退化为断层点名单 | 新课前 10 分钟前置补偿 |',
                '| 专项突破 | 顽固薄弱名单 | 专项课时（连排 2 课时） |',
                '| 成对辨析 | 双弱优先的前 3 对；同级按较低侧得分率升序，按「A vs B」展示 | 课中 10 分钟辨析 + 学生互讲 |',
                '| 限时短训 | 差值 ≥3 个百分点的上升错因名 | 课后短时针对性讲练（隔天 1 次） |',
                '| 减量维持 | 已达标名单 | 每周 1 次滚动复测（防回退） |',
                '| 差距补齐（二期预留） | 低于班级 10% 的差距项 | 优先补齐低于班级 10% 的差距项 |',
                '',
                '关注范围显示规则：名单去重后只展示前 3 项，超过 3 项追加「等 N 项」（N 为去重后总数），悬停显示完整名单；名单为空显示「—」。',
                '',
                '- **动作优先级**：前序补偿 → 专项突破 → 成对辨析 → 能力专项 → 补测验证 → 限时短训 → 减量维持 → 关系建设引导（补标注）；同一知识点多标签命中只取优先级最高的一条作主因，其余折叠为「同时命中 N 项」。（方法专题本期不启用，不进优先级链）',
                '- **同源红线**：建议列表数据依据中的数字与综合建议句、关注范围计数必须同源同值，不一致即缺陷；综合建议只含教学路径、综合建议、关注范围与使用场景，不含题量、题型配比、试卷方案或题目内容。'
            ].join('\n')
        },
        {
            id: 'XK-11', group: 'XK', title: '作业考试明细详情页',
            body: [
                '- 打开方式：表格视图行内「查看详情」→ 全屏浮层，「返回」关闭。',
                '- **左侧**：考核项列表（一级条目 + 班级得分率，可切换选中）；**右侧**：类型过滤（全部 / 作业 / 考试）、「趋势图 / 表格」切换、表格（名称 / 题号 / 班级得分率 / 年级得分率 / 操作）+ CSV 导出（不含操作列）。',
                '- **行级查看详情**：考试 → 试卷讲评页，作业 → 作业讲评页；原型阶段仅提示，真实接入后由讲评模块按任务名路由承接。',
                '',
                '> 已知限制：二 / 三级行查看详情上卷至所属一级节点（详情侧栏仅支持一级导航）。'
            ].join('\n')
        },
        {
            id: 'XK-12', group: 'XK', title: '弹窗与抽屉',
            body: [
                '| 模块 | 条件、显示、交互与样式 |',
                '| --- | --- |',
                '| 设置掌握程度 | 3 档 / 4 档单选，显示最后保存时间与操作人；学科组长及以上可改并确认，确认后班级与学生追踪同步；打开后若他人已保存，须选择「使用最新」或「以我的为准」。学科教师 / 班主任只读：选项与区间呈灰色禁改态，区间用灰底虚线和禁止光标，仅右上角 × 关闭，不显示取消 / 确认及权限说明条 |',
                '| 学情来源与统计范围 | 顶部为学年 / 月 / 周 / 自定义时间条及对应日期控件；**标题旁小字**注明「最多支持分析 20 份作业或考试」（达上限转琥珀）；下方作业 / 考试双栏，支持单选、栏头全选和已选计数；底栏左组为回显「已选 N / 20 份」+ 内联配额状态（还可再选 N 份 / 已达上限）+「恢复最近 20 份」按钮（置于回显后），与筛选栏胶囊同步；底栏不再回显时间范围（时间范围只在筛选栏胶囊）。选择即时生效，取消不回滚；作业截至前一天且不含今天，考试仅计已发布完整学情；学生追踪复用同款弹窗 |',
                '| 关联诊断抽屉 | 右侧滑入白底抽屉，宽不超过 560px、窄屏为视口 94%，内容滚动、底栏固定。头部显示知识点层级、名称、路径、证据、周期汇总、掌握档位和未掌握人数；正文按前置、易混淆、后续、学生分组排列。点击关系名可切换目标点；仅有关系时显示对应区，仅有建议时显示建议入口 |',
                '| 分组教学建议抽屉 | 显示六类建议的教学动作、关注范围、建议对象和判定依据；顶部可返回关联诊断，底部支持关闭、复制建议、导出 CSV。从指定建议进入时滚动定位并短暂高亮；无建议时显示统一空态 |',
                '| 题库知识图谱组件 | 一期保留自研图谱组件；题库组件仅提供全屏查看入口 |',
                '| 设置权重（已移除） | 不再提供权重设置；得分率统一由后台默认时间衰减模型聚合 |',
                '',
                '**统计份数配额（作业 + 考试合计）**',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 上限 | 两栏共用一个配额，合计最多 **20 份**（不是每栏 20）；超出部分不得进入统计口径 |',
                '| 默认选中 | 两栏合并后按日期从新到旧取前 20 份；同日并列按列表原序（作业列在前，稳定排序）；初始化即应用，不依赖用户手动勾选 |',
                '| 单选拦截 | 配额用尽后再勾选：勾选态回滚、不写入数据，toast「最多同时统计 20 份（作业 + 考试合计），请先取消部分已选项」，底栏回显短促抖动 |',
                '| 置灰态 | 配额用尽时未选行置灰（半透明 + 禁止光标）并带悬停原因；仍可点击，点击后由拦截逻辑提示，不做无声失败 |',
                '| 栏头全选 | 取消全选不受限；勾选全选时保留已选项，只把剩余配额按日期从新到旧补入本栏；补不完时 toast 告知「仅补入最近 N 份，其余 M 份未选；再次点击栏头可清空本栏」，配额为 0 且本栏无已选时只提示先取消已选项；部分选中时栏头复选框呈半选态。**两段式意图**：被截断后紧接着的第二次点击 = 清空本栏（toast 告知腾出配额），避免栏头永久卡在半选导致整栏取消不可达；单行勾选变化或一键恢复会清除该意图 |',
                '| 一键恢复 | 「恢复最近 20 份」按钮位于底栏回显之后，按默认口径重选（覆盖当前勾选），用于配额用尽后快速回到可用状态 |',
                '| 上限说明与状态 | 不设独立配额条 / 进度条：标题旁小字「最多支持分析 20 份作业或考试」；底栏回显内联状态——未满灰字「还可再选 N 份」（剩余 ≤3 份转琥珀字）、已满琥珀徽章「已达上限」且已选计数转琥珀加粗 |',
                '| 回显 | 弹窗底栏「已选 N / 20 份」+ 内联配额状态（不显示时间范围字段）；筛选栏胶囊保持「时间范围 · 已选 N 份」，悬停提示含上限口径 |',
                '| 视口兜底 | 矮视口（高 ≤700px）只压缩固定占位留白、不删说明文案，弹窗整体滚动且头部吸顶 / 底栏吸底，双栏区域保底 320px 不被压成一条缝；窄屏（宽 ≤760px）双栏上下排列、只保留弹窗一条滚动轴（考试栏不得藏在嵌套滚动区折叠线以下），底栏左组（回显 + 恢复按钮）独占换行保证「已选 N / 20 份」不被裁切，档位按钮不逐字竖排 |',
                '',
                '> **边界与红线**：不生成题目、题量、题型配比、组卷、题库保存或新练习；效果验证只给教学建议，不生成复测题。无作答证据 = 未知 ≠ 未掌握；综合题失分 ≠ 全关联薄弱；前后序关系须经教研确认，未确认不得作为失分归因事实；班级均值不得写成每名学生的问题。',
                '',
                '### XK-12.1 关联诊断：证据、显示与生成总规则',
                '',
                '所有说明、分组原因和建议均由关系、证据状态、周期得分率与场次、学生名单、易混双端得分率和关注范围实时生成，不按知识点名称匹配固定话术。【演示】名单与掌握度为模拟结果；真实接入后按学生作答重算，显隐规则不变。',
                '',
                '| 证据状态 | 显示内容与样式 | 建议规则 |',
                '| --- | --- | --- |',
                '| 周期内考查 | 徽章显示「周期内 N 场 · 得分率」，颜色随掌握档位 | 达到对应阈值且名单、范围满足条件时才生成建议 |',
                '| 历史证据 | 徽章显示历史得分率与来源，颜色随掌握档位 | 仅供趋势参考；不冒充本周期证据，不触发前置补练 |',
                '| 暂无证据 | 显示「暂无证据」，状态色 #F59E0B | 直接前置可触发前置诊断；不得判薄弱，不生成前置补练或后续应用 |',
                '| 未学 | 显示「未学·仅衔接」，状态色 #94A3B8 | 只保留关系与未学标识，不生成诊断、补练或后续应用 |',
                '',
                '- **关系区**：区标题只显示关系名称与数量；关系行不重复显示类型标签，顶部不放聚合或点击提示。',
                '- **建议入口**：对应建议区实际生成后才显示「查看分组建议」；至少一个建议区存在时，底部才显示「查看分组教学建议」。',
                '- **学生分组**：只显示有建议且名单非空的分组卡；全部为空则隐藏整个分组区，不显示「本组无人」「暂无分组数据」等占位。',
                '- **个人视角**：仅从学生追踪进入时，顶部增加个人掌握、与班级差和个人断层根因横幅；下方证据链与分组仍为班级口径。',
                '',
                '### XK-12.2 三类已演示关系的行级规则',
                '',
                '**前置知识**',
                '',
                '| 直接前置状态 | 行说明与按钮 | 建议区与关注范围 |',
                '| --- | --- | --- |',
                '| 周期 <70% | 显示「N% <70%，建议练习」；前置补练区存在时才显示按钮 | 满足 XK-12.4 条件时生成前置补练；范围为全部此类直接前置，按得分率升序 |',
                '| 周期 ≥70% | 显示「N% ≥70%，不触发练习」 | 不生成前置补练 |',
                '| 历史证据 | 显示「历史证据仅参考，不触发练习」 | 不生成前置补练 |',
                '| 暂无证据 | 不另写动作说明；前置诊断区存在时才显示按钮 | 满足 XK-12.4 条件时生成前置诊断；范围为全部暂无证据的直接前置 |',
                '| 未学 | 显示「未学：不触发练习」 | 不生成建议 |',
                '',
                '**后续知识**',
                '',
                '| 当前点 / 关联点状态 | 行说明与按钮 | 补充规则 |',
                '| --- | --- | --- |',
                '| 当前点周期 ≥80%，关联点非暂无证据、非未学 | 显示「N% ≥80%，建议练习」；后续应用区存在时才显示按钮 | 后续应用仍须名单和范围非空 |',
                '| 当前点周期 <80%，关联点非暂无证据、非未学 | 显示「N% <80%，不触发练习」，不显示行内按钮 | 个别达标学生仍可进入后续应用；建议区追加「班级整体先巩固」提示 |',
                '| 关联点暂无证据，或当前点非周期证据 | 动作区留空 | 不输出动作说明 |',
                '| 关联点未学 | 显示「未学：不触发练习」 | 不生成该关联点动作 |',
                '',
                '**易混淆知识点**：有教研关系才显示关系行，每行保留关联点自身证据状态；仅当该对符合 XK-07 双端得分率条件时显示「双弱 / 单弱 · 优先辨析」。当前点非未学且存在易混关系即可生成全班概念辨析，范围为当前点加全部易混关联点；未形成优先辨析条件时仅作预防性辨析。得分率只确定辨析优先级，不判定学生已混淆。',
                '',
                '> **数值与按钮分离**：前置、后续统一用「N% + 阈值比较 + 建议练习 / 不触发练习」。百分比按原值判断、最多显示 1 位小数；临界值不得因四舍五入与比较符矛盾。达到阈值不代表一定有按钮，按钮只随实际建议区出现。',
                '',
                '### XK-12.3 题库 21 类关系生成矩阵',
                '',
                '21 类关系 = 7 类业务关系 × 知识点 / 题点 / 微题点 3 个层级。当前抽屉演示仅展示 ID 2、3、4；ID 7（解题方法）本期停用，既不出后台结论也不出建议卡，其余规则待同级数据接入后生效。未展示不等于排除，未落地不得伪造卡片或结论。',
                '',
                '| 关系与 ID | 生成条件 | 分级边界与限制 |',
                '| --- | --- | --- |',
                '| 前置：知识 2、题点 10、微题点 17 | 同级关系与证据齐备后：暂无证据 → 前置诊断；周期 <70% → 前置补练；周期 ≥70% 不补练；历史仅参考；未学不生成 | 题点还须具备题点与知识点映射；三级证据不得互借。无关系不显示前序区，不推断「前置已达标」 |',
                '| 后续：知识 3、题点 11、微题点 18 | 知识点 / 微题点当前周期 ≥80%；题点当前有周期证据且个人达标；同时名单与后续范围非空才生成后续应用 | 后续由前置关系反向推导，不重复维护；不得借用其他层级的掌握度 |',
                '| 易混淆：知识 4、题点 12、微题点 19 | 每对仅含同级 A/B 两端点；A/B 均有本周期独立得分率且至少一侧低于未掌握线才进入正式诊断；当前点非未学时有关系即可生成预防性辨析 | 不设第三关联知识点；同点内部方向混淆记为该点易错点；按端点 ID 无序归一，双端得分率读取、出卡、分级及无内容降级统一见 XK-07「混淆」 |',
                '| 解题方法：知识 7、题点 13、微题点 20 | 本期停用，不生成任何建议卡；关系只在详情清单展示；题库未回传 methods 标签时该维度显示「-」，不得用关联点均分顶替 | 不做路径回溯，不推断学习先后或前置链；ID 7 本期不参与后台计算，也不出建议 |',
                '| 常见易错：知识 8、题点 14、微题点 21 | 题库已维护同级常见易错关联关系，当前点与易错点均有自身本周期独立得分率且均低于未掌握线才生成讲评落点；跨题型来源先按同级当前点 × 易错点归一；同一易错点在 ≥3 个知识点 / 题点的双未掌握关系中出现时，升级为跨点 / 跨题点习惯错误 | 易错点暂无周期数据只在关系详情提示，不出诊断卡；不得以当前点得分率或关联均分替代易错点独立得分率；题型不参与出卡条件、关系计数和排序；阅卷标注或客观题现象本身不构成易错点关系；微题点不得由知识点易错记录下放推断 |',
                '| 考查能力：知识 5、题点 15、微题点 22 | 按同级真实作答聚合；该能力自身周期得分率 <未掌握阈值且证据等级 A 才输出「能力短板」，B 级只出「疑似短板」并进折叠带；关联项 ≥8 只作覆盖度提示 | 未达条件不生成，不进入前后序抽屉，不生成前后序建议 |',
                '| 依赖能力：知识 9、题点 16、微题点 23 | 与考查能力同口径：只取该能力自身周期得分率判定，不计算依赖侧薄弱点占比；本周期无作答证据时只输出「待补测」 | 不直接判能力薄弱，不生成分组补练或补练名单；依赖边只表达先修要求，不提供作答证据 |',
                '',
                '### XK-12.4 学生分组与六类建议',
                '',
                '建议区、学生分组卡和建议按钮共用同一生成结果；必要条件任一不满足即隐藏。分组理由只由实时数据拼接，不另存固定文案。',
                '',
                '| 建议 | 显示条件 | 对象、范围与依据 |',
                '| --- | --- | --- |',
                '| 前置诊断 | 当前点为周期证据且班级 <80%；名单非空；至少一个直接前置暂无证据 | 对象为名单学生；范围为全部暂无证据的直接前置；依据显示人数、前置名称及「先诊断，不把未知判为薄弱」。历史、未学不进入范围 |',
                '| 前置补练 | 当前点为周期证据且班级 <80%；名单非空；至少一个直接前置周期 <70% | 对象为名单学生；范围按得分率升序；依据显示人数、最弱前置、周期场次、得分率与 70% 阈值。其他状态及 ≥70% 不进入范围 |',
                '| 概念辨析 | 当前点非未学，且存在易混淆关系；不要求班级 <80% 或学生名单 | 固定全班；范围为当前点加全部易混点；依据显示教研关系、符合优先辨析条件的对数；未形成条件时显示预防性辨析说明 |',
                '| 同点巩固 | 当前点为周期证据且班级 <80%，名单非空；个人入组条件见 XK-12.4.1 | 对象为名单学生；范围为当前点加全部直接子点；依据显示人数、个人入组条件、当前点和班级周期汇总 |',
                '| 后续应用 | 当前点为周期证据，名单与后续范围均非空；不要求班级 ≥80% | 对象为个人当前点 ≥80% 的名单学生；范围为后续关联点；班级 <80% 时追加黄色整体先巩固提示 |',
                '| 效果验证 | 上述五类建议至少存在一类即显示；不要求已补练或已取得复测证据 | 只提示结合后续课堂反馈或既有任务验证；原题订正只记完成，不直接计为掌握，不生成复测题 |',
                '',
                '- **建议对象切换**：前置诊断、前置补练、同点巩固、后续应用可单选「仅名单学生 N 人」或「全班关注」；选全班后名单保留为重点讲解对象。概念辨析固定全班。',
                '- **效果验证开关**：默认开启；关闭后建议区与标签仍保留，整卡不透明度降为 55%，仅不纳入启用计数、复制和导出。',
                '',
                '#### XK-12.4.1 同点巩固的显示、范围与依据',
                '',
                '| 页面项 | 规则 |',
                '| --- | --- |',
                '| 建议区 | 班级层：当前点为周期证据且班级周期汇总 <80%，并且名单非空。个人层：个人当前点 <80%；有直接前置时，个人全部直接前置均为周期证据且 ≥70%，无直接前置则豁免。历史、暂无证据、未学均不算前置达标 |',
                '| 建议说明 | 固定显示「个人当前点 <80% 且前置达标（无直接前置则豁免），班级周期汇总 <80% → 同点巩固」 |',
                '| 关注范围 | 当前点在前，随后按树内顺序列全部直接子点；不递归后代、不按得分率筛选、不混入前置 / 后续 / 易混点。子点无证据只表示纳入教学范围，不表示薄弱 |',
                '| 判定依据 | 依次显示名单人数、个人入组条件、「巩固当前点本身」、目标班级周期汇总；班级得分率四舍五入为整数百分比。人数、范围和班级得分率分别取数，不得相互推算 |',
                '',
                '> 班级条件决定建议区能否显示，个人条件决定谁能入组，两层不可合并或替代。【演示】显式名单和轮换名单视为已完成个人筛选；真实环境按个人前置与当前点证据重算，禁止按总分分层或用班级均值替代个人条件。',
                '',
                '#### XK-12.4.2 标签样式与建议区顺序',
                '',
                '标签依附于建议区，建议区未生成时不得单出标签。统一为 11px 粗体白字、2px 9px 内边距、7px 圆角；建议区为白底描边卡片，说明用灰色辅助文字，关注范围与依据用浅灰底信息条。',
                '',
                '| 标签 | 背景色 | 补充样式 / 规则 |',
                '| --- | --- | --- |',
                '| 前置诊断 | #F59E0B | 随前置诊断区生成 |',
                '| 前置补练 | #0891B2 | 随前置补练区生成 |',
                '| 概念辨析 | #EC4899 | 双端得分率只改变优先级与依据；有关系且当前点非未学即可随建议区显示 |',
                '| 同点巩固 | #3B82F6 | 不随掌握档位、人数或知识点类型改变 |',
                '| 后续应用 | #22C55E | 班级 <80% 时仍可显示，但须保留整体先巩固提示 |',
                '| 效果验证 | #8B5CF6 | 关闭后标签仍在，整卡不透明度 55% |',
                '',
                '建议区固定按「前置诊断 → 前置补练 → 概念辨析 → 同点巩固 → 后续应用 → 效果验证」排列；未命中条件的区段直接省略，不显示空标签、空名单或「本组无人」。效果验证仅为后续建议，不代表补练已完成或已有复测证据。',
                '',
                '### XK-12.5 无死文案验收',
                '',
                '- 每条关系说明、分组卡、建议区、空态和底部按钮都必须能对应 XK-12.1～XK-12.4 的条件；无法对应的文案或建议删除。',
                '- 前置改为历史证据后不得出现补练按钮；改为暂无证据后只能出现前置诊断，名单或范围为空时按钮也隐藏。',
                '- 清空分组名单后，对应分组卡和建议区同时消失；全部建议为空时只显示统一空态，不得声称「前置均达标」或「周期汇总 ≥80%」。',
                '- 将任一易混端点改为暂无周期数据后，该对不得进入正式清单或显示优先辨析；保留关系，并在当前点非未学时只生成预防性辨析，不判定实际混淆。',
                '- 未覆盖的题点、微题点、方法、能力和易错关系不得伪造演示结论，也不得从 21 类矩阵删除；真实数据接入后按 XK-12.3 生成。'
            ].join('\n')
        },
        {
            id: 'XK-13', group: 'XK', title: '缺省页与空态方案',
            body: [
                '空态收敛为三级：**没数据 / 没知识点 / 没错因**。每一级只有一句固定主文案、一张固定占位图，差异只在「命中哪一级、在哪一块显示」。原按原因分七级（L0 / L0-b / L1 / L2-a / L2-b / L3-a / L3-b）的写法取消：级别太细，与页面、模块对不上，评审时无法判断某一块到底该显示什么。',
                '',
                '### 1 三级空态总表',
                '',
                '| 代号 | 空态 | 判定条件（满足任一即命中） | 固定主文案 | 显示范围 |',
                '| --- | --- | --- | --- | --- |',
                '| E0 | 无数据 | ① 当前学科本周期没有任何作业或考试（任务池为 0，演示：切「英语」）；② 有任务但学情来源已取消全部勾选 | 当前统计范围暂无数据 | 页面级：学情汇总与知识点分析整块让位 |',
                '| E1 | 无知识点 | ① 该学科知识体系未接入；② 有任务有批改，但题目未关联知识点 | 暂无知识点，请先设置 | 页签级：仅知识点分析让位，学情汇总照常 |',
                '| E2 | 无错因 | ① 任务非智批（人工登分 / 扫描录入）；② 智批完成但错因未标注 | 暂无数据，仅主观题智批支持 | 模块级：只替换「错因结构分析」 |',
                '',
                '- **占位图唯一**：三态共用同一张占位图，页面级大尺寸、模块内缩小一档，不按状态换图。',
                '- **E1 是合并态**：原「体系未接入」与「未标注知识点」对教师是同一件事——没有知识点数据可用，下一步都是先把知识点设置好；因此不再各写一句主文案，也不再为两个分支各写一句补充说明。',
                '- **E2 不再拆两支**：非智批与未标注错因都拿不到错因构成，共用一句文案。',
                '',
                '### 2 判定顺序与互斥',
                '',
                '- 顺序：E0 → E1 → E2，命中即停；E0 优先是因为无数据时连「无知识点」都无从谈起。',
                '- E0 属页面级态：顶部筛选栏保留可操作，学科主页签与两个页签面板整块让位，只留一张空态卡；禁止 KPI、图表、诊断各挂一行「暂无数据」。',
                '- E1 属页签级态：有任务有批改就有汇总数据，因此学情汇总照常渲染、页签仍可互切；只把知识点分析页签内容换成空态卡，维度子导航收起。空态卡不带模块标题与编号徽章——页签栏已标示当前是「知识点分析」，再标一遍是重复；E0 同样不带：整页空态时上下文由筛选栏里的学科 / 时间 / 班级提供，再标一遍「学情分析」也只是复述。两级的卡内都只有「图 + 一句主文案」两层——E1 的两种原因、E0 的「本周期没有任务」对教师都是同一动作（或无从动作），写出来也不改变他该做什么。E0 唯一的例外是「已取消全部勾选」：那是教师自己造成的、且能自行改回，故补一句说明 + 「重新选择任务」按钮。',
                '- E2 属模块级态：只在 E0、E1 均未命中时出现，只替换错因模块的堆叠图、图例与关键发现，其余模块照常渲染；错因类教学建议同步不出。',
                '- 同一页不叠加多套空态：页面级 / 页签级命中时不再输出任何条目级空态。',
                '',
                '### 3 页面 × 状态对照（哪一页、哪一块显示什么）',
                '',
                '| 页面 / 模块 | E0 无数据 | E1 无知识点 | E2 无错因 |',
                '| --- | --- | --- | --- |',
                '| 顶部筛选栏（时间 / 学科 / 年级班级 / 学情来源） | 保留可操作 | 保留可操作 | 保留可操作 |',
                '| 学情汇总页签（周期概览 5 卡 / 得分趋势 / 任务清单 / 周期结论） | 隐藏 | 正常 | 正常 |',
                '| 知识点分析页签（摘要卡 / 目录 / 树·热力·表格·图谱） | 隐藏 | 空态卡（仅图 + 主文案） | 正常 |',
                '| 知识图谱诊断（5 标签） | 隐藏 | 隐藏 | 正常 |',
                '| 错因结构分析 | 隐藏 | 隐藏 | 空态卡 |',
                '| 教学建议 | 隐藏 | 隐藏 | 正常（不出错因类建议） |',
                '| 导出 | 不提供 | 不提供 | 可用 |',
                '',
                '### 4 文案与交互规则',
                '',
                '- **主文案一字不改**，只出现在空态卡里。E2 在主文案下方附一行灰色补充说明解释原因，不抢主文案的层级；E1 不带补充说明；E0 只在「已取消全部勾选」这一支带补充说明（见下条）。',
                '- **补充说明只解释原因**；只有教师自己能处置的情形才给按钮（无数据里的「已选 0 份」给「重新选择任务」直接打开学情来源弹窗），无知识点 / 无错因的原因在产品侧与数据治理侧，页面不设入口、不写「请联系管理员」这类无法执行的指引。',
                '- **空态卡形态**：E0 / E1 为白底 + 20px 圆角 + 虚线边，卡片自己就是该范围的唯一容器（不再套一层白卡，避免白卡套白卡），内容只有占位图 + 主文案，E0 的「已取消全部勾选」支另有说明与按钮；E2 随模块卡片走（虚线容器 + 占位图 + 主文案 + 补充说明），不把整块拉成居中大留白。',
                '- **无知识点与学情汇总的边界**：学情汇总照常出完整体（平均得分率、稳定度、趋势、任务清单、周期结论）；其中依赖知识点的三项一律按无数据处理，不得显示 0 或沿用上一学科数值——① 知识点达标率、② 顽固薄弱知识点：卡值置「—」、转灰常规色（不得沿用红色告警）、不显示单位、不挂下钻，副行改为一句话说明原因；③ 任务清单「首要薄弱点」列（含合计行）置「—」，周期结论不再生成「N 个末级知识点命中顽固薄弱」及随后的专项建议条目。已知缺口：周期任务清单本身仍是数学任务序列，未按学科拆分，属演示数据限制。',
                '',
                '### 5 红线与演示入口',
                '',
                '- 空态不显示「0」（0 = 有数据且为零）；不得输出「已达标 / 无问题 / 各项正常」；三级文案不得互相替换（无数据 ≠ 无知识点 ≠ 没错因）。',
                '- 演示入口：E0 学科切「英语」（或就在语文 / 数学下把学情来源的勾选全部取消，走「已选 0 份」分支，会多出「重新选择任务」按钮）；E1 学科切「语文」；E2 地址栏加 `#empty=cause`（另有 `#empty=nodata` / `#empty=nokp` 可强制前两级，去掉 hash 恢复真实判定）。',
                '- 层级边界：本章管页面级 / 模块级缺省，条目级不可诊断见 XK-07。'
            ].join('\n')
        },
        {
            id: 'ST-01', group: 'ST', title: '学生列表',
            body: [
                '- 筛选：分组下拉（全部 / 星标学生）+ 按姓名或学号搜索；列表按学号降序，每行含星标按钮、姓名、学号。',
                '- 交互：星标可切换；点击选中当前学生，右侧全部模块联动刷新。'
            ].join('\n')
        },
        {
            id: 'ST-02', group: 'ST', title: '学生头部与数据页签',
            body: [
                '- 头部：星标按钮（与列表联动）+ 姓名 + 学号 + 竖线分隔 + 三数据页签同行居左；三页签互斥显示，隐藏期间不画图，切到该页签时再补渲染。',
                '- 三页签：**作业（默认）**= 学科筛选 + 日期范围 + 排名开关 + CSV 导出 + 九列表格 + 个人 / 班级 / 年级三线得分曲线；**考试**= 最近考试 KPI 五卡 + 学科成绩柱状图 + 历次学情统计；**错题本**= 学科筛选 + 错题卡片 + 导出。',
                '- 演示数据：刘鸿锦为截图复刻数据，其余学生以学号作固定种子生成，刷新不变。'
            ].join('\n')
        },
        {
            id: 'CALC-01', group: 'CALC', title: '全局指标口径与计算公式',
            body: [
                '**为什么单独一章**：同一个量在多个页面被重复计算——平均得分率同时出现在周期概览、摘要卡与任务清单。口径一旦分叉，页面之间就会互相打脸，而且没人能判断哪个数是对的。本章是全站唯一的口径出处：页面上任何一个数字都必须能指回本章某一行；页面文案与本章冲突时，先改文案，再改计算。',
                '',
                '**三条铁律**',
                '',
                '| 铁律 | 内容 |',
                '| --- | --- |',
                '| 一 · 口径不互引 | 单次原值、算术平均、时间衰减加权是三类独立口径，各自只与同类比较；不得用 A 的分子配 B 的分母，也不得用 A 的结论解释 B 的数字 |',
                '| 二 · 未知 ≠ 0 | 未考查、无作答证据、未学，不进分子也不进分母，页面显示「—」或「未覆盖」；按 0 计入会系统性压低所有均值与达标率 |',
                '| 三 · 阈值单点 | 全部阈值只在 CALC-01 §3 定义一次；页面文案、悬停气泡、导出 CSV 不得出现第二套数字 |',
                '',
                '### 1 基础量（全部下游计算的原子输入）',
                '',
                '| 符号 | 名称 | 公式 | 说明 |',
                '| --- | --- | --- | --- |',
                '| `rate` | 单场得分率 | 该场该考核项得分 ÷ 该场该项满分 × 100 | 场次内已按分值算比例；场次之间不再按分值加权 |',
                '| `loss` | 单场失分率 | 100 − `rate` | 热力单元格与顽固判定用它，不用得分率 |',
                '| `qRate` | 单场知识点得分率 | 作业、考试已分别实现 | 两类任务均已分别实现计算，本 PRD 不展开算式；下游直接消费其结果 |',
                '| `cRate` | 班级同场得分率 | 班级该项总得分 ÷ 班级该项总满分 × 100 | 必须与 `rate` 同场同口径，否则年级对比失真 |',
                '| `Δ` | 距锚点天数 | 锚点日 − 任务日期（自然日，当日为 0） | 全站只用周期结束日一个锚点，不另设锚点 |',
                '| `w` | 时间权重 | 0.5 的（`Δ` ÷ `H`）次幂，`H` = 30 天 | 30 天前的证据恰好半权 |',
                '| `mastery` | 节点掌握度 | 同节点各场 `rate` 按 `w` 加权平均，上限 100 | 树、表格、图谱着色与档位映射的唯一输入 |',
                '| `mSet` | 题目挂接集合（达标率分母） | 两部分之并：① 本周期各任务的题目所挂接的末级知识点，按任务汇总去重；② 关联知识点至少 1 个被挂接的能力末级节点，其得分率由这些知识点聚合派生 | 它不是整个知识树的末级节点，也不是全树叶子；挂接即证据，集合内每个节点都有得分率，因此不存在「无证据节点」这一类别 |',
                '',
                '### 2 聚合公式',
                '',
                '| 名称 | 公式 | 备注 |',
                '| --- | --- | --- |',
                '| 算术平均 | `mean` = Σ`v` ÷ `n` | 按任务次数平均，不按分值、不按权重重 |',
                '| 时间衰减加权平均 | `W` = Σ(`w` × `v`) ÷ Σ`w` | 权重归一；仅 1 场时退化为该场原值 |',
                '| 总体标准差 | `σ` = 根号下（Σ(`v` − `mean`)² ÷ `n`） | 除以 `n`，不是 `n` − 1；这是教学口径，不是抽样估计 |',
                '| 稳定度 | 100 − `σ` | 越高越稳；`σ` 与稳定度须同源，不得各自四舍五入后相减。**至少需两次有效场次**：`n` = 1 时 `σ` 恒为 0、稳定度恒为 100，得出的是「只考一次所以极其稳定」的假结论，故 `n` < 2 时不输出稳定度，卡值置「—」、周期结论不生成稳定度条 |',
                '| 极差 | `max` − `min` | 结论里的最高、最低、极差同源 |',
                '| 胜率 | 胜场数 ÷ 任务数 × 100 | 胜 = 本班（本人）严格大于对比对象；相等不计胜 |',
                '| 首末变化 | 末次值 − 首次值 | 有效场次按日期升序，跳过空值 |',
                '| 名单人数 | 命中学生 ID 去重后的个数 | 同一学生可命中多个条件，须先取并集，不得把各组人数相加 |',
                '',
                '### 3 阈值总表（唯一出处）',
                '',
                '| 阈值 | 取值 | 使用位置 |',
                '| --- | --- | --- |',
                '| 达标线 | 「掌握」档下限：3 档 80%、4 档 80%（4 档的 90% 是「优秀」下限，不作达标线；达标线与档位数无关） | XK-04 达标率分子、XK-07 已达标 |',
                '| 判达标场次门槛 | ≥3 场（1~2 场标「待确认」，进折叠带，不计入已达标数） | XK-07 已达标、XK-09 已达标数；XK-04 达标率卡不设该门槛，两数不可互推 |',
                '| 未掌握线 | 3 档 60% / 4 档 60%（取最低档上界） | XK-05 卡2、XK-06 树图着色、XK-07 断层目标 |',
                '| 顽固：次数与失分率 | ≥3 次且失分率 ≥40% | XK-04 卡4、XK-05 卡6、XK-06 热力与底部结论、XK-07 |',
                '| 顽固强度分档 | ≥5 次结构性 / 3~4 次疑似（无观察档） | XK-07 顽固薄弱 |',
                '| 断层：前置阈值与回溯层数 | <70% / ≤8 层 | XK-07 前序断层 |',
                '| 易混出卡与展示 | 双端均有本周期独立得分率，且至少一侧 <未掌握线；列表前 3 对 | XK-07 易混淆 |',
                '| 跨点习惯错误 | 同一易错点在 ≥3 个知识点的双未掌握关系中出现 | XK-07 易错点 |',
                '| 能力聚合 | 能力自身得分率 <60%（随档位联动）；证据 A 判短板、B 出疑似；考查与依赖同口径，不算依赖侧占比 | XK-06 能力详情、XK-09 教学建议 |',
                '| 热力单元格五档 | <20 / 20~40 / 40~60 / 60~75 / ≥75，固定五档，不随掌握档位切换（另设 0% 无失分、未考查两态） | XK-06 热力演进 |',
                '| 行尾趋势与错因迁移 | 前后两半均值差 ±5 / 首末占比差 ±3 | XK-06 行尾判定章、XK-08 |',
                '| 周期趋势档 | +3 显著回升 / +1 缓慢回升 / ±1 内持平 / −1 缓慢下滑 / −3 明显下滑 | XK-04 周期结论 |',
                '| 稳定度后缀分档 | `σ` ≥5 波动偏大 / 3 ≤ `σ` <5 波动中等 / `σ` <3 表现稳定（保留 1 位小数后比较） | XK-04 周期结论 |',
                '| 胜率语义色 | ≥60% 绿 / <40% 红 / 其余琥珀 | XK-04 年级对比 |',
                '| 诊断进步阈值 | 首末有效场次提升 ≥8 个百分点 | XK-07 已达标 |',
                '',
                '### 4 指标—页面索引（哪个指标在哪一章、哪个模块用）',
                '',
                '#### 4.1 学情汇总 · 周期概览（XK-04）',
                '',
                '| 指标 | 计算 | 使用位置 |',
                '| --- | --- | --- |',
                '| 平均得分率 | 各次任务 `cRate` 的算术平均（仅计入本班有成绩的场次，无成绩场次整场剔除） | XK-04 卡1、XK-05 卡4 |',
                '| 稳定度 | 100 − `σ`(各次 `cRate`)，仅 `n` ≥ 2 时计算 | XK-04 卡2、XK-04 周期结论「稳定度」条 |',
                '| 知识点达标率 | `mSet` 内掌握度 ≥ 达标线的节点数 ÷ `mSet` 节点数 × 100；达标 / 薄弱 / 未掌握三类一律正算，不得用「总数 − 达标 − 薄弱」反算未掌握；分母是题目挂接集合，不是全树末级节点 | XK-04 卡3（下钻 XK-06） |',
                '| 顽固薄弱知识点 | `mSet`（含能力末级节点）中同一节点在 ≥3 场不同任务失分率 ≥40% 的节点数 | XK-04 卡4（下钻 XK-06 热力）、XK-05 卡6 |',
                '| 提交率 | 实交人次 ÷ 应交人次 × 100，应交人次 = 班级人数 × 任务数（迟交计入已交，不单列） | XK-04 卡5 |',
                '| 年级对比胜率 | 本班 `cRate` 高于年级同场得分率的场次 ÷ 任务数 | XK-04 周期结论「年级对比」条 |',
                '| 趋势档位 | 首末变化按 +3 / +1 / −1 / −3 分档 | XK-04 周期结论「趋势」条 |',
                '| 任务清单行首要薄弱点 | 该场任务已考查末级知识点中得分率最低者（= 失分率最高），并列全取；无挂接置「—」 | XK-04 任务清单各行 |',
                '| 任务清单合计行首要薄弱点 | `mSet` 内累计失分率最高的一项（含能力末级节点，考核项口径，与卡4 同源） | XK-04 任务清单合计行 |',
                '',
                '#### 4.2 知识点分析 · 明细、热力与图谱（XK-05 / XK-06 / XK-06A）',
                '',
                '| 指标 | 计算 | 使用位置 |',
                '| --- | --- | --- |',
                '| 节点得分率（加权） | Σ(`w` × `rate`) ÷ Σ`w`，`rate` 取该节点各场的单场知识点得分率（`qRate`，见 CALC-01 §7） | XK-06 树状图、表格、关联图谱、XK-11 详情页 |',
                '| 节点掌握档位 | 加权得分率落入档位区间后的档位名与色值 | XK-06 节点着色与图例、XK-07 配色 |',
                '| 覆盖徽章 x/y | 子树有证据节点数 ÷ 子树节点总数 | XK-06 统一目录 |',
                '| 已检测节点数 | 证据为「本期已考查」或「仅有历史证据」的节点数 | XK-05 卡1 |',
                '| 未掌握节点数 | 加权掌握度低于未掌握线的节点数 | XK-05 卡2 |',
                '| 累计失分率 | 有效场次 `loss` 的算术平均（不衰减） | XK-06 热力累计列、底部结论「最突出短板」 |',
                '| 热力行尾判定 | 顽固 / 反复 / 偶发 / 恶化 / 回升 / 稳定 六态 | XK-06 热力演进 |',
                '| 关系覆盖度 | 有证据且已建前置关系的知识点 ÷ 有证据知识点 | XK-07 断层第四态、XK-09 建议降级 |',
                '',
                '#### 4.3 诊断与错因（XK-07 / XK-08 / XK-09）',
                '',
                '| 指标 | 计算 | 使用位置 |',
                '| --- | --- | --- |',
                '| 证据等级 A / B / C / D | 周期内直接考查场次：≥3 / 1~2 / 仅历史证据 / 无 | XK-07 六个标签 |',
                '| 前序断层 | 目标掌握度低于未掌握线，且祖先链存在 <70% 节点（回溯 ≤8 层） | XK-07「断层」 |',
                '| 可诊断覆盖率 | 可诊断 N ÷ 应诊断 M（%） | XK-07 模块底部、XK-09、导出 CSV |',
                '| 易混淆分级与优先级 | 无序对归一后读取 A/B 本周期独立得分率；至少一侧 <未掌握线出卡，判双弱 / 单弱，再按双弱优先、较低侧得分率升序排列 | XK-07「混淆」 |',
                '| 能力掌握度 | 能力维度的自身周期得分率（按能力标签挂接题目分值加权，时间衰减同知识点），不借用关联知识点均分 | XK-06 能力详情、CALC-01「能力聚合」 |',
                '| 错因占比迁移 | 末次占比 − 首次占比，绝对值 ≥3 为显著迁移 | XK-08 关键发现 |',
                '| 建议触发条件 | XK-09 规则表的 when 条件 | XK-09 教学建议 |',
                '',
                '### 5 口径边界（三组数字不可互推）',
                '',
                '| 边界 | 说明 |',
                '| --- | --- |',
                '| 周期概览均值 vs 节点掌握度加权 | 前者按任务次数算术平均，回答「这周期整体考得怎么样」；后者按 `w` 加权，回答「单个知识点现在是什么水平」。两者不相等是正常现象，页面不得互相引用，更不得为了让它们相等而改公式 |',
                '| 热力累计失分率 vs 节点得分率 | 前者是有效场次 `loss` 的算术平均，后者是按 `w` 加权的 `rate`；只有恰好 1 场考查时才互补为 100 |',
                '',
                '### 6 已知实现差异（原型 vs 本章规范）——本版已全部收敛',
                '',
                '| 编号 | 位置 | 收敛结果 |',
                '| --- | --- | --- |',
                '| D1 | XK-04 卡3 达标率分母 | 已收敛：分母取 `mSet`（题目挂接的 kpTree 末级节点 + 被挂接的能力末级节点）；达标 / 薄弱 / 未掌握三档在同一集合内正算，三者之和恒等于分母 |',
                '| D3 | XK-04 徽章与副行 | 已收敛：提交率（276 ÷ 288 = 95.8%）由周期模型实时派生；原演示常量中的教学跟进类指标（含其固定百分比）已随跟进功能整体删除，不再保留任何演示数值 |',
                '| D4 | XK-06 节点得分率 | 已收敛：节点掌握度 = 100 − Σ(`w` × `loss`) ÷ Σ`w`，`loss` 由单场题目挂接聚合而来（见 CALC-01 §7）；前端只做档位映射 |',
                '',
                '### 7 数据基座：末级知识点图谱与题目挂接',
                '',
                '末级知识点取自教研标签表（《维度标签数据-高中数学》同步知识点表的末级目录），并入原有知识体系形成四层结构：**模块 → 章 → 节 → 考核项（kpTree 末级节点）→ 末级知识点（原子）**。',
                '',
                '| 层 | 来源 | 挂接关系 |',
                '| --- | --- | --- |',
                '| 末级知识点（原子） | 教研标签表末级目录：目录 id + 知识点名 + 归属考核项 + 模块 | 题目 → 多个末级知识点（一题多标签，不限额） |',
                '| 考核项 | kpTree 末级节点（页面「考核项」） | 末级知识点 → 归属考核项（多对一） |',
                '| 章 / 模块 | kpTree 上级节点 | 由有派生值的子节点回算均值，未覆盖子树保留基线值 |',
                '',
                '**派生链（单场 → 周期）**',
                '',
                '1. 单场知识点得分率 `qRate`：作业、考试两类任务已分别实现计算，本 PRD 不展开算式；同一道题可被多个知识点引用，各知识点得分率之间不存在加总守恒关系；',
                '2. 考核项单场得分率 = 其下全部末级知识点对应题目**合并后**按分值加权（同一场同一考核项内合并计算，避免同一道题被重复计入）；',
                '3. 周期掌握度 = Σ(`w` × 单场得分率) ÷ Σ`w`，见 XK-06A；',
                '4. 父节点掌握度 = 有派生值子节点的算术平均，逐层向上回算；',
                '5. 能力维度独立挂接：题目可同时标注能力素养标签，能力末级节点得分率 = 挂接该能力的题目按分值加权。',
                '',
                '**证据规则**',
                '',
                '- 挂接即证据：末级知识点在本周期没有任何题目挂接，就不产生得分率，也不进 `mSet`、不进达标率分母；',
                '- 不进集合 ≠ 0 分：页面不显示 0，也不显示档位色（未知 ≠ 未掌握）；',
                '- 原型题库规模：本周期 6 场任务（共 56 题）、末级知识点 61 条，覆盖当前考核项所在的集合与逻辑、函数基础、指数与对数、三角函数等模块；接入真实数据时原子表按教研标签表增量补行即可，派生链不需改动。',
                '',
                '> 本章只登记口径，不重复各章交互细节。新增任何指标时，先在 CALC-01 §3 登记阈值、在 CALC-01 §4 登记使用位置，再改页面——顺序颠倒就会出现同一个数字两种算法。'
            ].join('\n')
        },
        {
            id: 'CHG-01', group: 'CHG', title: '更新记录',
            body: [
                '**用途**：登记 PRD 口径的每次修订（时间、涉及章节、改了什么），供评审与二次开发核对；只记变更，不重复正文。历史条目中的旧子章节编号只用于追溯当时改动，不代表现行目录仍保留这些章节；当前口径以 XK-07 为准。',
                '',
                '**2026-12-07 · XK-04、CALC-01 稳定度需至少两次有效场次**',
                '',
                '- 稳定度 = 100 − `σ`，而 `σ` 的总体标准差分母是 `n`：`n` = 1 时 `σ` 恒为 0、稳定度恒为 100，得出的是「只考一次所以极其稳定」的假结论。故 `n` < 2 时不再输出稳定度，而非只改文案。',
                '- XK-04 卡2：卡值置「—」、副行改为「仅纳入 1 次任务，无波动可算 · 至少选择两次作业或考试」，悬停说明补「至少需选择两次作业或考试，仅 1 次时无法计算波动」。',
                '- XK-04 周期结论「稳定度」条：出现条件由「必出」改为 `n` ≥ 2，`n` = 1 时整条不生成（不写「稳定度 —（标准差 —）…表现稳定」，那是把「无波动可算」误读成「波动小」）。',
                '- 与二期（学科学情二期）同口径。已知限制：班级层 `periodTasks` 为演示用固定 6 场，`n` < 2 当前不可达，属防御性分支；按学情来源勾选决定 `n` 不在本次范围。',
                '',
                '**2026-11-30 · XK-07 取消诊断面板注释说明**',
                '',
                '- 顽固薄弱、前序断层、易混淆、易错点、已达标五个标签的顶部判定注释与底部说明全部移除，页面只保留清单与卡片；卡片自带的判断依据（如易混淆「判断依据」、易错点跨点提示）不受影响。',
                '- 随元素下线的动态说明：断层「暂不能归因」断点汇总、已达标「达标线与统计范围」说明；判定规则本身不变，仅不再在页面重复展示。',
                '- XK-07 §6 删除底部固定说明引用，口径说明统一收敛到 PRD。',
                '',
                '**2026-11-30 · XK-07 知识点多关联易错点合并展示**',
                '',
                '- 同一知识点可关联多个易错点：关系归一与双未掌握过滤口径不变，符合条件关系按知识点合并为一卡，右侧逐行列出各关联易错点及其自身本周期独立得分率，不做均分。',
                '- 排序改为知识点得分率升序、最低关联易错点得分率升序、知识点名称；Tab 徽标改计合并后的知识点数；题型情境取合并后 `qts` 首项。',
                '- 演示关系为「单调性」补充第二个易错点「分类讨论遗漏」；跨点提示仍只统计 ≥3 个知识点的双未掌握关系。',
                '',
                '**2026-11-30 · XK-07、XK-12.3、CALC-01 易错点独立得分率口径**',
                '',
                '- 易错点卡片删除命中人次、参与人次、命中率及轨道，改为在双端分别展示知识点与易错点自身的本周期独立得分率。',
                '- 演示关系补充 `pitId + pitRate`，正式启用双未掌握出卡；任一端暂无周期数据不进入清单、徽标或排序，不以另一端得分率或关联均分替代。',
                '- 排序改为易错点得分率升序、知识点得分率升序；题型只读取题库提供的主要情境，跨点提示只统计双未掌握关系。',
                '',
                '**2026-11-30 · XK-07、XK-09、XK-12、CALC-01 易混淆双端得分率口径**',
                '',
                '- 易混淆正式诊断只读取题库同级 A/B 关系与双方本周期独立得分率；双端均有数据且至少一侧低于未掌握线才出卡，任一端未知不进入清单、徽标、排序或综合教学建议。',
                '- 分级与排序统一为双弱优先、单弱其次，再按较低侧得分率升序；卡片展示双端得分率和固定判断依据，不再生成作答命中统计或典型混淆表现。',
                '- 得分率只确定辨析优先级，不能证明学生已发生混淆；未达正式条件的关系在当前点非未学时仍可作全班预防性辨析。教学建议、关联抽屉、加练依据和全局指标口径同步更新。',
                '',
                '**2026-11-30 · XK-07 易错点卡片双端关系展示**',
                '',
                '- 卡片由「易错点 + 关联知识点」改为「知识点 → 常见易错 → 易错点」双端结构，左右分别标注角色，避免“关联”语义不明。',
                '- 命中人次、命中率、主要题型与跨点提示下沉为辅助信息；中间方向不表示前序或因果。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易错点双未掌握与暂无数据口径**',
                '',
                '- 补充目标出卡条件：当前点与关联对象均须有本周期独立得分率且低于未掌握线，同时存在题库易错关系和本周期作答命中。',
                '- 关联对象暂无周期数据时保持未知，只在关联关系详情提示，不进入易错点清单、徽标、排序或教学建议，不按 0 分或未掌握处理。',
                '- 明确关联对象 ID 与可空独立得分率的数据要求；禁止用命中率、当前点得分率、关联均分或历史得分率替代。当前原型尚未接入该数据链路。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易错点取消题型一级维度**',
                '',
                '- 标签由「题型易错点」改为「易错点」，统计单元收敛为「关联知识点 × 易错点」；跨题型记录先归一，再汇总命中与参与人次，徽标只计关系数。',
                '- 题型不再参与出卡条件、关系归一、计数和排序，仅显示命中人次最多的主要题型；无可靠题型挂接时隐藏。',
                '- 双未掌握门槛尚未启用，关联对象独立得分率未接入前不得以命中率替代掌握度。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易错点关系定义修正**',
                '',
                '- 易错点明确为题库维护的关联关系，不是阅卷标注或客观题现象；作答命中只决定是否在诊断区出卡，不反向创建关系。',
                '- 页面底部说明、未接入空态和常见易错关系生成条件同步修正。',
                '',
                '**2026-11-30 · XK-07、XK-09 取消前后序证据 Tab**',
                '',
                '- 诊断区收敛为顽固、断层、混淆、易错、已达标五类；删除全量证据计数、周期内考查清单与「待诊断」摘要。',
                '- 证据四态及无证据红线继续服务图谱、断层回溯与关联诊断；断层顶部按实际证据断点汇总暂不能归因数量，处置仍从对应卡片进入。',
                '- 教学建议空态不再被无关未考节点阻断，文案改为「本周期未生成需要处置的诊断项；未考查内容不作掌握结论」。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易混淆双端点修正**',
                '',
                '- 易混淆关系只含同级 A/B 两端点，删除第三「关联知识点」字段及卡片标签；A/B 名称按各自掌握情况着色，无证据恒灰。',
                '- 演示关系改用当前知识树中实际存在的同级节点 ID；同点内部方向混淆按易错点标签记录。分级、关联诊断和加练范围只读取 A/B，不再由第三知识点补位。',
                '',
                '**2026-11-30 · XK-07 知识图谱诊断规则重构**',
                '',
                '- 主章节与原子章节合并为单一 XK-07，六类标签统一按「判断口径 → 文案模板 → 教学建议 → 空态」说明。',
                '- 易混淆补充无序对归一、显式作答命中、按学生与任务去重、分级排序及证据化文案；题库无定义、口诀等内容时使用通用教学动作，不生成学科结论。',
                '- 断层回溯统一为最多 8 层；多标签独立展示，不再强制归并唯一主因。页面已同步易混淆证据化生成、两个一级证据类型、易错空态和同源教学建议；演示记录不代表真实题库或阅卷数据已接入。',
                '',
                '**2026-11-25 · XK-09 导出按钮位置与命名**',
                '',
                '- 唯一导出按钮由模块头移入「综合教学建议」卡片底部，文案「导出综合建议」，样式沿用次级按钮并右对齐。理由：导出的就是这张卡片的整合结论，按钮贴在被导出对象上，不必再靠文案解释导的是哪一份。',
                '- 连带空态口径变更：按钮随卡片一起隐藏，不再有模块头常驻入口——没有可执行方案时页面本就不出现导出口（导出函数内对无教学动作仍保留提示兜底，防以后入口位置再变时产出空表）。',
                '- 模块头右侧只留说明文案，不含任何导出按钮。',
                '',
                '**2026-11-25 · XK-09 导出入口与导出内容**',
                '',
                '- 导出入口由「导出建议单（逐条）」与综合块「导出建议」两个并列按钮收敛为一个（位置与命名最终以「2026-11-25 · XK-09 导出按钮位置与命名」为准）。理由：两份文件五类条目的数据依据逐字相同、重叠七八成，同时发给同一人易生「哪份为准」。',
                '- 导出内容只保留综合教学建议：抬头、教学路径、综合建议句、6 列明细（序号 / 类型 / 关注范围 / 关注项数 / 使用场景 / 页面入口）。',
                '- 数据依据不进导出：曾以「建议依据附录」作为第二段随文件下发，因与第一段重复且使文件失去「一页执行方案」的用途而取消；依据一律回页面查看，「页面入口」列即对应落点。',
                '- 无教学动作（只命中关系建设引导）或六类全不命中时不产文件、只给提示，避免下发空表。',
                '- 关注范围给去重后全量名单，不套页面「前 3 项 + 等 N 项」截断；文件带 BOM，文件名「学科学情_综合教学建议_{维度}_{yyyymmdd}.csv」；抬头「前置关系标注覆盖」仅在入选含前序补偿且覆盖度 <60% 时输出。',
                '',
                '**2026-11-24 · XK-07 规则 6、参数总表**',
                '',
                '- 方法掌握由「关联知识点得分率算术平均」改为「该方法自身的周期得分率」：按题库 methods 标签挂接题目的分值加权，时间衰减与知识点同口径。',
                '- 方法薄弱改为自身得分率低于未掌握阈值（默认 60%，随档位联动）且证据等级 ≥B；关联点 ≥2 由准入条件降为覆盖度提示（≥5 个知识点建议连排 2 课时）。',
                '- 数据依赖：题库未回传 methods 标签则该方法无自身得分率、显示「-」，禁止用关联点均分顶替。',
                '',
                '**2026-11-24 · XK-07 规则 7、参数总表**',
                '',
                '- 能力短板由「关联知识点 ≥8 个且平均得分率低于 65%」改为「能力自身周期得分率低于未掌握阈值（默认 60%，随档位联动）且证据等级 ≥B」。',
                '- 关联知识点 ≥8 降为覆盖度提示与并列排序，不参与判定。',
                '- 依赖侧当日暂不变：薄弱点占比 ≥40% 且无考查边→标「待补测」，禁止直接判薄弱。（同日稍后已改为单侧口径，见下文「2026-11-24 · XK-07B 规则 7」）',
                '',
                '**2026-11-24 · XK-12.3、CALC-01**',
                '',
                '- 解题方法、考查能力两行的生成条件同步改为自身得分率。',
                '- 指标对照里「方法掌握度 = 关联知识点得分率算术平均」拆为「方法 / 能力掌握度 = 各自维度的自身周期得分率」。',
                '',
                '**2026-11-24 · XK-06 详情面板、XK-07A**',
                '',
                '- 详情面板关联清单行尾口径：前置 / 后续 / 易混淆 / 子节点 / 考查与依赖能力 / 题型 / 方法 / 易错点的对端同属知识点维度，行尾只出对端自身周期得分率，取不到显示「-」。',
                '- 删除关联知识点均值派生口径（relAvgOf 与 .kg-rel-avg）。',
                '- 详情面板关联清单的显示口径已正式写入 XK-06「详情面板关联清单显示口径」：8 组固定顺序、行格式（色点 + 名称 + 行尾得分率）、禁止派生均值、点击跳转与空态、能力详情与计数去重；XK-07A 只保留「能力是知识点维度之一」的语义并指回 XK-06，不再复述显示细节。',
                '',
                '**2026-11-24 · XK-07A、能力详情**',
                '',
                '- 明确依赖能力 / 考查能力两类关系的对端就是「能力」：能力同属知识点维度，面板取其自身周期得分率。',
                '- 新增能力详情：点击能力行进入，反向列出挂接该能力的知识点（分考查 / 依赖两组，行尾出各知识点自己的周期得分率）与子能力。',
                '- 能力不上画布，所以能力详情不提供前后序关联诊断入口；画布仍只画知识点之间的前置 / 易混淆与层级结构边。',
                '- 同一知识点同时挂考查与依赖时计数去重（规则 7 只计一次），两个分组仍按关系类型分列。',
                '',
                '**2026-11-24 · XK-07B 规则 7、XK-12.3、XK-07A**',
                '',
                '- 规则 7 由「能力二分」改为「能力判定」：考查能力 / 依赖能力两类关系的对端都只取该能力自身的周期得分率，删除依赖侧「关联薄弱点占比 ≥40%」聚合与「无考查边」前提。',
                '- 「待补测」不再由占比推导，改为证据态：该能力本周期无作答证据即标「待补测」，属数据缺口，不判薄弱。',
                '- XK-12.3 依赖能力行、XK-07A 关系表诊断用途列、CALC-01 指标对照同步改为单侧口径；XK-06 详情面板条款同步删除「占比在规则 7 聚合层计算」的表述。',
                '',
                '**2026-11-24 · XK-07B 规则 1/6/7、参数总表、XK-07C**',
                '',
                '- 修掉规则 7 与规则 1 的矛盾：能力短板由「证据等级 ≥B」改为「证据等级 A（≥3 场直接考查）」；B 级（1~2 场）只出「疑似短板」，进折叠带，不作结论。',
                '- 方法一侧同步对齐（同一条证据门槛参数覆盖两个维度，不能只改一半）：方法薄弱改 A 级判定，B 级出「疑似方法薄弱」进折叠带。',
                '- 参数总表「方法 / 能力诊断证据门槛 ≥B」拆为两档：「短板证据门槛（A 档）≥3 场」与「疑似带（B 档）1~2 场，只进折叠带」；方法 / 能力覆盖度提示线合并为 5 / 8 个知识点。',
                '- XK-07C 补一句：B 级疑似不进主因排序，只有 A 级可争夺主因；XK-12.3 两行、CALC-01 指标对照两行、XK-07 二期预留同步。',
                '',
                '**2026-11-24 · XK-07C、XK-07B 规则 2、CALC-01**',
                '',
                '- XK-07C 明确主因留空态：某知识点仅有 B 级（1~2 场）命中、凑不出任何 A 级结论时，主因位留空并显示「疑似（证据不足）」，疑似项只进折叠带，不生成动作、不计入建议条数。',
                '- 删除规则 2 强度的「1~2 次观察」档：命中门槛已要求 ≥3 次不同任务失分，该区间不可达；强度收敛为两档（≥5 次结构性 / 3~4 次疑似）。XK-07 六标签表、XK-07B 规则 2、CALC-01 顽固强度分档、XK-07A 处置表同步。',
                '',
                '**2026-11-24 · XK-09 空态**',
                '',
                '- 教学建议空态由单句「各项诊断均无异常」拆为两支：「疑似优先」（折叠带存在 B 级疑似时提示补测，不得说无异常）与「全无」；并明确 C / D 级证据按 XK-07D 归入待诊断，不计入「无异常」。',
                '',
                '**2026-11-24 · XK-07B 规则集、XK-07A、XK-07C、XK-12.3、CALC-01、XK-09、XK-13**',
                '',
                '- 规则集由 8 条收敛为 6 条：删除原规则 6（方法聚合）与原规则 8（考法覆盖），原规则 7（能力判定）改称规则 6。理由：方法专题依赖病型、考法依赖题点-知识点映射，两者本期都没有数据链路，连规则带参数一并下线，避免留一条永远判不出结论的规则。',
                '- 历史条目按重编号对应阅读：旧「规则 6」= 方法（已删）、旧「规则 7」= 能力（现规则 6）、旧「规则 8」= 考法（已删）。',
                '- 连带清除：参数总表的方法与考法参数、XK-07A 关系表两行诊断用途、诊断单元矩阵「方法聚合 / 考法覆盖」两行、XK-07C 主因表「考法未验证」、XK-12.3 解题方法行的后台计算、CALC-01 方法 / 考法两行阈值、XK-07D 对规则 8 的引用、XK-09 空态「疑似方法薄弱」。21 类关系本身不删，只把方法 / 考法的诊断用途标为本期不做。',
                '- XK-09 达标线修正为 80%（3 档与 4 档相同）：原文按「当前最高档下限」取值，4 档会算出 90%，与 CALC-01 §3 冲突。90% 是 4 档「优秀」下限，只用于档位展示、不作达标线；已达标数与「减量维持」文案同步。',
                '- XK-09 根因回溯由「最多 8 层」改为「最多 5 层」，与 XK-07B 规则 3 的闸 1、CALC-01 §3「断层回溯层数」同一口径，超限文案统一为「超过 5 层未定位根因」。',
                '- 周期概览 KPI 统一 5 卡：XK-13 处置矩阵与 AC-08 原写 6 张，与实际渲染的 5 卡（平均得分率 / 稳定度 / 知识点达标率 / 顽固薄弱知识点 / 提交率）不符，已全部改为 5。',
                '- 参数总表补齐三项（上升错因阈值 3 个百分点、易混链长 ≤3 对、断层清单条数上限 5 项），并声明本表只是 CALC-01 §3 的速查镜像，两处冲突以 CALC-01 §3 为准。',
                '- 引用与编号修复：AC-13 缺号改为 AC-11；正文「§3」「§7」统一加「CALC-01」前缀（原引用本身有效，仅补出处消除跨章歧义）；XK-02 补「并同步学生追踪」，XK-13 模块名补「/ 学生追踪筛选条」，XK-04 抽屉正文改为与 `mSet` 同源口径。',
                '',
                '**2026-11-24 · XK-07 已达标、XK-09 已达标数、CALC-01 §3**',
                '',
                '- 判达标由「有效场次 ≥2 场」改为「≥3 场」，1~2 场标「待确认」并进折叠带、不计入已达标数。原口径与 XK-07B 规则 1（A 级 = ≥3 场才可定性，含达标）和 XK-13 的 L4（周期 ≤2 场结论仅供参考）冲突：规则 1 写明「全部诊断共用、先行过滤」，2 场的节点本不该进入「可定性」。',
                '- 新阈值登记进 CALC-01 §3 阈值总表「判达标场次门槛」，并在该行注明 XK-04 达标率卡不设此门槛——达标率卡回答「本周期掌握面多大」，用 mSet 全量；「已达标」回答「哪些点可减量维持」，需 ≥3 场稳定证据才敢减量。两者不可互推。',
                '- 「减量维持」建议引用的已达标数同步加上场次门槛，避免建议数与标签计数不同源。新增 AC-12 验收：1~2 场达标的节点不得进已达标，第 3 场仍达标才转正。',
                '',
                '**2026-11-24 · XK-07、XK-07A、XK-07B、XK-07C、XK-07D**',
                '',
                '- 这 5 章此前存在两套写法：抽屉为详版（含 `## 一、二、三` 小标题、4~5 列表格、页面表现列），PRD.md 为精简版（粗体段落 + 3 列表格）。现按「以抽屉为准」逐字回写 PRD.md，21 章双载体全部逐字一致。',
                '- 回写前逐项核对抽屉版未丢事实：边数（915 / 919 / 902 / 401 / 26 / 149）、关系度常量（90 / 85 / 95）、参数（覆盖度提示线 8 个知识点、227 对去重只计一次、1 个 45 节点环、链长 ≤3、命中 ≥5 人次才出卡、不设 1~2 次档）与原因码表均无遗漏。抽屉版另有精简版缺的内容：REL-MISSING / REL-CHANGED / REL-CYCLE / REL-OFF / MAP-MISSING 五个原因码、冲突消解项序 6 条完整、标签表增「一句话说明」与「对应规则」两列。',
                '- 修正上一轮改出的自相矛盾：XK-07 流程图第 2 步原写「规则 0~6」，紧接一行却写「按 6 条规则逐一命中」；规则 0 是步骤 1 的可诊断性门卫、不计入 6 条，故改为「规则 1~6」。',
                '',
                '**本次复核后维持不变**',
                '',
                '- 画布边界：仅渲染知识点与知识点之间的前置、易混淆（有向箭头）与层级结构边；能力 / 题型 / 方法 / 易错点不上图，只在详情面板展示（能力行点击进入能力详情）。',
                '- 证据红线：未知 ≠ 未掌握。无本周期作答证据的节点不出得分率、不显示 0、不显示档位色，行尾显示「-」。',
                '',
                '**遗留与待定**',
                '',
                '- 题库当前只回传 atoms / abilities 两个标签字段，methods / types / errors 缺失：规则 6（能力判定）与题型 / 易错点行尾在真实数据上恒为「-」，须待题库补字段，不得以关联知识点均分填充。方法 / 考法两条诊断本期不做，不再计入该缺口。'
            ].join('\n')
        }
    ];

    const prdFab = document.getElementById('prdFab');
    const prdDrawer = document.getElementById('prdDrawer');
    const prdCloseBtn = document.getElementById('prdClose');
    const prdToc = document.getElementById('prdToc');
    const prdContent = document.getElementById('prdContent');
    if (!prdFab || !prdDrawer || !prdToc || !prdContent) return;

    /* ---------- 手动编辑：localStorage 覆盖层 ---------- */
    // 仅存储与默认内容不同的章节；渲染时覆盖默认 body，默认内容始终可从代码恢复
    const PRD_STORAGE_KEY = 'xkStPrdOverrides_phase1_v1';
    let prdOverrides = prdLoadOverrides();
    let prdEditingId = null; // 同一时刻仅允许一个章节处于编辑态

    function prdLoadOverrides() {
        try {
            const raw = localStorage.getItem(PRD_STORAGE_KEY);
            const obj = raw ? JSON.parse(raw) : {};
            if (!obj || typeof obj !== 'object') return {};
            // 兼容 v1 字符串格式：无 base 指纹 → 视为基于未知旧默认，渲染不覆盖（编辑态仍可查看 / 恢复）
            Object.keys(obj).forEach(k => {
                if (typeof obj[k] === 'string') obj[k] = { body: obj[k], base: null };
            });
            return obj;
        } catch (err) {
            return {};
        }
    }

    function prdPersistOverrides() {
        try { localStorage.setItem(PRD_STORAGE_KEY, JSON.stringify(prdOverrides)); } catch (err) { /* 存储受限时静默 */ }
    }

    // 默认 body 指纹：代码默认升级后，基于旧默认的本地覆盖自动失效，避免抽屉与原型口径脱节
    function prdBaseOf(sec) {
        return sec.body.length + '|' + sec.body.slice(0, 32);
    }

    function prdHasRawOverride(id) {
        return Object.prototype.hasOwnProperty.call(prdOverrides, id);
    }

    function prdHasOverride(id) {
        const ov = prdOverrides[id];
        const sec = prdSecOf(id);
        return !!ov && !!sec && ov.base === prdBaseOf(sec);
    }

    function prdSecOf(id) {
        return PRD_SECTIONS.find(s => s.id === id) || null;
    }

    function prdBodyOf(s) {
        return prdHasOverride(s.id) ? prdOverrides[s.id].body : s.body;
    }

    /* ---------- Markdown 渲染：极简子集（无依赖，先转义后解析，不执行 HTML） ----------
       支持：# ~ ### 标题（→ h4，#### 及以上 → h5）、段落、- / 1. 列表（行首每多缩进 2 空格即下一层）、
       GFM 表格（:--: 控制对齐）、> 提示块（→ .prd-note）、--- 分隔线、``` 代码块；
       行内 **粗体** / `code` / ~~删除~~ / 【隐藏】/【演示】。
       不支持：斜体、图片、链接、内联 HTML（正文文本一律先转义再输出，写标签只会显示为文本）。
       章节 body 的唯一格式是 Markdown：代码内默认值、本地覆盖层、导入的 .md 三处都是 Markdown 原文。 */
    const PRD_HTML_HEAD = /^\s*<(p|ul|ol|table|div|section|blockquote|h[1-6])\b/i;

    function prdEsc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // 行内语法：先把 `code` 抽出占位，其余文本已转义，替换只生成白名单标签
    function prdInline(s) {
        const codes = [];
        const out = prdEsc(s)
            .replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; })
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/~~([^~]+)~~/g, '<del>$1</del>')
            .replace(/【隐藏】/g, '<span class="prd-hidden-tag">隐藏</span>')
            .replace(/【演示】/g, '<span class="prd-demo-tag">演示</span>');
        return out.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + codes[+i] + '</code>');
    }

    function prdMdSplitRow(line) {
        let s = String(line).trim();
        if (s.charAt(0) === '|') s = s.slice(1);
        if (s.charAt(s.length - 1) === '|') s = s.slice(0, -1);
        return s.split('|').map(c => c.trim());
    }

    function prdMdIsTableSep(line) {
        if (String(line).indexOf('|') < 0) return false;
        const cells = prdMdSplitRow(line);
        return cells.length > 0 && cells.every(c => /^:?-+:?$/.test(c));
    }

    // 段落合并的终止条件：遇到任一新的块级起始行
    function prdMdIsBlockStart(lines, i) {
        const t = String(lines[i]).trim();
        if (!t) return true;
        if (/^#{1,6}\s/.test(t)) return true;
        if (t.charAt(0) === '>') return true;
        if (/^(-{3,}|\*{3,})$/.test(t)) return true;
        if (t.indexOf('```') === 0) return true;
        if (/^([-*+]|\d+\.)\s+/.test(t)) return true;
        if (t.indexOf('|') > -1 && i + 1 < lines.length && prdMdIsTableSep(lines[i + 1])) return true;
        return false;
    }

    // 列表递归：按缩进量切层
    function prdMdList(items, pos, indent) {
        const tag = items[pos].ordered ? 'ol' : 'ul';
        let out = '<' + tag + '>';
        let i = pos;
        while (i < items.length && items[i].indent >= indent) {
            const it = items[i];
            if (it.indent > indent) { // 首项缩进突增：作为同级子表输出
                const sub0 = prdMdList(items, i, it.indent);
                out += sub0.html;
                i = sub0.next;
                continue;
            }
            i++;
            let inner = '';
            if (i < items.length && items[i].indent > indent) {
                const sub = prdMdList(items, i, items[i].indent);
                inner = sub.html;
                i = sub.next;
            }
            out += '<li>' + prdInline(it.text) + inner + '</li>';
        }
        return { html: out + '</' + tag + '>', next: i };
    }

    function prdMd(src) {
        const text = String(src == null ? '' : src).replace(/\r\n?/g, '\n').trim();
        if (!text) return '';
        if (PRD_HTML_HEAD.test(text)) return text; // 兼容旧版 HTML body 直出（历史覆盖层）

        const lines = text.split('\n');
        const out = [];
        let i = 0;
        while (i < lines.length) {
            const line = lines[i];
            const t = line.trim();
            if (!t) { i++; continue; }

            // ``` 代码块
            if (t.indexOf('```') === 0) {
                const buf = [];
                i++;
                while (i < lines.length && lines[i].trim().indexOf('```') !== 0) { buf.push(lines[i]); i++; }
                i++; // 跳过结束围栏
                out.push('<pre class="prd-code"><code>' + prdEsc(buf.join('\n')) + '</code></pre>');
                continue;
            }

            // --- 分隔线
            if (/^(-{3,}|\*{3,})$/.test(t)) { out.push('<hr>'); i++; continue; }

            // # 标题
            const hm = /^(#{1,6})\s+(.*)$/.exec(t);
            if (hm) {
                const lv = hm[1].length <= 3 ? '4' : '5';
                out.push('<h' + lv + '>' + prdInline(hm[2]) + '</h' + lv + '>');
                i++;
                continue;
            }

            // > 提示块（连续行合并为一段）
            if (t.charAt(0) === '>') {
                const qs = [];
                while (i < lines.length && lines[i].trim().charAt(0) === '>') {
                    qs.push(lines[i].trim().replace(/^>\s?/, ''));
                    i++;
                }
                out.push('<div class="prd-note">' + prdInline(qs.join(' ')) + '</div>');
                continue;
            }

            // GFM 表格：含 | 且下一行为分隔行
            if (t.indexOf('|') > -1 && i + 1 < lines.length && prdMdIsTableSep(lines[i + 1])) {
                const head = prdMdSplitRow(t);
                const aligns = prdMdSplitRow(lines[i + 1]).map(c => {
                    if (/^:.+:$/.test(c)) return 'center';
                    if (/^:/.test(c)) return 'left';
                    if (/:$/.test(c)) return 'right';
                    return '';
                });
                i += 2;
                const rows = [];
                while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') > -1) {
                    rows.push(prdMdSplitRow(lines[i]));
                    i++;
                }
                const th = '<tr>' + head.map((c, k) => '<th' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>'
                    + prdInline(c) + '</th>').join('') + '</tr>';
                const tb = rows.map(r => '<tr>' + head.map((c, k) => '<td' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>'
                    + prdInline(r[k] || '') + '</td>').join('') + '</tr>').join('');
                out.push('<table><thead>' + th + '</thead><tbody>' + tb + '</tbody></table>');
                continue;
            }

            // - / 1. 列表（连续列表行整体收集后递归建层）
            if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
                const items = [];
                while (i < lines.length) {
                    const lm = /^(\s*)([-*+]|\d+\.)\s+(.*)$/.exec(lines[i]);
                    if (!lm) break;
                    items.push({ indent: lm[1].replace(/\t/g, '    ').length, ordered: /\d+\./.test(lm[2]), text: lm[3] });
                    i++;
                }
                if (items.length) { out.push(prdMdList(items, 0, items[0].indent).html); continue; }
            }

            // 普通段落：连续非块起始行以空格合并
            const para = [t];
            i++;
            while (i < lines.length && !prdMdIsBlockStart(lines, i)) { para.push(lines[i].trim()); i++; }
            out.push('<p>' + prdInline(para.join(' ')) + '</p>');
        }
        return out.join('\n');
    }

    // 轻提示（复用 proto-toast 样式，独立于主模块私有 showProtoToast）
    let prdToastTimer = null;
    function prdToast(msg) {
        let t = document.getElementById('protoToast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'protoToast';
            t.className = 'proto-toast';
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(prdToastTimer);
        prdToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    // 表格外包一层横向滚动容器：窄抽屉下宽表可横向滚动，不再逐字竖排
    function prdMdBox(md) {
        return prdMd(md)
            .replace(/<table>/g, '<div class="prd-table-scroll"><table>')
            .replace(/<\/table>/g, '</table></div>');
    }

    // 渲染目录（按 XK / ST 两组）与全部章节内容；含本地修改的章节带「已修改」标记与目录圆点
    function prdRender() {
        prdToc.innerHTML = PRD_GROUPS.map(g => {
            const items = PRD_SECTIONS.filter(s => s.group === g.key).map(s =>
                '<div class="prd-toc-item" data-sec="' + s.id + '"><span class="toc-no">' + s.id + '</span><span>' + s.title + '</span>'
                + (prdHasOverride(s.id) ? '<i class="toc-dot" title="含本地修改"></i>' : '')
                + '</div>'
            ).join('');
            return '<div class="prd-toc-group">' + g.name + '</div>' + items;
        }).join('');
        prdContent.innerHTML = PRD_SECTIONS.map(s =>
            '<section class="prd-sec" id="prd-sec-' + s.id + '">'
            + '<div class="prd-sec-h"><span class="sec-no">' + s.id + '</span><span>' + s.title + '</span>'
            + (prdHasOverride(s.id) ? '<span class="prd-modified">已修改</span>' : '')
            + '<i class="fas fa-pen prd-sec-edit" data-prd-edit="' + s.id + '" title="编辑本章节"></i>'
            + '</div><div class="prd-sec-body">' + prdMdBox(prdBodyOf(s)) + '</div></section>'
        ).join('')
            + '<p class="prd-note">与原型目录下的 PRD.md 同源，徽章（XK-nn / ST-nn）与章节一一对应。头部胶囊可在评审版（抽屉悬浮，页面零改动）与开发版（抽屉停靠右侧，页面让位并排）之间切换；抽屉左边缘可拖动调宽（360~960px，双击复位该形态默认宽度，两形态各自记忆）；章节铅笔图标可编辑正文（<b>Markdown 原文</b>，存 localStorage，可经头部导出 / 导入 .md 文档）。隐藏模块（学科学情卡3、共性错题清单；学生追踪卡3、个人失分明细）DOM 保留，可直接恢复。</p>';

        prdSearchRefresh();   // 重渲（编辑保存 / 恢复默认 / 导入）后重放搜索命中与高亮
    }

    // 定位到指定章节：目录选中 + 内容滚动 + 标题闪烁高亮
    function prdLocate(id) {
        const sec = document.getElementById('prd-sec-' + id);
        if (!sec) return;
        prdToc.querySelectorAll('.prd-toc-item').forEach(el => {
            el.classList.toggle('active', el.getAttribute('data-sec') === id);
        });
        prdContent.scrollTop = Math.max(0, sec.offsetTop - 12);
        sec.classList.remove('prd-flash');
        void sec.offsetWidth; // 强制 reflow，重启动画
        sec.classList.add('prd-flash');
        const tocItem = prdToc.querySelector('.prd-toc-item[data-sec="' + id + '"]');
        if (tocItem && tocItem.scrollIntoView) tocItem.scrollIntoView({ block: 'nearest' });
    }

    /* ---------- 顶部关键词搜索：输入 → 结果下拉（标题优先，命中高亮）→ 点击定位 ---------- */
    const prdSearchInput = document.getElementById('prdSearchInput');
    const prdSearchClear = document.getElementById('prdSearchClear');
    const prdSearchResults = document.getElementById('prdSearchResults');

    // 搜索用纯文本：走同一条 prdMd 渲染链再取 textContent，保证与右侧渲染内容一致
    function prdPlainText(md) {
        const tmp = document.createElement('div');
        tmp.innerHTML = prdMd(md);
        return (tmp.textContent || '').replace(/\s+/g, ' ').trim();
    }

    let prdTerms = [];        // 当前关键词（小写；空格分隔多词按 AND 过滤）
    let prdHits = [];         // [{ id, titleHtml, snippet, count }]，与结果浮层一一对应
    let prdHitIdx = 0;        // 键盘回车下一个要定位的序号

    function prdOcc(hay, needle) {
        if (!needle) return 0;
        let n = 0;
        let i = hay.indexOf(needle);
        while (i > -1) { n++; i = hay.indexOf(needle, i + needle.length); }
        return n;
    }

    // 标题 / 片段高亮：先转义原文再按关键词包 mark（不引入用户输入）
    function prdHi(text) {
        const src = String(text);
        const lower = src.toLowerCase();
        const ranges = [];
        prdTerms.forEach(t => {
            let i = lower.indexOf(t);
            while (i > -1) { ranges.push([i, i + t.length]); i = lower.indexOf(t, i + t.length); }
        });
        if (!ranges.length) return prdEsc(src);
        ranges.sort((a, b) => a[0] - b[0]);
        let out = '';
        let pos = 0;
        ranges.forEach(r => {
            if (r[0] < pos) return;   // 关键词重叠：只取先出现的一段
            out += prdEsc(src.slice(pos, r[0])) + '<mark>' + prdEsc(src.slice(r[0], r[1])) + '</mark>';
            pos = r[1];
        });
        return out + prdEsc(src.slice(pos));
    }

    // 命中片段：取最先出现的那个关键词的首处命中，前后各留一段上下文
    function prdSnippet(plain) {
        const lower = plain.toLowerCase();
        let at = -1;
        let len = 0;
        prdTerms.forEach(t => {
            const i = lower.indexOf(t);
            if (i > -1 && (at === -1 || i < at)) { at = i; len = t.length; }
        });
        if (at === -1) return '';
        const start = Math.max(0, at - 24);
        const end = Math.min(plain.length, at + len + 28);
        return (start > 0 ? '…' : '') + prdEsc(plain.slice(start, at))
            + '<mark>' + prdEsc(plain.slice(at, at + len)) + '</mark>'
            + prdEsc(plain.slice(at + len, end)) + (end < plain.length ? '…' : '');
    }

    /* 正文命中高亮：只用 TreeWalker 在文本节点内包 mark，绝不重写 innerHTML ——
       表格单元格数、列表层级、提示块结构在搜索前后必须完全一致；
       清除时把 mark 拆回文本并 normalize() 合并相邻文本，可反复搜索 / 清空。 */
    function prdClearMarks() {
        prdContent.querySelectorAll('mark.prd-hit').forEach(m => {
            const parent = m.parentNode;
            if (!parent) return;
            parent.replaceChild(document.createTextNode(m.textContent), m);
            parent.normalize();
        });
    }

    function prdMarkNode(node) {
        const text = node.nodeValue;
        const lower = text.toLowerCase();
        const ranges = [];
        prdTerms.forEach(t => {
            let i = lower.indexOf(t);
            while (i > -1) {
                if (!ranges.some(r => i < r[1] && i + t.length > r[0])) ranges.push([i, i + t.length]);
                i = lower.indexOf(t, i + t.length);
            }
        });
        if (!ranges.length) return;
        ranges.sort((a, b) => a[0] - b[0]);
        const frag = document.createDocumentFragment();
        let pos = 0;
        ranges.forEach(r => {
            if (r[0] < pos) return;
            if (r[0] > pos) frag.appendChild(document.createTextNode(text.slice(pos, r[0])));
            const m = document.createElement('mark');
            m.className = 'prd-hit';
            m.textContent = text.slice(r[0], r[1]);
            frag.appendChild(m);
            pos = r[1];
        });
        if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
        node.parentNode.replaceChild(frag, node);
    }

    function prdMarkIn(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const p = node.parentNode;
                if (!p || !node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                if (/^(SCRIPT|STYLE|TEXTAREA|MARK)$/.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(prdMarkNode);   // 先收集再替换：边遍历边改 DOM 会让 TreeWalker 丢节点
    }

    function prdMarkBody() {
        prdClearMarks();
        if (!prdTerms.length) return;
        prdContent.querySelectorAll('.prd-sec').forEach(sec => {
            if (sec.classList.contains('prd-editing')) return;   // 编辑中的章节由输入框接管
            const box = sec.querySelector('.prd-sec-body');
            if (box) prdMarkIn(box);
            const head = sec.querySelector('.prd-sec-h');    // 章节标题也参与命中高亮（计数含标题口径）
            if (head) prdMarkIn(head);
        });
    }

    // 目录反馈：命中章节加橙杠与浅底，未命中章节淡化
    function prdMarkToc() {
        const on = prdTerms.length > 0;
        prdToc.querySelectorAll('.prd-toc-item').forEach(el => {
            const hit = on && prdHits.some(h => h.id === el.getAttribute('data-sec'));
            el.classList.toggle('toc-hit', hit);
            el.classList.toggle('toc-dim', on && !hit);
        });
    }

    // 定位：滚到章节内首个命中（无命中退回章节顶部），首个命中加橙描边，标题闪烁
    function prdSearchGo(id) {
        if (prdSearchResults) prdSearchResults.classList.remove('show');
        prdLocate(id);
        prdContent.querySelectorAll('mark.prd-hit-cur').forEach(m => m.classList.remove('prd-hit-cur'));
        const sec = document.getElementById('prd-sec-' + id);
        const first = sec ? sec.querySelector('mark.prd-hit') : null;
        if (!first) return;
        first.classList.add('prd-hit-cur');
        const top = first.getBoundingClientRect().top - prdContent.getBoundingClientRect().top
            + prdContent.scrollTop - 64;
        prdContent.scrollTop = Math.max(0, top);
    }

    // 结果浮层键盘选中项（↑↓ 循环）
    function prdSearchSelect(idx) {
        if (!prdHits.length) return;
        prdHitIdx = (idx + prdHits.length) % prdHits.length;
        prdSearchResults.querySelectorAll('.prd-search-item').forEach(el => {
            el.classList.toggle('sel', Number(el.getAttribute('data-idx')) === prdHitIdx);
        });
        const cur = prdSearchResults.querySelector('.prd-search-item.sel');
        if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
    }

    // 检索：标题 + 正文双范围，空格分隔多词按 AND；refresh=true 为重渲后重放（不主动弹浮层）
    function prdSearch(query, refresh) {
        if (!prdSearchResults) return;
        const q = (query || '').trim();
        prdTerms = q.toLowerCase().split(/\s+/).filter(Boolean);
        prdHitIdx = 0;
        if (!prdTerms.length) {
            prdHits = [];
            prdSearchResults.classList.remove('show');
            prdSearchResults.innerHTML = '';
            prdClearMarks();
            prdMarkToc();
            return;
        }
        const wasOpen = prdSearchResults.classList.contains('show');
        const hits = [];
        let total = 0;
        PRD_SECTIONS.forEach(s => {
            const title = s.id + ' ' + s.title;
            const titleLower = title.toLowerCase();
            const plain = prdPlainText(prdBodyOf(s));   // 覆盖层生效后的正文，与右侧渲染一致
            const bodyLower = plain.toLowerCase();
            // AND：每个关键词至少在本章标题或正文出现一次
            if (!prdTerms.every(t => titleLower.indexOf(t) > -1 || bodyLower.indexOf(t) > -1)) return;
            let count = 0;
            prdTerms.forEach(t => { count += prdOcc(titleLower, t) + prdOcc(bodyLower, t); });
            hits.push({ id: s.id, titleHtml: prdHi(title), snippet: prdSnippet(plain), count: count });
            total += count;
        });
        prdHits = hits;
        if (!hits.length) {
            prdSearchResults.innerHTML = '<div class="prd-search-empty">无匹配章节，试试「顽固」「错因」「口径」</div>';
        } else {
            prdSearchResults.innerHTML = '<div class="prd-search-count">' + hits.length + ' 个章节 · ' + total + ' 处命中</div>'
                + hits.map((h, i) =>
                    '<button type="button" class="prd-search-item' + (i === 0 ? ' sel' : '') + '" data-sec="' + h.id + '" data-idx="' + i + '">'
                    + '<span class="prd-search-no">' + h.id + '</span>'
                    + '<span class="prd-search-txt"><b>' + h.titleHtml + '</b>'
                    + (h.snippet ? '<em>' + h.snippet + '</em>' : '') + '</span>'
                    + '<span class="prd-search-cnt">' + h.count + '</span>'
                    + '</button>'
                ).join('');
        }
        if (refresh && !wasOpen) prdSearchResults.classList.remove('show');
        else prdSearchResults.classList.add('show');
        prdMarkBody();
        prdMarkToc();
    }

    // 重渲（编辑保存 / 恢复默认 / 导入）后重放命中与高亮，不改变当前滚动位置
    function prdSearchRefresh() {
        if (!prdTerms.length) return;
        const top = prdContent.scrollTop;
        prdSearch(prdTerms.join(' '), true);
        prdContent.scrollTop = top;
    }

    if (prdSearchInput) {
        let prdSearchTimer = null;
        prdSearchInput.addEventListener('input', () => {
            clearTimeout(prdSearchTimer);
            prdSearchTimer = setTimeout(() => prdSearch(prdSearchInput.value), 150);
        });
        prdSearchInput.addEventListener('focus', () => {
            if (prdSearchInput.value) prdSearch(prdSearchInput.value);
        });
        prdSearchInput.addEventListener('keydown', (e) => {
            const open = prdSearchResults && prdSearchResults.classList.contains('show');
            if (e.key === 'Escape') {
                if (open) { e.stopPropagation(); prdSearchResults.classList.remove('show'); return; }   // 先收浮层
                if (!prdSearchInput.value) return;   // 关键词已空：让行给抽屉自身的 Esc
                e.stopPropagation();                 // 再清关键词与高亮，不让 Esc 直接收起抽屉
                prdSearchInput.value = '';
                prdSearch('');
                return;
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (!prdHits.length) return;
                e.preventDefault();
                prdSearchSelect(prdHitIdx + (e.key === 'ArrowDown' ? 1 : -1));
                if (!open) prdSearchResults.classList.add('show');
                return;
            }
            if (e.key === 'Enter') {
                if (!prdHits.length) return;
                e.preventDefault();
                const h = prdHits[prdHitIdx];
                prdSearchSelect(prdHitIdx + 1);   // 下一次回车定位下一条
                if (h) prdSearchGo(h.id);
            }
        });
    }
    if (prdSearchClear) {
        prdSearchClear.addEventListener('click', () => {
            prdSearchInput.value = '';
            prdSearch('');
            prdSearchInput.focus();
        });
    }
    if (prdSearchResults) {
        prdSearchResults.addEventListener('click', (e) => {
            const item = e.target.closest('.prd-search-item');
            if (!item) return;
            prdSearchGo(item.getAttribute('data-sec'));
        });
    }
    // 点击搜索区以外任意位置收起结果下拉
    document.addEventListener('click', (e) => {
        if (prdSearchResults && !e.target.closest('.prd-searchbar') && !e.target.closest('.prd-search-results')) {
            prdSearchResults.classList.remove('show');
        }
    });

    function prdOpen(id) {
        prdDrawer.classList.add('open');
        prdSyncDock();                                                     // 开发版：展开即让位
        if (prdSearchResults) prdSearchResults.classList.remove('show');   // 展开抽屉时收起搜索下拉
        if (id) {
            prdLocate(id);
        } else if (!prdToc.querySelector('.prd-toc-item.active')) {
            prdLocate('XK-01');
        }
    }

    function prdCloseDrawer() {
        prdDrawer.classList.remove('open');
        prdSyncDock();   // 开发版：页面恢复全宽，body 的 margin-right 还原为原型原值
        if (prdSearchResults) prdSearchResults.classList.remove('show');
    }

    /* ---------- 视图形态：评审版（悬浮）/ 开发版（停靠并排） ----------
       评审版：抽屉悬浮在页面上方，页面零改动；开发版：抽屉停靠右侧，页面按同宽让位，两边并排对照。
       形态切换入口为抽屉头部胶囊（PRD_MODE_SWITCH）；形态与两形态各自的宽度分别记忆在 localStorage。
       形态差异只落在 html 的 prd-dock / prd-mode-dev / --prd-dock-w 与 body 的一条内联 margin-right 上：
       不改原型 DOM 结构、不改 body 宽度、不缩放页面。 */
    const PRD_VIEW_MODE = 'demo';         // 首次默认形态：'demo' 评审版 / 'dev' 开发版
    const PRD_MODE_SWITCH = true;         // true = 头部显示形态胶囊，可来回切
    const PRD_HOME_SECTION = 'XK-01';     // 无目标章节时默认定位的章节
    const PRD_MODE_KEY = 'xkStPrdMode_phase1_v1';
    const PRD_DRAWER_MIN_W = 360;
    const PRD_DRAWER_MAX_W = 960;
    const PRD_DRAWER_DEFAULT_DEMO = 640;
    const PRD_DRAWER_DEFAULT_DEV = 720;
    const PRD_DRAWER_WIDTH_KEY = 'xkStPrdDrawerW_phase1_v2';   // { demo, dev } 两形态各自的宽度
    const PRD_WIDTH_KEY_V1 = 'xkStPrdWidth_v1';               // 旧版单值：并入评审版宽度
    const PRD_DOCK_MIN_PAGE_W = 560;                          // 开发版给页面保留的最小宽度

    const prdRoot = document.documentElement;
    const prdModeBtn = document.getElementById('prdModeBtn');
    const prdWidthTip = document.getElementById('prdWidthTip');
    // 原型 body 原本的内联 margin-right：懒捕获，收起时按原值还原（不得写死成 0）
    let prdBodyMR0 = null;
    let prdDragState = null;   // { startX, startWidth }

    const prdResizeHandle = document.getElementById('prdResizeHandle');
    let prdMode = prdLoadMode();
    let prdWidths = prdLoadWidths();

    function prdLoadMode() {
        if (!PRD_MODE_SWITCH) return PRD_VIEW_MODE;   // 固定版式以配置为准，不读旧记忆
        try {
            const m = localStorage.getItem(PRD_MODE_KEY);
            if (m === 'demo' || m === 'dev') return m;
        } catch (err) { /* 存储受限时用默认形态 */ }
        return PRD_VIEW_MODE;
    }

    function prdLoadWidths() {
        const def = { demo: PRD_DRAWER_DEFAULT_DEMO, dev: PRD_DRAWER_DEFAULT_DEV };
        try {
            const obj = JSON.parse(localStorage.getItem(PRD_DRAWER_WIDTH_KEY) || 'null');
            if (obj && typeof obj === 'object') {
                return { demo: Number(obj.demo) || def.demo, dev: Number(obj.dev) || def.dev };
            }
        } catch (err) { /* 忽略损坏记忆 */ }
        try {
            const legacy = Number(localStorage.getItem(PRD_WIDTH_KEY_V1));
            if (legacy >= PRD_DRAWER_MIN_W) return { demo: legacy, dev: def.dev };
        } catch (err) { /* 同上 */ }
        return def;
    }

    function prdPersistWidths() {
        try { localStorage.setItem(PRD_DRAWER_WIDTH_KEY, JSON.stringify(prdWidths)); } catch (err) { /* 存储受限时静默 */ }
    }

    function prdDrawerWidth() {
        const inline = parseFloat(prdDrawer.style.width);
        if (Number.isFinite(inline) && inline > 0) return inline;
        return prdWidths[prdMode] || PRD_DRAWER_DEFAULT_DEMO;
    }

    // 宽度上限：360~960px 且 ≤ 94vw；开发版再受「页面至少保留 PRD_DOCK_MIN_PAGE_W」约束
    function prdMaxWidth() {
        const cap = Math.min(PRD_DRAWER_MAX_W, window.innerWidth * 0.94);
        if (prdMode !== 'dev') return cap;
        return Math.max(PRD_DRAWER_MIN_W, Math.min(cap, window.innerWidth - PRD_DOCK_MIN_PAGE_W));
    }

    function prdClampWidth(w) {
        return Math.max(PRD_DRAWER_MIN_W, Math.min(Math.round(w), prdMaxWidth()));
    }

    // 开发版实际让位宽度：窗口放不下（抽屉宽 + 页面 560px）时返回 0，抽屉退回悬浮覆盖，不把页面挤成窄条
    function prdDockOffset() {
        if (prdMode !== 'dev' || !prdDrawer.classList.contains('open')) return 0;
        const w = Math.round(prdDrawer.getBoundingClientRect().width) || Math.round(prdDrawerWidth());
        return window.innerWidth - w >= PRD_DOCK_MIN_PAGE_W ? w : 0;
    }

    // 当前窗口能否真正并排（与抽屉开合无关，供切形态时判定提示）
    function prdCanDock() {
        return window.innerWidth - Math.round(prdDrawerWidth()) >= PRD_DOCK_MIN_PAGE_W;
    }

    // 页面让位只改 body 的一条内联 margin-right + html 上的宽度变量；收起时还原为原型原值
    function prdSyncDock() {
        const dock = prdDockOffset();
        if (prdBodyMR0 === null) prdBodyMR0 = document.body.style.marginRight || '';
        prdRoot.style.setProperty('--prd-dock-w', dock + 'px');
        document.body.style.marginRight = dock ? dock + 'px' : prdBodyMR0;
        prdRoot.classList.toggle('prd-dock', dock > 0);
        prdRoot.classList.toggle('prd-mode-dev', prdMode === 'dev');
        prdRoot.classList.toggle('prd-drawer-open', prdDrawer.classList.contains('open'));
    }

    function prdSetWidth(w, persist) {
        const cw = prdClampWidth(w);
        prdDrawer.style.width = cw + 'px';
        prdWidths[prdMode] = cw;
        if (persist !== false) prdPersistWidths();
        prdSyncDock();   // 开发版：页面宽度实时跟随抽屉
    }

    // 落实形态：胶囊高亮 + 该形态记忆宽度 + 页面让位
    function prdApplyMode() {
        if (prdModeBtn) {
            prdModeBtn.hidden = !PRD_MODE_SWITCH;
            prdModeBtn.querySelectorAll('[data-prd-mode]').forEach(el => {
                el.classList.toggle('on', el.getAttribute('data-prd-mode') === prdMode);
            });
            prdModeBtn.title = PRD_MODE_SWITCH
                ? '切换查看形态：评审版 = 抽屉悬浮在页面上方，不影响页面；开发版 = 抽屉停靠右侧，页面让位并排核对'
                : '当前为' + (prdMode === 'dev' ? '开发版' : '评审版');
        }
        prdDrawer.style.width = prdClampWidth(prdWidths[prdMode]) + 'px';
        prdSyncDock();
    }

    function prdSetMode(mode) {
        if ((mode !== 'demo' && mode !== 'dev') || mode === prdMode) return;
        prdMode = mode;
        prdApplyMode();
        if (PRD_MODE_SWITCH) {
            try { localStorage.setItem(PRD_MODE_KEY, mode); } catch (err) { /* 同 */ }
        }
        if (mode === 'dev' && !prdCanDock()) {
            prdToast('窗口宽度不足，抽屉暂时悬浮覆盖（开发版并排需给页面保留 ' + PRD_DOCK_MIN_PAGE_W + 'px）');
        } else {
            prdToast(mode === 'dev' ? '已切到开发版：抽屉停靠右侧，页面让位并排' : '已切到评审版：抽屉悬浮，页面不受影响');
        }
    }

    if (prdModeBtn) {
        prdModeBtn.addEventListener('click', (e) => {
            const seg = e.target.closest('[data-prd-mode]');
            prdSetMode(seg ? seg.getAttribute('data-prd-mode') : (prdMode === 'dev' ? 'demo' : 'dev'));
        });
    }

    prdApplyMode();

    /* ---------- 抽屉宽度拖动调节（左边缘手柄，两形态各自记忆） ---------- */
    // 区间：360px ~ 960px 且 ≤ 94vw（开发版另受页面最小宽度限制）；
    // 双击手柄复位当前形态默认宽度（评审版 640 / 开发版 720）；宽度存 localStorage，刷新沿用
    function prdShowTip(w) {
        if (!prdWidthTip) return;
        prdWidthTip.textContent = Math.round(w) + 'px';
        prdWidthTip.classList.add('show');
    }

    // 视口变化：宽度越界时只收敛渲染宽度（不覆盖记忆值），开发版重新判定还能否并排
    window.addEventListener('resize', () => {
        const w = prdDrawerWidth();
        const cw = prdClampWidth(w);
        if (cw !== Math.round(w)) prdDrawer.style.width = cw + 'px';
        prdSyncDock();
    });

    if (prdResizeHandle) {
        prdResizeHandle.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            prdDragState = { startX: e.clientX, startWidth: prdDrawer.getBoundingClientRect().width };
            try { prdResizeHandle.setPointerCapture(e.pointerId); } catch (err) { /* 合成事件无真实指针，忽略 */ }
            prdResizeHandle.classList.add('prd-resizing');
            document.body.classList.add('prd-resizing');
            prdShowTip(prdDragState.startWidth);
            e.preventDefault();
        });
        // 抽屉锚定右缘：向左拖（clientX 减小）变宽，实时 clamp 到合法区间
        prdResizeHandle.addEventListener('pointermove', (e) => {
            if (!prdDragState) return;
            prdSetWidth(prdDragState.startWidth + (prdDragState.startX - e.clientX), false);
            prdShowTip(prdDrawerWidth());
        });
        const prdEndDrag = (e) => {
            if (!prdDragState) return;
            prdDragState = null;
            prdResizeHandle.classList.remove('prd-resizing');
            document.body.classList.remove('prd-resizing');
            if (prdWidthTip) prdWidthTip.classList.remove('show');
            prdPersistWidths();   // 松手才写入记忆
            try { prdResizeHandle.releasePointerCapture(e.pointerId); } catch (err) { /* 同上 */ }
        };
        prdResizeHandle.addEventListener('pointerup', prdEndDrag);
        prdResizeHandle.addEventListener('pointercancel', prdEndDrag);
        prdResizeHandle.addEventListener('dblclick', () => {
            prdSetWidth(prdMode === 'dev' ? PRD_DRAWER_DEFAULT_DEV : PRD_DRAWER_DEFAULT_DEMO);
        });
    }

    /* ---------- 手动编辑：编辑态切换 / 保存 / 恢复 / 导入导出 ---------- */

    // 有未保存修改时确认放弃；返回 true 表示可以继续（编辑态已清理）
    function prdConfirmDiscard() {
        const ta = document.getElementById('prdEditor');
        if (!ta || !prdEditingId) { prdEditingId = null; return true; }
        const sec = prdSecOf(prdEditingId);
        const origin = sec ? prdBodyOf(sec) : '';
        if (ta.value !== origin && !window.confirm('当前章节有未保存的修改，确定放弃吗？')) return false;
        prdEditingId = null;
        return true;
    }

    function prdEnterEdit(id) {
        if (prdEditingId === id) return;
        const sec = prdSecOf(id);
        const secEl = document.getElementById('prd-sec-' + id);
        if (!sec || !secEl) return;
        if (prdEditingId) {
            const prevId = prdEditingId;
            if (!prdConfirmDiscard()) return;
            prdRerenderKeeping(prevId); // 还原上一节的编辑态
        }
        prdEditingId = id;
        secEl.classList.add('prd-editing');
        const bodyBox = secEl.querySelector('.prd-sec-body');
        bodyBox.innerHTML = '<textarea class="prd-editor" id="prdEditor" spellcheck="false"></textarea>'
            + '<div class="prd-editor-actions">'
            + '<button type="button" class="prd-btn prd-btn-primary" data-prd-save="' + id + '">保存</button>'
            + '<button type="button" class="prd-btn prd-btn-ghost" data-prd-cancel="' + id + '">取消</button>'
            + '<button type="button" class="prd-btn prd-btn-danger" data-prd-reset="' + id + '">恢复默认</button>'
            + '<span class="prd-editor-tip">' + (prdHasRawOverride(id) && !prdHasOverride(id) ? '本地修改基于旧版默认，当前未生效；保存后重新生效。' : 'Markdown 编辑：**粗体** | 表 | 格 | - 列表 > 提示 【隐藏】标记；修改保存在本浏览器，可经头部导出 .md 备份') + '</span>'
            + '</div>';
        const ta = bodyBox.querySelector('.prd-editor');
        const ov = prdOverrides[id];
        const current = ov ? ov.body : sec.body;
        ta.value = current;
        ta.rows = Math.min(28, Math.max(10, current.split('\n').length + 2));
        ta.focus();
    }

    function prdSaveEdit(id) {
        const ta = document.getElementById('prdEditor');
        const sec = prdSecOf(id);
        if (!ta || !sec) return;
        const val = ta.value.trim();
        if (!val) { prdToast('内容不能为空'); return; }
        if (val === sec.body.trim()) {
            delete prdOverrides[id]; // 与默认一致视为未修改
        } else {
            prdOverrides[id] = { body: val, base: prdBaseOf(sec) };
        }
        prdPersistOverrides();
        prdEditingId = null;
        prdRerenderKeeping(id);
        prdToast(prdHasOverride(id) ? '已保存（本地生效，标注「已修改」）' : '已保存（与默认一致）');
    }

    function prdExitEdit(id) {
        if (prdEditingId !== id) return;
        if (!prdConfirmDiscard()) return;
        prdRerenderKeeping(id);
    }

    function prdResetSec(id) {
        if (!prdHasRawOverride(id)) { prdToast('该章节已是默认内容'); return; }
        if (!window.confirm('恢复为默认内容？本地修改将被丢弃。')) return;
        delete prdOverrides[id];
        prdPersistOverrides();
        prdEditingId = null;
        prdRerenderKeeping(id);
        prdToast('已恢复默认内容');
    }

    // 全量重渲并保持浏览位置（目录选中项 + 滚动到指定章节）
    function prdRerenderKeeping(id) {
        const active = prdToc.querySelector('.prd-toc-item.active');
        const activeId = active ? active.getAttribute('data-sec') : null;
        prdRender();
        if (activeId) {
            const item = prdToc.querySelector('.prd-toc-item[data-sec="' + activeId + '"]');
            if (item) item.classList.add('active');
        }
        if (id) {
            const secEl = document.getElementById('prd-sec-' + id);
            if (secEl) prdContent.scrollTop = Math.max(0, secEl.offsetTop - 12);
        }
    }

    /* ---------- 导出 / 导入：Markdown 文档（与项目 PRD.md 同构） ----------
       导出结构：# 项目名 产品需求文档（PRD） / > 说明行 / # 组名 / ## 编号 标题 + 正文，
       章节与组之间以 --- 分隔；正文取覆盖层合并后的 Markdown，可直接当 PRD.md 快照。
       导入：仅认「## 编号 标题」为章节起点，正文到下一个「## 编号」或任意「# 」标题为止，
       故文档头、组标题、验收场景表等非章节内容不会混入；正文首尾的 --- 分隔线剔除；
       章节标题与分组以代码内 PRD_SECTIONS 为准，文件里的标题不参与覆盖。 */

    function prdExportText() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        let modified = 0;
        PRD_SECTIONS.forEach(s => { if (prdHasOverride(s.id)) modified++; });
        const groupKeys = PRD_GROUPS.map(g => g.key);
        const blocks = [];
        // 未登记在 PRD_GROUPS 的章节归入「其他章节」，避免导出丢内容
        PRD_GROUPS.concat([{ key: null, name: '其他章节' }]).forEach(g => {
            const list = PRD_SECTIONS.filter(s => (g.key ? s.group === g.key : groupKeys.indexOf(s.group) < 0));
            if (!list.length) return;
            blocks.push('# ' + g.name + '\n\n' + list.map(s =>
                '## ' + s.id + ' ' + s.title + '\n\n' + String(prdBodyOf(s)).trim()
            ).join('\n\n---\n\n'));
        });
        return [
            '# ' + PRD_APP_NAME + ' 产品需求文档（PRD）',
            '',
            '> 导出自原型页内 PRD 查看器，含全部本地修改 · '
                + now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate())
                + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes())
                + ' · 共 ' + PRD_SECTIONS.length + ' 章' + (modified ? '（本地修改 ' + modified + ' 章）' : ''),
            '',
            blocks.join('\n\n---\n\n'),
            ''
        ].join('\n');
    }

    // Markdown → 章节列表 [{ id, body }]；无章节行时返回空数组
    function prdParseMd(text) {
        const lines = String(text == null ? '' : text).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
        const list = [];
        let cur = null;
        let fence = false; // ``` 围栏内的 # / ## 属正文，不参与结构识别
        for (let i = 0; i < lines.length; i++) {
            const t = lines[i].trim();
            if (t.indexOf('```') === 0) {
                fence = !fence;
                if (cur) cur.lines.push(lines[i]);
                continue;
            }
            if (fence) { if (cur) cur.lines.push(lines[i]); continue; }
            const m = /^##\s+([A-Za-z]{2,4}-\d{2})(?:\s+(.*))?$/.exec(t);
            if (m) {
                if (cur) list.push(cur);
                cur = { id: m[1].toUpperCase(), lines: [] };
                continue;
            }
            if (!cur) continue;       // 首个章节之前：文档标题与说明行，忽略
            if (/^#\s/.test(t)) {     // 一级标题 = 组/部分标题：本章结束，其后内容归下一章
                list.push(cur);
                cur = null;
                continue;
            }
            cur.lines.push(lines[i]);
        }
        if (cur) list.push(cur);
        return list.map(s => ({
            id: s.id,
            body: s.lines.join('\n')
                .replace(/^\s*(?:---\s*\n)+/, '')   // 章节前的分隔线
                .replace(/(?:\n\s*---)+\s*$/, '')   // 章节末尾的分隔线
                .replace(/\n{3,}/g, '\n\n')
                .trim()
        }));
    }

    // 导出：下载 Markdown 文档（含全部本地修改）
    function prdExport() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        const blob = new Blob([prdExportText()], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = PRD_EXPORT_NAME + '-' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate())
            + '-' + pad(now.getHours()) + pad(now.getMinutes()) + '.md';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 0);
        prdToast('已导出 PRD Markdown（含全部本地修改）');
    }

    // 导入：读取 Markdown 文档，与默认不同的章节写入覆盖层
    function prdImport() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.md,.markdown,.txt,text/markdown,text/plain';
        input.addEventListener('change', () => {
            const file = input.files && input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                const list = prdParseMd(reader.result);
                if (!list.length) {
                    window.alert('导入失败：文件中没有「## 编号 标题」形式的章节行（编号需与页面徽章一致，如 XK-01）。');
                    return;
                }
                if (prdEditingId && !prdConfirmDiscard()) return;
                let covered = 0, same = 0, skipped = 0, unknown = 0;
                list.forEach(item => {
                    if (!item.body) { skipped++; return; } // 空正文不覆盖，避免误清空本地修改
                    const sec = prdSecOf(item.id);
                    if (!sec) { unknown++; return; }
                    if (item.body === String(sec.body).trim()) {
                        if (prdHasRawOverride(item.id)) delete prdOverrides[item.id];
                        same++;
                    } else {
                        prdOverrides[item.id] = { body: item.body, base: prdBaseOf(sec) };
                        covered++;
                    }
                });
                prdPersistOverrides();
                prdRerenderKeeping(null);
                prdToast('导入完成：' + covered + ' 节覆盖默认' + (same ? '，' + same + ' 节与默认一致' : '')
                    + (skipped ? '，' + skipped + ' 节正文为空已忽略' : '')
                    + (unknown ? '，' + unknown + ' 节编号无法识别已忽略' : ''));
            };
            reader.readAsText(file, 'utf-8');
        });
        input.click();
    }

    // 有弹窗 / 其他抽屉开着时，Esc 优先让既有处理器关弹窗
    function prdAnyOverlayOpen() {
        if (document.querySelector('.modal-overlay.show')) return true;
        const drill = document.getElementById('drillDrawer');
        if (drill && drill.classList.contains('open')) return true;
        const rel = document.getElementById('relDiagDrawer');
        if (rel && rel.classList.contains('open')) return true;
        return false;
    }

    // 浮动按钮 toggle：点击展开抽屉，再次点击收起（编辑内容保留在 DOM，不丢）
    prdFab.addEventListener('click', () => {
        if (prdDrawer.classList.contains('open')) {
            prdCloseDrawer();
        } else {
            prdOpen();
        }
    });
    if (prdCloseBtn) prdCloseBtn.addEventListener('click', prdCloseDrawer);

    // 浮动按钮拖动：按住可拖到任意位置（避免遮挡页面底部内容）；位置记忆 localStorage，刷新后保持；
    // 位移 ≥5px 视为拖动，拖动后的 click 在捕获阶段被拦截不触发抽屉开合（普通点击行为不变）
    (function prdFabDrag() {
        const POS_KEY = 'xkStPrdFabPos_v1';
        const MARGIN = 8;
        let dragMoved = false;
        let dragState = null;

        function applyPos(left, top) {
            const w = prdFab.offsetWidth;
            const h = prdFab.offsetHeight;
            const maxL = Math.max(MARGIN, window.innerWidth - w - MARGIN);
            const maxT = Math.max(MARGIN, window.innerHeight - h - MARGIN);
            const l = Math.min(Math.max(MARGIN, left), maxL);
            const t = Math.min(Math.max(MARGIN, top), maxT);
            prdFab.style.left = l + 'px';
            prdFab.style.top = t + 'px';
            prdFab.style.right = 'auto';
            prdFab.style.bottom = 'auto';
            return { left: l, top: t };
        }

        function persistPos() {
            if (!prdFab.style.left) return;
            try {
                localStorage.setItem(POS_KEY, JSON.stringify({
                    left: parseFloat(prdFab.style.left),
                    top: parseFloat(prdFab.style.top)
                }));
            } catch (err) { /* 存储受限时静默 */ }
        }

        // 恢复记忆位置（越界自动钳制回视口内）
        try {
            const saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
            if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) applyPos(saved.left, saved.top);
        } catch (err) { /* 存储受限时静默 */ }

        prdFab.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            const rect = prdFab.getBoundingClientRect();
            dragState = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ol: rect.left, ot: rect.top };
            dragMoved = false;
            // 合成事件/指针已释放等边界场景容错，失败不影响拖动主流程
            try { prdFab.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
        });

        prdFab.addEventListener('pointermove', (e) => {
            if (!dragState || e.pointerId !== dragState.id) return;
            const dx = e.clientX - dragState.sx;
            const dy = e.clientY - dragState.sy;
            if (!dragMoved && Math.abs(dx) + Math.abs(dy) < 5) return;
            dragMoved = true;
            prdFab.classList.add('dragging');
            applyPos(dragState.ol + dx, dragState.ot + dy);
        });

        function endDrag() {
            if (!dragState) return;
            dragState = null;
            prdFab.classList.remove('dragging');
            if (dragMoved) persistPos();
        }
        prdFab.addEventListener('pointerup', endDrag);
        prdFab.addEventListener('pointercancel', endDrag);

        // 拖动后浏览器会跟随派发一次 click：捕获阶段消费，避免误触抽屉开合
        document.addEventListener('click', (e) => {
            if (!dragMoved) return;
            dragMoved = false;
            if (prdFab.contains(e.target)) { e.stopPropagation(); e.preventDefault(); }
        }, true);

        // 窗口尺寸变化：位置越界时钳制回视口内并更新记忆
        window.addEventListener('resize', () => {
            if (!prdFab.style.left) return;
            const p = applyPos(parseFloat(prdFab.style.left), parseFloat(prdFab.style.top));
            try { localStorage.setItem(POS_KEY, JSON.stringify({ left: p.left, top: p.top })); } catch (err) { /* 静默 */ }
        });
    })();

    // 目录点击定位（抽屉保持展开，不遮挡原型操作）
    prdToc.addEventListener('click', (e) => {
        const item = e.target.closest('.prd-toc-item');
        if (item) prdLocate(item.getAttribute('data-sec'));
    });

    // 模块编号徽章点击（事件委托）：展开抽屉并定位；阻止冒泡避免触发卡片下钻等既有绑定
    document.addEventListener('click', (e) => {
        const badge = e.target.closest('.prd-badge');
        if (!badge) return;
        e.stopPropagation();
        e.preventDefault();
        prdOpen(badge.getAttribute('data-prd'));
    });

    // 章节编辑按钮（事件委托：编辑 / 保存 / 取消 / 恢复默认）
    prdContent.addEventListener('click', (e) => {
        const editBtn = e.target.closest('[data-prd-edit]');
        if (editBtn) { prdEnterEdit(editBtn.getAttribute('data-prd-edit')); return; }
        const saveBtn = e.target.closest('[data-prd-save]');
        if (saveBtn) { prdSaveEdit(saveBtn.getAttribute('data-prd-save')); return; }
        const cancelBtn = e.target.closest('[data-prd-cancel]');
        if (cancelBtn) { prdExitEdit(cancelBtn.getAttribute('data-prd-cancel')); return; }
        const resetBtn = e.target.closest('[data-prd-reset]');
        if (resetBtn) { prdResetSec(resetBtn.getAttribute('data-prd-reset')); }
    });

    const prdExportBtn = document.getElementById('prdExport');
    const prdImportBtn = document.getElementById('prdImport');
    if (prdExportBtn) prdExportBtn.addEventListener('click', prdExport);
    if (prdImportBtn) prdImportBtn.addEventListener('click', prdImport);

    // Esc 分层：编辑态 > 搜索浮层 > 关键词与高亮 > 其他浮层 > 收起抽屉
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (!prdDrawer.classList.contains('open')) return;
        if (prdEditingId) {
            const id = prdEditingId;
            if (prdConfirmDiscard()) prdRerenderKeeping(id);
            return;
        }
        if (prdSearchResults && prdSearchResults.classList.contains('show')) {
            prdSearchResults.classList.remove('show');
            return;
        }
        if (prdTerms.length) {
            if (prdSearchInput) prdSearchInput.value = '';
            prdSearch('');
            return;
        }
        if (prdAnyOverlayOpen()) return;
        prdCloseDrawer();
    });

    prdRender();
})();

