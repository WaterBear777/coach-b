/* 新实例模板：结构与 A 相同，无历史数据 */
var __G = (typeof window !== 'undefined' ? window : globalThis);
__G.SEED = {
 "config": {
  "version": 3,
  "profile": {
   "name": "",
   "sex": "m",
   "age": 32,
   "startWeight": 73.5,
   "targetWeight": "78-80",
   "kcal": "2800-3000",
   "protein": "150-160",
   "experience": "中阶（三大项约400kg）",
   "goal": "增重"
  },
  "rules": {
   "mode": "double",
   "deload": "manual",
   "deloadEveryWeeks": 4,
   "deloadFactor": 0.75,
   "stallSessions": 3,
   "backoff": 1,
   "upperInc": 2.5,
   "lowerInc": 5
  },
  "schedule": {
   "0": null,
   "1": "Day1",
   "2": "Day2",
   "3": "Day3",
   "4": "Day4",
   "5": "Day5",
   "6": null
  },
  "posingDays": [
   0,
   3
  ],
  "days": [
   {
    "id": "Day1",
    "dow": 1,
    "label": "Day 1",
    "name": "胸（主）+ 肩侧束"
   },
   {
    "id": "Day2",
    "dow": 2,
    "label": "Day 2",
    "name": "背（划船·厚度）"
   },
   {
    "id": "Day3",
    "dow": 3,
    "label": "Day 3",
    "name": "腿（单腿为主）"
   },
   {
    "id": "Day4",
    "dow": 4,
    "label": "Day 4",
    "name": "胸（次）+ 肩"
   },
   {
    "id": "Day5",
    "dow": 5,
    "label": "Day 5",
    "name": "背（下拉·宽度）+ 泵感"
   }
  ],
  "exercises": [
   {
    "id": "d1_smith",
    "name": "上斜史密斯卧推 15-20° ★",
    "day": "Day1",
    "w": 65,
    "unit": "kg",
    "lo": 6,
    "hi": 10,
    "inc": 5,
    "sets": 4,
    "type": "main",
    "star": true,
    "note": "基线65kg；安全销设胸上沿；组间2.5分钟；主项永不力竭",
    "group": "胸",
    "groups": [
     "胸"
    ],
    "rest": "2.5分钟",
    "mode": "load",
    "def": {
     "lo": 6,
     "hi": 10,
     "inc": 5,
     "sets": 4,
     "base": 65,
     "unit": "kg",
     "mode": "load",
     "group": "胸"
    }
   },
   {
    "id": "d1_seated_press",
    "name": "坐姿平推（座椅调低1-2档，落点中上胸）",
    "day": "Day1",
    "w": 52.5,
    "unit": "kg",
    "lo": 8,
    "hi": 12,
    "inc": 5,
    "sets": 3,
    "type": "acc",
    "star": false,
    "note": "替换坏掉的对握上斜器械；不过度挺腰",
    "group": "胸",
    "groups": [
     "胸"
    ],
    "rest": "2分钟",
    "mode": "load",
    "def": {
     "lo": 8,
     "hi": 12,
     "inc": 2.5,
     "sets": 3,
     "base": 52.5,
     "unit": "kg",
     "mode": "load",
     "group": "胸"
    }
   },
   {
    "id": "d1_dip",
    "name": "双杠臂屈伸",
    "day": "Day1",
    "w": null,
    "unit": "自重",
    "lo": 8,
    "hi": 12,
    "inc": 5,
    "sets": 2,
    "type": "acc",
    "star": false,
    "note": "身体前倾含胸，自重全组15次后再负重",
    "group": "胸",
    "groups": [
     "胸"
    ],
    "rest": "1.5分钟",
    "mode": "bodyweight",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 5,
     "sets": 2,
     "base": null,
     "unit": "自重",
     "mode": "bodyweight",
     "group": "胸"
    }
   },
   {
    "id": "d1_lateral",
    "name": "器械/绳索侧平举（单臂）★",
    "day": "Day1",
    "w": 10,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 5,
    "type": "main",
    "star": true,
    "note": "小肌群不抢加重，8-15宽区间慢慢爬",
    "group": "肩侧",
    "groups": [
     "肩侧"
    ],
    "rest": "1.5分钟",
    "mode": "load",
    "link": "lateral",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 5,
     "base": 10,
     "unit": "kg",
     "mode": "load",
     "group": "肩侧"
    }
   },
   {
    "id": "d1_abs",
    "name": "卷腹机/绳索卷腹",
    "day": "Day1",
    "w": 80,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 3,
    "type": "iso",
    "star": false,
    "note": "只练腹直肌，不负重侧屈（护腰）",
    "group": "腹",
    "groups": [
     "腹"
    ],
    "rest": "1分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 3,
     "base": 80,
     "unit": "kg",
     "mode": "load",
     "group": "腹"
    }
   },
   {
    "id": "d2_neutral_row",
    "name": "窄对握器械划船（胸托挂片）★",
    "day": "Day2",
    "w": 60,
    "unit": "kg(单边)",
    "lo": 6,
    "hi": 10,
    "inc": 2.5,
    "sets": 4,
    "type": "main",
    "star": true,
    "note": "肘贴身，沿肩伸展线拉",
    "group": "背",
    "groups": [
     "背"
    ],
    "rest": "2.5分钟",
    "mode": "load",
    "def": {
     "lo": 6,
     "hi": 12,
     "inc": 2.5,
     "sets": 4,
     "base": 60,
     "unit": "kg(单边)",
     "mode": "load",
     "group": "背"
    }
   },
   {
    "id": "d2_cable_seated_row",
    "name": "坐姿绳索划船（宽握正握）",
    "day": "Day2",
    "w": 59.5,
    "unit": "kg",
    "lo": 8,
    "hi": 12,
    "inc": 2.5,
    "sets": 3,
    "type": "acc",
    "star": false,
    "note": "肘外展约45°拉向上胸；底部送肩拉伸、顶端停1秒、躯干不后仰",
    "group": "背",
    "groups": [
     "背"
    ],
    "rest": "2分钟",
    "mode": "load",
    "def": {
     "lo": 8,
     "hi": 12,
     "inc": 2.5,
     "sets": 3,
     "base": 59.5,
     "unit": "kg",
     "mode": "load",
     "group": "背"
    }
   },
   {
    "id": "d2_cable_row",
    "name": "绳索单手划船",
    "day": "Day2",
    "w": 44.5,
    "unit": "kg",
    "lo": 8,
    "hi": 12,
    "inc": 2.5,
    "sets": 3,
    "type": "acc",
    "star": false,
    "note": "",
    "group": "背",
    "groups": [
     "背"
    ],
    "rest": "1.5分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2,
     "sets": 3,
     "base": 44.5,
     "unit": "kg",
     "mode": "load",
     "group": "背"
    }
   },
   {
    "id": "d2_facepull",
    "name": "面拉",
    "day": "Day2",
    "w": 30.5,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 2,
    "type": "iso",
    "star": false,
    "note": "面拉2组+反向飞鸟3组",
    "group": "肩后",
    "groups": [
     "肩后"
    ],
    "rest": "1分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 2,
     "base": 30.5,
     "unit": "kg",
     "mode": "load",
     "group": "肩后"
    }
   },
   {
    "id": "d2_calf",
    "name": "站姿提踵",
    "day": "Day2",
    "w": 60,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 5,
    "sets": 3,
    "type": "iso",
    "star": false,
    "note": "顶峰停1秒，台下拉伸",
    "group": "小腿",
    "groups": [
     "小腿"
    ],
    "rest": "1分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 5,
     "sets": 3,
     "base": 60,
     "unit": "kg",
     "mode": "load",
     "group": "小腿"
    }
   },
   {
    "id": "d3_hack",
    "name": "哈克深蹲 ★",
    "day": "Day3",
    "w": 100,
    "unit": "kg",
    "lo": 6,
    "hi": 10,
    "inc": 5,
    "sets": 4,
    "type": "main",
    "star": true,
    "note": "先2组徒手慢蹲激活膝",
    "group": "腿",
    "groups": [
     "腿"
    ],
    "rest": "2.5分钟",
    "mode": "load",
    "def": {
     "lo": 6,
     "hi": 12,
     "inc": 5,
     "sets": 4,
     "base": 100,
     "unit": "kg",
     "mode": "load",
     "group": "腿"
    }
   },
   {
    "id": "d3_rdl",
    "name": "罗马尼亚硬拉（RDL）",
    "day": "Day3",
    "mode": "load",
    "unit": "kg",
    "w": 60,
    "lo": 8,
    "hi": 12,
    "inc": 5,
    "sets": 3,
    "group": "腿",
    "groups": [
     "腿"
    ],
    "type": "iso",
    "star": false,
    "rest": "2分钟",
    "note": "髋铰链；膝微屈，杠贴腿下放；先轻重量校准",
    "def": {
     "lo": 8,
     "hi": 12,
     "inc": 5,
     "sets": 3,
     "base": 60,
     "unit": "kg",
     "mode": "load",
     "group": "腿"
    }
   },
   {
    "id": "d3_legcurl",
    "name": "坐姿器械内收",
    "day": "Day3",
    "w": 27,
    "unit": "kg",
    "lo": 8,
    "hi": 12,
    "inc": 4.5,
    "sets": 3,
    "type": "acc",
    "star": false,
    "note": "",
    "group": "腿",
    "groups": [
     "腿"
    ],
    "rest": "1.5分钟",
    "mode": "load",
    "def": {
     "lo": 8,
     "hi": 12,
     "inc": 4.5,
     "sets": 3,
     "base": 27
    }
   },
   {
    "id": "d3_bulgarian",
    "name": "保加利亚分腿蹲",
    "day": "Day3",
    "w": 42.5,
    "unit": "kg",
    "lo": 8,
    "hi": 12,
    "inc": 5,
    "sets": 2,
    "type": "acc",
    "star": false,
    "note": "膝痛换箭步蹲",
    "group": "腿",
    "groups": [
     "腿"
    ],
    "rest": "2分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 12,
     "inc": 2.5,
     "sets": 2,
     "base": 42.5,
     "unit": "kg",
     "mode": "load",
     "group": "腿"
    }
   },
   {
    "id": "d3_calf_abs",
    "name": "站姿提踵（周三）",
    "day": "Day3",
    "w": 60,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 5,
    "sets": 4,
    "type": "iso",
    "star": false,
    "note": "提踵4组+举腿3组",
    "group": "小腿",
    "groups": [
     "小腿"
    ],
    "rest": "1分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 5,
     "sets": 4,
     "base": 60,
     "unit": "kg",
     "mode": "load",
     "group": "小腿"
    }
   },
   {
    "id": "d3_calf_seated",
    "name": "坐姿提踵（哑铃）",
    "day": "Day3",
    "mode": "load",
    "unit": "kg",
    "w": 25,
    "lo": 10,
    "hi": 15,
    "inc": 5,
    "sets": 2,
    "group": "小腿",
    "groups": [
     "小腿"
    ],
    "type": "iso",
    "star": false,
    "rest": "1分钟",
    "note": "练比目鱼肌；哑铃压膝，顶峰停1秒",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 5,
     "sets": 2,
     "base": 25,
     "unit": "kg",
     "mode": "load",
     "group": "小腿"
    }
   },
   {
    "id": "d3_hang",
    "day": "Day3",
    "unit": "自重（+负重kg）",
    "type": "iso",
    "star": false,
    "rest": "1分钟",
    "note": "",
    "name": "悬垂举腿",
    "mode": "bodyweight",
    "w": 0,
    "lo": 10,
    "hi": 15,
    "inc": 5,
    "sets": 3,
    "group": "腹",
    "groups": [
     "腹"
    ],
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 5,
     "sets": 3,
     "base": 0,
     "unit": "自重（+负重kg）",
     "mode": "bodyweight",
     "group": "腹"
    }
   },
   {
    "id": "d4_smith",
    "name": "上斜史密斯卧推（次场）",
    "day": "Day4",
    "w": 55,
    "unit": "kg",
    "lo": 10,
    "hi": 12,
    "inc": 2.5,
    "sets": 3,
    "type": "acc",
    "star": false,
    "note": "次场走容量不走极限，与周一主项同轨迹不同区间",
    "group": "胸",
    "groups": [
     "胸"
    ],
    "rest": "2分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 12,
     "inc": 2.5,
     "sets": 3,
     "base": 55,
     "unit": "kg",
     "mode": "load",
     "group": "胸"
    }
   },
   {
    "id": "d4_fly",
    "name": "上斜绳索夹胸",
    "day": "Day4",
    "w": 18,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 3,
    "type": "iso",
    "star": false,
    "note": "",
    "group": "胸",
    "groups": [
     "胸"
    ],
    "rest": "1.5分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 3,
     "base": 18,
     "unit": "kg",
     "mode": "load",
     "group": "胸"
    }
   },
   {
    "id": "d4_lateral",
    "name": "器械/绳索侧平举（单臂）★",
    "day": "Day4",
    "w": 10,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 5,
    "type": "main",
    "star": true,
    "note": "与周一共享基线，同进退",
    "group": "肩侧",
    "groups": [
     "肩侧"
    ],
    "rest": "1.5分钟",
    "mode": "load",
    "link": "lateral",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 5,
     "base": 10,
     "unit": "kg",
     "mode": "load",
     "group": "肩侧"
    }
   },
   {
    "id": "d4_rearfly",
    "name": "蝴蝶机反向飞鸟",
    "day": "Day4",
    "w": 45,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 3,
    "type": "iso",
    "star": false,
    "note": "",
    "group": "肩后",
    "groups": [
     "肩后"
    ],
    "rest": "1分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 3,
     "base": 45,
     "unit": "kg",
     "mode": "load",
     "group": "肩后"
    },
    "link": "rearfly"
   },
   {
    "id": "d4_pushdown",
    "name": "绳索过头臂屈伸",
    "day": "Day4",
    "w": 30,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 3,
    "type": "iso",
    "star": false,
    "note": "专攻三头长头；肘朝前不外张",
    "group": "臂",
    "groups": [
     "臂"
    ],
    "rest": "1分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 3,
     "base": 30,
     "unit": "kg",
     "mode": "load",
     "group": "臂"
    },
    "base": 30
   },
   {
    "id": "d5_pullup",
    "name": "对握引体向上（负重带）★",
    "day": "Day5",
    "w": null,
    "unit": "自重（+负重kg）",
    "lo": 8,
    "hi": 12,
    "inc": 5,
    "sets": 4,
    "type": "main",
    "star": true,
    "note": "底部充分悬垂拉伸；自重全组12次后再负重",
    "group": "背",
    "groups": [
     "背"
    ],
    "rest": "2.5分钟",
    "mode": "bodyweight",
    "def": {
     "lo": 8,
     "hi": 12,
     "inc": 5,
     "sets": 4,
     "base": null,
     "unit": "自重（+负重kg）",
     "mode": "bodyweight",
     "group": "背"
    }
   },
   {
    "id": "d5_pulldown",
    "name": "“大剪刀”（重量记录单边）",
    "day": "Day5",
    "w": 52,
    "unit": "kg",
    "lo": 10,
    "hi": 12,
    "inc": 2.5,
    "sets": 3,
    "type": "acc",
    "star": false,
    "note": "拉向下胸，沉肩先动",
    "group": "背",
    "groups": [
     "背"
    ],
    "rest": "2分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 12,
     "inc": 2.5,
     "sets": 3,
     "base": 52
    }
   },
   {
    "id": "d5_straightarm",
    "name": "直臂下压",
    "day": "Day5",
    "w": 36,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2,
    "sets": 2,
    "type": "iso",
    "star": false,
    "note": "屈髋前倾，肘锁死不弯，顶端拉伸1秒",
    "group": "背",
    "groups": [
     "背"
    ],
    "rest": "1.5分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2,
     "sets": 2,
     "base": 36,
     "unit": "kg",
     "mode": "load",
     "group": "背"
    }
   },
   {
    "id": "d5_lateral_pump",
    "name": "器械侧平举",
    "day": "Day5",
    "w": 45,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 4,
    "type": "iso",
    "star": false,
    "note": "小肌群不抢加重，15-25宽区间",
    "group": "肩侧",
    "groups": [
     "肩侧"
    ],
    "rest": "1分钟",
    "mode": "load",
    "link": "lateralPump",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 4,
     "base": 45
    }
   },
   {
    "id": "d5_curl",
    "name": "绳索弯举",
    "day": "Day5",
    "w": 22.5,
    "unit": "kg",
    "lo": 10,
    "hi": 15,
    "inc": 1,
    "sets": 3,
    "type": "iso",
    "star": false,
    "note": "肘钉体侧",
    "group": "臂",
    "groups": [
     "臂"
    ],
    "rest": "1分钟",
    "mode": "load",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 1,
     "sets": 3,
     "base": 22.5,
     "unit": "kg",
     "mode": "load",
     "group": "臂"
    }
   },
   {
    "id": "d2_rearfly",
    "day": "Day2",
    "unit": "kg",
    "type": "iso",
    "star": false,
    "rest": "1分钟",
    "note": "",
    "name": "蝴蝶机反向飞鸟（周二）",
    "mode": "load",
    "w": 45,
    "lo": 10,
    "hi": 15,
    "inc": 2.5,
    "sets": 3,
    "group": "肩后",
    "groups": [
     "肩后"
    ],
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 2.5,
     "sets": 3,
     "base": 45,
     "unit": "kg",
     "mode": "load",
     "group": "肩后"
    },
    "link": "rearfly"
   },
   {
    "id": "d5_hammer",
    "name": "锤式弯举",
    "day": "Day5",
    "mode": "load",
    "unit": "kg",
    "w": 12,
    "lo": 10,
    "hi": 15,
    "inc": 1,
    "sets": 3,
    "group": "臂",
    "groups": [
     "臂"
    ],
    "type": "iso",
    "star": false,
    "rest": "1分钟",
    "note": "练肱肌/肱桡肌，增加臂厚度",
    "def": {
     "lo": 10,
     "hi": 15,
     "inc": 1,
     "sets": 3,
     "base": 12,
     "unit": "kg",
     "mode": "load",
     "group": "臂"
    }
   }
  ],
  "targets": {
   "volume": {
    "胸": 15,
    "背": 19,
    "肩侧": 14,
    "肩后": 8,
    "腿": 12,
    "臂": 9,
    "腹": 6,
    "小腿": 9
   },
   "steps": 7000,
   "sleep": 7,
   "protein": 150
  },
  "questions": {
   "morning": [
    {
     "id": "weight",
     "title": "今早空腹体重",
     "kind": "number",
     "unit": "kg",
     "on": true,
     "options": []
    },
    {
     "id": "sleep",
     "title": "昨晚睡眠",
     "kind": "options",
     "on": true,
     "options": [
      "不足 6 小时",
      "6 - 7 小时",
      "7 - 8 小时",
      "超过 8 小时"
     ]
    },
    {
     "id": "protein",
     "title": "早餐蛋白质",
     "kind": "options",
     "on": true,
     "options": [
      "够了（约30g+）",
      "一般（约15g）",
      "没吃够（基本碳水）",
      "没吃早饭"
     ]
    },
    {
     "id": "waist",
     "title": "腰围（每周一量）",
     "kind": "number",
     "unit": "cm",
     "on": true,
     "monday_only": true,
     "options": []
    }
   ],
   "evening": [
    {
     "id": "protein_e",
     "title": "晚餐蛋白质",
     "kind": "options",
     "on": true,
     "options": [
      "够了（约40g）",
      "一般（约20g）",
      "没吃够（主要碳水）",
      "外面吃没注意"
     ]
    },
    {
     "id": "creatine",
     "title": "今天肌酸",
     "kind": "options",
     "on": true,
     "options": [
      "吃了 5g",
      "只吃了 3g",
      "忘了"
     ]
    },
    {
     "id": "steps",
     "title": "今天步数",
     "kind": "options",
     "on": true,
     "options": [
      "不足 5000 步",
      "5000 - 7000 步",
      "7000 - 9000 步",
      "超过 9000 步"
     ]
    }
   ],
   "posing": [
    {
     "id": "posing",
     "title": "造型练习",
     "kind": "options",
     "on": true,
     "options": [
      "练了 10-15 分钟",
      "练了 15-30 分钟",
      "练了 30 分钟以上",
      "没练"
     ]
    }
   ]
  }
 },
 "states": {
  "d1_smith": {
   "base": 65,
   "log": []
  },
  "d1_seated_press": {
   "base": 52.5,
   "log": []
  },
  "d1_dip": {
   "base": 0,
   "log": []
  },
  "d1_lateral": {
   "base": 10,
   "log": []
  },
  "d1_abs": {
   "base": 80,
   "log": []
  },
  "d2_neutral_row": {
   "base": 60,
   "log": []
  },
  "d2_cable_seated_row": {
   "base": 59.5,
   "log": []
  },
  "d2_cable_row": {
   "base": 44.5,
   "log": []
  },
  "d2_facepull": {
   "base": 30.5,
   "log": []
  },
  "d2_calf": {
   "base": 60,
   "log": []
  },
  "d3_hack": {
   "base": 100,
   "log": []
  },
  "d3_rdl": {
   "base": 60,
   "log": []
  },
  "d3_legcurl": {
   "base": 27,
   "log": []
  },
  "d3_bulgarian": {
   "base": 42.5,
   "log": []
  },
  "d3_calf_abs": {
   "base": 60,
   "log": []
  },
  "d3_calf_seated": {
   "base": 25,
   "log": []
  },
  "d3_hang": {
   "base": 0,
   "log": []
  },
  "d4_smith": {
   "base": 55,
   "log": []
  },
  "d4_fly": {
   "base": 18,
   "log": []
  },
  "d4_lateral": {
   "base": 10,
   "log": []
  },
  "d4_rearfly": {
   "base": 45,
   "log": []
  },
  "d4_pushdown": {
   "base": 30,
   "log": []
  },
  "d5_pullup": {
   "base": 0,
   "log": []
  },
  "d5_pulldown": {
   "base": 52,
   "log": []
  },
  "d5_straightarm": {
   "base": 36,
   "log": []
  },
  "d5_lateral_pump": {
   "base": 45,
   "log": []
  },
  "d5_curl": {
   "base": 22.5,
   "log": []
  },
  "d2_rearfly": {
   "base": 45,
   "log": []
  },
  "d5_hammer": {
   "base": 12,
   "log": []
  }
 },
 "records": [],
 "meta": {
  "generated": "2026-12-07",
  "source": "模板（无历史数据）"
 }
};
if (typeof module !== 'undefined' && module.exports) module.exports = __G.SEED;
