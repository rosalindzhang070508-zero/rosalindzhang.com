// Markers are percentages of each specimen crop. The first option is the verified answer.
const LAB_ATLAS_QUESTIONS = [
  {
    "id": "lab-neck-platysma",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-platysma.webp",
    "imageWidth": 731,
    "imageHeight": 744,
    "figureWidth": 620,
    "marker": [
      41.96,
      52.04
    ],
    "options": [
      "颈阔肌",
      "胸锁乳突肌",
      "斜方肌",
      "肩胛舌骨肌"
    ],
    "explanation": "标记落在颈前外侧的薄片状浅肌上。该肌位于颈浅筋膜内，从胸上部延至下颌下缘。",
    "source": "《解剖实物图.pdf》PDF 第 76 页 · 图 1-131 · 颈部浅层外侧面"
  },
  {
    "id": "lab-neck-sternocleidomastoid",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-sternocleidomastoid.webp",
    "imageWidth": 731,
    "imageHeight": 686,
    "figureWidth": 620,
    "marker": [
      39.91,
      60.2
    ],
    "options": [
      "胸锁乳突肌",
      "肩胛提肌",
      "中斜角肌",
      "斜方肌"
    ],
    "explanation": "标记所在的宽厚肌束从耳后乳突区域向前下方斜行，下端连于胸骨柄和锁骨内侧端。它是区分颈前三角与颈后三角的重要标志。",
    "source": "《解剖实物图.pdf》PDF 第 76 页 · 图 1-132 · 颈肌（外侧面）"
  },
  {
    "id": "lab-neck-omohyoid",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-omohyoid.webp",
    "imageWidth": 731,
    "imageHeight": 658,
    "figureWidth": 620,
    "marker": [
      34.37,
      41.81
    ],
    "options": [
      "肩胛舌骨肌",
      "胸骨舌骨肌",
      "胸骨甲状肌",
      "胸锁乳突肌"
    ],
    "explanation": "图中标记的是肩胛舌骨肌上腹，位于胸骨舌骨肌外侧，斜向舌骨。该肌通过中间腱与横过颈外侧区的下腹相连。",
    "source": "《解剖实物图.pdf》PDF 第 77 页 · 图 1-134 · 舌骨肌群（2）"
  },
  {
    "id": "lab-neck-subclavian-artery",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-subclavian-artery.webp",
    "imageWidth": 731,
    "imageHeight": 712,
    "figureWidth": 620,
    "marker": [
      67.45,
      75.13
    ],
    "options": [
      "锁骨下动脉",
      "锁骨下静脉",
      "椎动脉",
      "腋动脉"
    ],
    "explanation": "标记处的红色动脉走在第一肋上方，经过前斜角肌和中斜角肌之间。到第一肋外缘后延续为腋动脉。",
    "source": "《解剖实物图.pdf》PDF 第 78 页 · 图 1-136 · 颈深肌"
  },
  {
    "id": "lab-neck-phrenic-nerve",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-phrenic-nerve.webp",
    "imageWidth": 731,
    "imageHeight": 755,
    "figureWidth": 620,
    "marker": [
      63.43,
      68.23
    ],
    "options": [
      "膈神经",
      "迷走神经",
      "副神经",
      "颈交感干"
    ],
    "explanation": "标记处的细神经向下斜行于前斜角肌前面。臂丛则经前、中斜角肌之间向外走行，可据此区分。",
    "source": "《解剖实物图.pdf》PDF 第 78 页 · 图 1-137 · 斜角肌"
  },
  {
    "id": "lab-neck-internal-jugular-vein",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-internal-jugular-vein.webp",
    "imageWidth": 695,
    "imageHeight": 761,
    "figureWidth": 620,
    "marker": [
      72.85,
      29.8
    ],
    "options": [
      "颈内静脉",
      "颈外静脉",
      "颈前静脉",
      "锁骨下静脉"
    ],
    "explanation": "标记处为颈动脉鞘中粗大的纵行静脉，向下与同侧锁骨下静脉汇合成头臂静脉。",
    "source": "《解剖实物图.pdf》PDF 第 181 页 · 图 6-69 · 头颈部的静脉（1）"
  },
  {
    "id": "lab-neck-great-auricular-nerve",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-great-auricular-nerve.webp",
    "imageWidth": 731,
    "imageHeight": 662,
    "figureWidth": 620,
    "marker": [
      45.46,
      36.58
    ],
    "options": [
      "耳大神经",
      "枕小神经",
      "颈横神经",
      "锁骨上神经"
    ],
    "explanation": "标记处的神经自胸锁乳突肌后缘附近出浅，越过该肌表面朝耳廓和腮腺区上行。颈横神经则横向走到颈前区。",
    "source": "《解剖实物图.pdf》PDF 第 235 页 · 图 8-48 · 颈丛及其分支"
  },
  {
    "id": "lab-neck-right-recurrent-laryngeal-nerve",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-right-recurrent-laryngeal-nerve.webp",
    "imageWidth": 441,
    "imageHeight": 761,
    "figureWidth": 441,
    "marker": [
      30.47,
      80.5
    ],
    "options": [
      "右喉返神经",
      "右喉上神经内支",
      "右膈神经",
      "右颈交感干"
    ],
    "explanation": "前面观中，画面左侧对应标本右侧。标记处的细神经在甲状腺右侧叶深面沿气管旁向上。右喉返神经绕右锁骨下动脉后折返至颈部。",
    "source": "《解剖实物图.pdf》PDF 第 260 页 · 图 9-4 · 甲状腺（前面）"
  },
  {
    "id": "lab-neck-superior-parathyroid-gland",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-neck-superior-parathyroid-gland.webp",
    "imageWidth": 457,
    "imageHeight": 761,
    "figureWidth": 457,
    "marker": [
      85.16,
      52.38
    ],
    "options": [
      "上甲状旁腺",
      "甲状腺侧叶",
      "甲状腺峡",
      "下甲状旁腺"
    ],
    "explanation": "图中标记位于甲状腺侧叶后方较高处的椭圆小体。可对照侧叶下极附近的下甲状旁腺区分上下。",
    "source": "《解剖实物图.pdf》PDF 第 260 页 · 图 9-5 · 甲状腺和甲状旁腺（后面）"
  },
  {
    "id": "lab-course-ppt-02-external-jugular-vein",
    "region": "neck",
    "image": "./specimens/lab-atlas/lab-course-ppt-02-external-jugular-vein.webp",
    "imageWidth": 299,
    "imageHeight": 270,
    "figureWidth": 299,
    "marker": [
      17.26,
      66.28
    ],
    "options": [
      "颈外静脉",
      "颈内静脉",
      "颈前静脉",
      "锁骨下静脉"
    ],
    "explanation": "沿胸锁乳突肌表面斜向下行的浅静脉。它在锁骨上方穿入深筋膜，通常注入锁骨下静脉。",
    "source": "《局解大体测试.pptx》第 2 张幻灯片 · 颈前区实物标本"
  },
  {
    "id": "exam-thorax-pectoral-major",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-pectoral-major.webp",
    "imageWidth": 750,
    "imageHeight": 680,
    "figureWidth": 620,
    "marker": [
      71.03,
      29.66
    ],
    "options": [
      "胸大肌",
      "胸小肌",
      "前锯肌",
      "肋间外肌"
    ],
    "explanation": "该肌位于胸前壁浅层，肌束向外侧汇聚至肱骨。胸小肌在它的深面。",
    "source": "《解剖实物图.pdf》PDF 第 81 页 · 图 1-140 胸肌"
  },
  {
    "id": "exam-thorax-caval-opening",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-caval-opening.webp",
    "imageWidth": 750,
    "imageHeight": 633,
    "figureWidth": 620,
    "marker": [
      56.25,
      55.56
    ],
    "options": [
      "腔静脉孔",
      "食管裂孔",
      "主动脉裂孔",
      "腰部"
    ],
    "explanation": "标记靠近膈的右侧，位于中心腱内，下腔静脉由此通过。食管裂孔位于肌性部。",
    "source": "《解剖实物图.pdf》PDF 第 81 页 · 图 1-142 膈肌（上面）"
  },
  {
    "id": "exam-thorax-right-main-bronchus",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-right-main-bronchus.webp",
    "imageWidth": 615,
    "imageHeight": 850,
    "figureWidth": 615,
    "marker": [
      55.78,
      35.45
    ],
    "options": [
      "右主支气管",
      "右肺动脉",
      "右肺上静脉",
      "右肺下静脉"
    ],
    "explanation": "标记处的断面呈浅色，管壁可见软骨。右肺门可用软骨壁辨别支气管与血管。",
    "source": "《解剖实物图.pdf》PDF 第 127 页 · 图 3-24 右肺（内侧面）"
  },
  {
    "id": "exam-thorax-thoracic-duct",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-thoracic-duct.webp",
    "imageWidth": 508,
    "imageHeight": 850,
    "figureWidth": 508,
    "marker": [
      46.64,
      62.17
    ],
    "options": [
      "胸导管",
      "奇静脉",
      "左主支气管",
      "胸主动脉"
    ],
    "explanation": "标记是位于食管后方的细淋巴管，在后纵隔下段通常位于胸主动脉与奇静脉之间。",
    "source": "《解剖实物图.pdf》PDF 第 170 页 · 图 6-46 胸主动脉"
  },
  {
    "id": "exam-thorax-costodiaphragmatic-recess",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-costodiaphragmatic-recess.webp",
    "imageWidth": 750,
    "imageHeight": 832,
    "figureWidth": 620,
    "marker": [
      11.2,
      70.41
    ],
    "options": [
      "肋膈隐窝",
      "胸膜顶",
      "肋纵隔隐窝",
      "肺韧带"
    ],
    "explanation": "标记位于肋胸膜和膈胸膜的转折处，紧邻肺下缘。深吸气时肺下缘可部分进入此隐窝。",
    "source": "《解剖实物图.pdf》PDF 第 129 页 · 图 3-27 胸膜"
  },
  {
    "id": "exam-thorax-aortic-arch",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-aortic-arch.webp",
    "imageWidth": 628,
    "imageHeight": 850,
    "figureWidth": 620,
    "marker": [
      62.59,
      52.39
    ],
    "options": [
      "主动脉弓",
      "升主动脉",
      "肺动脉干",
      "头臂干"
    ],
    "explanation": "标记位于升主动脉向后弯曲的延续。识别弓上发出的头臂干、左颈总动脉及左锁骨下动脉作为定位线索。",
    "source": "《解剖实物图.pdf》PDF 第 163 页 · 图 6-32 心和主动脉（原位）"
  },
  {
    "id": "exam-thorax-right-phrenic",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-right-phrenic.webp",
    "imageWidth": 682,
    "imageHeight": 850,
    "figureWidth": 620,
    "marker": [
      51.45,
      76.45
    ],
    "options": [
      "右膈神经",
      "右迷走神经",
      "右交感干",
      "右喉返神经"
    ],
    "explanation": "标记的细索从右肺根前方通过，沿心包外面下降至膈。迷走神经走在肺根后方。",
    "source": "《解剖实物图.pdf》PDF 第 236 页 · 图 8-49 膈神经"
  },
  {
    "id": "exam-thorax-azygos",
    "region": "thorax",
    "image": "./specimens/lab-atlas/exam-thorax-azygos.webp",
    "imageWidth": 615,
    "imageHeight": 850,
    "figureWidth": 615,
    "marker": [
      41.26,
      23.38
    ],
    "options": [
      "奇静脉",
      "半奇静脉",
      "胸导管",
      "副半奇静脉"
    ],
    "explanation": "可从标记处沿静脉向上追踪，这条主干在胸椎右侧上行，随后经右肺根上方弯入上腔静脉。",
    "source": "《解剖实物图.pdf》PDF 第 183 页 · 图 6-75 奇静脉系"
  },
  {
    "id": "lab-course-ppt-03-internal-thoracic-artery",
    "region": "thorax",
    "image": "./specimens/lab-atlas/lab-course-ppt-03-internal-thoracic-artery.webp",
    "imageWidth": 296,
    "imageHeight": 355,
    "figureWidth": 296,
    "marker": [
      35.66,
      82.21
    ],
    "options": [
      "胸廓内动脉",
      "锁骨下动脉",
      "椎动脉",
      "胸最上动脉"
    ],
    "explanation": "由锁骨下动脉发出，进入胸廓后沿前胸壁内面在胸骨外侧下行。",
    "source": "《局解大体测试.pptx》第 3 张幻灯片 · 胸廓上口实物标本"
  },
  {
    "id": "lab-course-ppt-13-left-coronary-artery",
    "region": "thorax",
    "image": "./specimens/lab-atlas/lab-course-ppt-13-left-coronary-artery.webp",
    "imageWidth": 367,
    "imageHeight": 463,
    "figureWidth": 367,
    "marker": [
      67.38,
      49.7
    ],
    "options": [
      "左冠状动脉",
      "右冠状动脉",
      "心大静脉",
      "心中静脉"
    ],
    "explanation": "左冠状动脉起于升主动脉左主动脉窦，近端经肺动脉干与左心耳之间。",
    "source": "《局解大体测试.pptx》第 13 张幻灯片 · 心脏前面实物标本"
  },
  {
    "id": "exam-abdomen-psoas-major",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-psoas-major.webp",
    "imageWidth": 521,
    "imageHeight": 850,
    "figureWidth": 521,
    "marker": [
      33.7,
      65.91
    ],
    "options": [
      "腰大肌",
      "腰小肌",
      "腰方肌",
      "髂肌"
    ],
    "explanation": "标记位于腰椎旁的长肌腹。腰大肌向下与髂肌会合，经肌腔隙前往股骨小转子。",
    "source": "《解剖实物图.pdf》PDF 第 82 页 · 图 1-143 膈肌、腹后壁肌"
  },
  {
    "id": "exam-abdomen-rectus-abdominis",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-rectus-abdominis.webp",
    "imageWidth": 641,
    "imageHeight": 850,
    "figureWidth": 620,
    "marker": [
      60.83,
      31.76
    ],
    "options": [
      "腹直肌",
      "腹外斜肌",
      "腹横肌",
      "白线"
    ],
    "explanation": "腹直肌纵行于白线两侧，具有横向的腱划。标本显示一侧肋弓下方暴露的肌腹。",
    "source": "《解剖实物图.pdf》PDF 第 82 页 · 图 1-144 腹前外侧壁肌"
  },
  {
    "id": "exam-abdomen-appendix",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-appendix.webp",
    "imageWidth": 383,
    "imageHeight": 850,
    "figureWidth": 383,
    "marker": [
      73.29,
      77.78
    ],
    "options": [
      "阑尾",
      "回肠末段",
      "盲肠",
      "升结肠"
    ],
    "explanation": "标记的是从盲肠伸出的细长盲管。寻找阑尾根部时可沿结肠带追到交汇处。",
    "source": "《解剖实物图.pdf》PDF 第 109 页 · 图 2-21 回盲瓣和阑尾口"
  },
  {
    "id": "exam-abdomen-descending-colon-artery",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-descending-colon-artery.webp",
    "imageWidth": 750,
    "imageHeight": 847,
    "figureWidth": 620,
    "marker": [
      80.31,
      50.14
    ],
    "options": [
      "左结肠动脉",
      "右结肠动脉",
      "中结肠动脉",
      "回结肠动脉"
    ],
    "explanation": "左结肠动脉来自肠系膜下动脉，朝降结肠走行。右结肠动脉和中结肠动脉通常来自肠系膜上动脉。",
    "source": "《解剖实物图.pdf》PDF 第 174 页 · 图 6-54 肠系膜上、下动脉"
  },
  {
    "id": "exam-abdomen-common-bile-duct",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-common-bile-duct.webp",
    "imageWidth": 750,
    "imageHeight": 665,
    "figureWidth": 620,
    "marker": [
      42.02,
      47.78
    ],
    "options": [
      "胆总管",
      "肝总管",
      "胆囊管",
      "胰管"
    ],
    "explanation": "标记在肝总管与胆囊管汇合以下的导管，向下走向十二指肠降部。",
    "source": "《解剖实物图.pdf》PDF 第 114 页 · 图 2-32 肝与肝外胆道 (1)"
  },
  {
    "id": "exam-abdomen-pancreas",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-pancreas.webp",
    "imageWidth": 750,
    "imageHeight": 617,
    "figureWidth": 620,
    "marker": [
      60.87,
      58.1
    ],
    "options": [
      "胰",
      "肝",
      "胆囊",
      "十二指肠"
    ],
    "explanation": "标记落在灰粉色、表面有分叶的实质。图中可见胰头与十二指肠相邻。",
    "source": "《解剖实物图.pdf》PDF 第 114 页 · 图 2-33 肝与肝外胆道 (2)"
  },
  {
    "id": "exam-abdomen-renal-pelvis",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-renal-pelvis.webp",
    "imageWidth": 587,
    "imageHeight": 850,
    "figureWidth": 587,
    "marker": [
      66.18,
      52.54
    ],
    "options": [
      "肾盂",
      "肾大盏",
      "肾小盏",
      "肾乳头"
    ],
    "explanation": "肾盂是汇集各肾大盏的漏斗状腔，出肾门后逐渐缩窄并续为输尿管。",
    "source": "《解剖实物图.pdf》PDF 第 134 页 · 图 4-10 肾的构造"
  },
  {
    "id": "exam-abdomen-left-ureter",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-left-ureter.webp",
    "imageWidth": 687,
    "imageHeight": 850,
    "figureWidth": 620,
    "marker": [
      75.55,
      75.52
    ],
    "options": [
      "左输尿管",
      "右输尿管",
      "左髂总静脉",
      "左睾丸（卵巢）静脉"
    ],
    "explanation": "图右对应标本左侧。标记的管道从左肾门向下延续，下降时位于腰大肌前方。",
    "source": "《解剖实物图.pdf》PDF 第 132 页 · 图 4-5 肾与输尿管（前面）"
  },
  {
    "id": "exam-abdomen-superior-mesenteric-vein",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-superior-mesenteric-vein.webp",
    "imageWidth": 711,
    "imageHeight": 850,
    "figureWidth": 620,
    "marker": [
      43.26,
      41.25
    ],
    "options": [
      "肠系膜上静脉",
      "肝门静脉",
      "脾静脉",
      "肠系膜下静脉"
    ],
    "explanation": "这条静脉沿肠系膜根上行，与自脾侧横行的脾静脉汇合，形成肝门静脉。",
    "source": "《解剖实物图.pdf》PDF 第 187 页 · 图 6-84 肝门静脉及其属支"
  },
  {
    "id": "exam-abdomen-splenic-vein",
    "region": "abdomen",
    "image": "./specimens/lab-atlas/exam-abdomen-splenic-vein.webp",
    "imageWidth": 541,
    "imageHeight": 850,
    "figureWidth": 541,
    "marker": [
      70.63,
      25.76
    ],
    "options": [
      "脾静脉",
      "肠系膜上静脉",
      "胃左静脉",
      "肝门静脉"
    ],
    "explanation": "脾静脉从脾门方向沿胰后向右行，在胰颈后方与肠系膜上静脉汇合。图中可沿横行的蓝色主干判断。",
    "source": "《解剖实物图.pdf》PDF 第 187 页 · 图 6-85 肝门静脉组成（原位）"
  },
  {
    "id": "exam-upper-pectoral-minor",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-pectoral-minor.webp",
    "imageWidth": 545,
    "imageHeight": 512,
    "figureWidth": 545,
    "marker": [
      25.76,
      30.65
    ],
    "options": [
      "胸小肌",
      "胸大肌",
      "前锯肌",
      "三角肌"
    ],
    "explanation": "图中左侧胸大肌已经去除，标记是由第 3～5 肋走向肩胛骨喙突的胸小肌。胸小肌也是划分腋动脉三段的标志。",
    "source": "《解剖实物图.pdf》PDF 第 81 页 · 图 1-140 · 胸肌（前面）"
  },
  {
    "id": "exam-upper-teres-major",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-teres-major.webp",
    "imageWidth": 662,
    "imageHeight": 649,
    "figureWidth": 620,
    "marker": [
      65.09,
      72.52
    ],
    "options": [
      "大圆肌",
      "小圆肌",
      "冈下肌",
      "肱三头肌长头"
    ],
    "explanation": "标记肌靠近肩胛骨下角，向肱骨上端走行。小圆肌在它的上方，肱三头肌长头在两肌之间向下通过。",
    "source": "《解剖实物图.pdf》PDF 第 84 页 · 图 1-147 · 上肢带肌（后面 1）"
  },
  {
    "id": "exam-upper-triceps",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-triceps.webp",
    "imageWidth": 221,
    "imageHeight": 856,
    "figureWidth": 221,
    "marker": [
      36.84,
      18.92
    ],
    "options": [
      "肱三头肌",
      "肱二头肌",
      "肱肌",
      "肱桡肌"
    ],
    "explanation": "标记位于臂后面的肱三头肌肌腹。肱三头肌的共同肌腱止于尺骨鹰嘴，收缩时伸肘。",
    "source": "《解剖实物图.pdf》PDF 第 85 页 · 图 1-150 · 上肢肌（后面）"
  },
  {
    "id": "exam-upper-bicipital-aponeurosis",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-bicipital-aponeurosis.webp",
    "imageWidth": 245,
    "imageHeight": 598,
    "figureWidth": 245,
    "marker": [
      58.11,
      19.06
    ],
    "options": [
      "肱二头肌腱膜",
      "肱二头肌远端肌腱",
      "肱桡肌",
      "旋前圆肌"
    ],
    "explanation": "标记位于肘窝浅面的扁平腱膜。它由肱二头肌腱向内侧展开，覆盖肱动脉和正中神经。",
    "source": "《解剖实物图.pdf》PDF 第 86 页 · 图 1-151 · 前臂肌前群（1）"
  },
  {
    "id": "exam-upper-extensor-digitorum",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-extensor-digitorum.webp",
    "imageWidth": 291,
    "imageHeight": 953,
    "figureWidth": 291,
    "marker": [
      76.14,
      49.05
    ],
    "options": [
      "指伸肌",
      "尺侧腕伸肌",
      "小指伸肌",
      "桡侧腕短伸肌"
    ],
    "explanation": "标记在前臂后群浅层的指伸肌。其远端分成数条肌腱，主要伸第 2～5 指的掌指关节。",
    "source": "《解剖实物图.pdf》PDF 第 87 页 · 图 1-154 · 前臂肌后群（浅层）"
  },
  {
    "id": "exam-upper-radial-artery",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-radial-artery.webp",
    "imageWidth": 277,
    "imageHeight": 623,
    "figureWidth": 277,
    "marker": [
      65.27,
      59.95
    ],
    "options": [
      "桡动脉",
      "尺动脉",
      "骨间前动脉",
      "桡侧返动脉"
    ],
    "explanation": "标记是前臂拇指侧的动脉主干。桡动脉在腕前可于桡侧腕屈肌腱的桡侧触及搏动。",
    "source": "《解剖实物图.pdf》PDF 第 165 页 · 图 6-37 · 上肢的动脉（前面）"
  },
  {
    "id": "exam-upper-axillary-artery",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-axillary-artery.webp",
    "imageWidth": 783,
    "imageHeight": 580,
    "figureWidth": 620,
    "marker": [
      60.55,
      43.87
    ],
    "options": [
      "腋动脉",
      "锁骨下动脉",
      "肱动脉",
      "肩胛下动脉"
    ],
    "explanation": "标记是腋窝内由臂丛分支包绕的红色动脉主干。它在第 1 肋外缘续自锁骨下动脉，越过大圆肌下缘后成为肱动脉。",
    "source": "《解剖实物图.pdf》PDF 第 166 页 · 图 6-38 · 锁骨下动脉和腋动脉（1）"
  },
  {
    "id": "exam-upper-median-cubital-vein",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-median-cubital-vein.webp",
    "imageWidth": 233,
    "imageHeight": 717,
    "figureWidth": 233,
    "marker": [
      49.65,
      47.0
    ],
    "options": [
      "肘正中静脉",
      "头静脉",
      "贵要静脉",
      "前臂正中静脉"
    ],
    "explanation": "标记指的是肘窝浅面斜行的交通支，典型走行连接外侧的头静脉和内侧的贵要静脉。",
    "source": "《解剖实物图.pdf》PDF 第 183 页 · 图 6-74 · 上肢浅静脉"
  },
  {
    "id": "exam-upper-axillary-nerve",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-axillary-nerve.webp",
    "imageWidth": 657,
    "imageHeight": 717,
    "figureWidth": 620,
    "marker": [
      78.64,
      47.7
    ],
    "options": [
      "腋神经",
      "桡神经",
      "肩胛上神经",
      "尺神经"
    ],
    "explanation": "标记位于从肩关节下方走向三角肌深面的神经。腋神经穿过四边孔后绕肱骨外科颈，桡神经向下进入臂后区。",
    "source": "《解剖实物图.pdf》PDF 第 237 页 · 图 8-52 · 肩背区神经（后面）"
  },
  {
    "id": "exam-upper-median-nerve",
    "region": "upper",
    "image": "./specimens/lab-atlas/exam-upper-median-nerve.webp",
    "imageWidth": 268,
    "imageHeight": 667,
    "figureWidth": 268,
    "marker": [
      65.43,
      62.38
    ],
    "options": [
      "正中神经",
      "肌皮神经",
      "尺神经",
      "桡神经"
    ],
    "explanation": "标记指向沿臂前内侧下行的正中神经。它经肘窝进入旋前圆肌两头之间，尺神经在臂远端转向肱骨内上髁后方。",
    "source": "《解剖实物图.pdf》PDF 第 238 页 · 图 8-53 · 上肢神经（前面）"
  },
  {
    "id": "lab-atlas-lower-01",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-01.webp",
    "imageWidth": 345,
    "imageHeight": 1100,
    "figureWidth": 345,
    "marker": [
      40.07,
      36.76
    ],
    "options": [
      "长收肌",
      "大收肌",
      "股薄肌",
      "耻骨肌"
    ],
    "explanation": "标记处为股前内侧浅层的长收肌。它由耻骨向外下方展开，肌腹呈三角形，其内侧有细长的股薄肌。",
    "source": "《解剖实物图.pdf》PDF 第 93 页 · 图1-167 股前内侧肌"
  },
  {
    "id": "lab-atlas-lower-02",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-02.webp",
    "imageWidth": 423,
    "imageHeight": 1100,
    "figureWidth": 423,
    "marker": [
      31.72,
      50.21
    ],
    "options": [
      "胫骨前肌",
      "趾长伸肌",
      "拇长伸肌",
      "腓骨长肌"
    ],
    "explanation": "标记处紧贴胫骨外侧，为小腿前群的胫骨前肌。其肌腱经伸肌支持带深面，肌收缩可使踝背屈、足内翻。",
    "source": "《解剖实物图.pdf》PDF 第 95 页 · 图1-170 小腿前外侧肌"
  },
  {
    "id": "lab-atlas-lower-03",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-03.webp",
    "imageWidth": 225,
    "imageHeight": 1100,
    "figureWidth": 225,
    "marker": [
      35.11,
      28.23
    ],
    "options": [
      "腘肌",
      "跖肌",
      "比目鱼肌",
      "胫骨后肌"
    ],
    "explanation": "标记处在膝后方深层，位于被翻开的腓肠肌和比目鱼肌深面。腘肌自股骨外侧髁附近斜向内下，止于胫骨上端后面。",
    "source": "《解剖实物图.pdf》PDF 第 96 页 · 图1-173 小腿肌后群（3）"
  },
  {
    "id": "lab-atlas-lower-04",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-04.webp",
    "imageWidth": 532,
    "imageHeight": 1100,
    "figureWidth": 532,
    "marker": [
      48.7,
      33.45
    ],
    "options": [
      "股动脉",
      "股深动脉",
      "股静脉",
      "旋股外侧动脉"
    ],
    "explanation": "标记指向腹股沟韧带下方的红色动脉主干。髂外动脉经过腹股沟韧带深面后续为股动脉，股静脉位于它的内侧。",
    "source": "《解剖实物图.pdf》PDF 第 177 页 · 图6-60 股血管"
  },
  {
    "id": "lab-atlas-lower-05",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-05.webp",
    "imageWidth": 677,
    "imageHeight": 1096,
    "figureWidth": 620,
    "marker": [
      58.67,
      11.26
    ],
    "options": [
      "腘动脉",
      "胫前动脉",
      "胫后动脉",
      "膝上内侧动脉"
    ],
    "explanation": "标记指向腘窝内近端的红色主干。股动脉经过收肌腱裂孔后续为腘动脉，主干沿腘窝深部下行并发出膝关节支。",
    "source": "《解剖实物图.pdf》PDF 第 178 页 · 图6-62 腘动脉及其分支"
  },
  {
    "id": "lab-atlas-lower-06",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-06.webp",
    "imageWidth": 423,
    "imageHeight": 1100,
    "figureWidth": 423,
    "marker": [
      42.93,
      63.58
    ],
    "options": [
      "足背动脉",
      "弓状动脉",
      "跗外侧动脉",
      "第一跖背动脉"
    ],
    "explanation": "标记位于足背近端的主干。胫前动脉越过踝关节前方后续为足背动脉，由足背向第一跖骨间隙方向行进。",
    "source": "《解剖实物图.pdf》PDF 第 179 页 · 图6-64 足背的动脉"
  },
  {
    "id": "lab-atlas-lower-07",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-07.webp",
    "imageWidth": 194,
    "imageHeight": 1100,
    "figureWidth": 194,
    "marker": [
      37.84,
      79.43
    ],
    "options": [
      "大隐静脉",
      "小隐静脉",
      "胫后静脉",
      "隐副静脉"
    ],
    "explanation": "标记指向内踝前方上行的浅静脉主干。大隐静脉由足背静脉弓内侧端发起，沿小腿内侧和大腿内侧上行，最终汇入股静脉。",
    "source": "《解剖实物图.pdf》PDF 第 184 页 · 图6-77 大隐静脉"
  },
  {
    "id": "lab-atlas-lower-08",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-08.webp",
    "imageWidth": 712,
    "imageHeight": 1100,
    "figureWidth": 620,
    "marker": [
      61.11,
      43.13
    ],
    "options": [
      "梨状肌",
      "股方肌",
      "臀中肌",
      "闭孔内肌"
    ],
    "explanation": "标记的肌束由骶骨前面向外穿过坐骨大孔，止于大转子。梨状肌是判断臀区血管神经出盆位置的标志，坐骨神经一般从其下方通过。",
    "source": "《解剖实物图.pdf》PDF 第 241 页 · 图8-59 臀部神经"
  },
  {
    "id": "lab-atlas-lower-09",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-09.webp",
    "imageWidth": 331,
    "imageHeight": 1100,
    "figureWidth": 331,
    "marker": [
      37.78,
      89.12
    ],
    "options": [
      "腓总神经",
      "胫神经",
      "腓肠内侧皮神经",
      "股后皮神经"
    ],
    "explanation": "标记指向从坐骨神经分出、向腘窝外侧走行的神经。腓总神经随后绕过腓骨颈，胫神经则沿腘窝中央下行。",
    "source": "《解剖实物图.pdf》PDF 第 242 页 · 图8-60 坐骨神经"
  },
  {
    "id": "lab-atlas-lower-10",
    "region": "lower",
    "image": "./specimens/lab-atlas/lab-atlas-lower-10.webp",
    "imageWidth": 247,
    "imageHeight": 1100,
    "figureWidth": 247,
    "marker": [
      57.38,
      70.83
    ],
    "options": [
      "胫神经",
      "腓总神经",
      "腓浅神经",
      "胫后动脉"
    ],
    "explanation": "标记指向小腿后区深层与胫后血管伴行的黄色神经。胫神经向下通过内踝后方的踝管，终末分为足底内侧神经和足底外侧神经。",
    "source": "《解剖实物图.pdf》PDF 第 243 页 · 图8-61 胫神经及其分支"
  }
].map(question => ({
  ...question,
  kind: "lab-photo",
  media: "photo",
  type: "Specimen",
  stem: "图中标记点指向哪个结构？",
  answer: 0,
  shuffleChoices: true,
}));
