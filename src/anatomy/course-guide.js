const GUIDE_LESSONS = [
  {
    id: 'chest-upper-superficial', title: '胸壁、上肢前面浅层', regions: ['thorax', 'upper'],
    video: '1 胸前外侧壁上肢浅层.mp4 · 11:52 胸部的分区',
    cardIds: ['thorax-1', 'course-chest-pectoral', 'course-upper-superficial'],
  },
  {
    id: 'axilla-upper-deep', title: '腋窝、上肢前面深层', regions: ['upper'], note: '手掌自学',
    video: '2 腋窝 上肢前面 手掌和腕关节.mp4 · 25:53 腋动脉分支',
    cardIds: ['upper-1', 'upper-2', 'course-upper-axillary-artery', 'upper-6', 'course-upper-anterior', 'upper-7'],
  },
  {
    id: 'upper-posterior', title: '上肢后面', regions: ['upper'], video: '3 上肢后面.mp4 · 09:15 肱骨肌管',
    cardIds: ['upper-3', 'course-upper-radial', 'upper-4', 'upper-5'],
  },
  {
    id: 'gluteal-posterior-thigh', title: '臀部及股后区', regions: ['lower'], note: '虚仿学习1学时',
    video: '4 臀部股后.mp4 · 03:27 臀部深层结构', cardIds: ['lower-3', 'course-lower-gluteal', 'course-lower-posterior-thigh'],
  },
  {
    id: 'popliteal-posterior-leg', title: '腘窝、小腿后区、踝管', regions: ['lower'], note: '虚仿学习1学时',
    video: '5 腘窝小腿后.mp4 · 04:13 腘静脉和腘淋巴结', cardIds: ['lower-4', 'course-lower-popliteal', 'course-lower-tarsal'],
  },
  {
    id: 'wall-thigh-superficial', title: '腹壁、股前内侧区浅层', regions: ['abdomen', 'lower'],
    video: '6 腹壁和大腿浅层.mp4 · 06:32 腹前外侧壁肌层',
    cardIds: ['abdomen-1', 'abdomen-2', 'course-abdomen-wall', 'lower-1', 'course-lower-thigh-superficial'],
  },
  {
    id: 'thigh-deep-anterolateral-leg', title: '股前内侧区深层、小腿前外侧区', regions: ['lower'],
    video: '7 股部深层小腿前外侧.mp4 · 06:58 股三角',
    cardIds: ['lower-2', 'lower-5', 'course-lower-profunda', 'course-lower-anterolateral-leg'],
  },
  {
    id: 'neck-anterior', title: '颈前区、胸锁乳突肌区', regions: ['neck'],
    video: '8 颈部总操作.mp4 · 12:19 颈筋膜',
    cardIds: ['neck-1', 'neck-2', 'neck-3', 'neck-5', 'course-neck-submandibular'],
  },
  {
    id: 'neck-root-lateral', title: '颈根部、颈外侧区', regions: ['neck'],
    video: '9 颈根部和颈外侧区.mp4 · 05:03 锁骨下动脉',
    cardIds: ['neck-4', 'neck-6', 'course-neck-posterior-triangle', 'course-neck-venous-angle'],
  },
  {
    id: 'thoracic-cavity', title: '胸腔', regions: ['thorax'], video: '10 胸腔.mp4 · 04:56 纵隔左侧面',
    cardIds: ['thorax-2', 'thorax-3', 'thorax-4', 'thorax-5', 'thorax-6', 'course-thorax-pleura'],
  },
  {
    id: 'supramesocolic-inframesocolic', title: '结肠上区、下区', regions: ['abdomen'],
    video: '11 结肠上区.mp4 · 12:58 网膜孔',
    cardIds: ['abdomen-3', 'abdomen-4', 'course-abdomen-bile-duct', 'abdomen-5', 'course-abdomen-lesser-sac', 'course-abdomen-inframesocolic', 'abdomen-6'],
  },
  {
    id: 'retroperitoneum', title: '腹膜后间隙', regions: ['abdomen'],
    cardIds: ['abdomen-7', 'course-abdomen-renal-vessels', 'course-abdomen-ureter'],
  },
];

const GUIDE_LESSON_CARDS = [
  {
    id: 'course-chest-pectoral', region: 'thorax', title: '胸前外侧壁浅层与胸肌间隙', en: 'Pectoral Region and Anterolateral Chest Wall',
    terms: ['胸大肌 Pectoralis major', '胸小肌 Pectoralis minor', '锁胸筋膜 Clavipectoral fascia', '乳房后间隙 Retromammary space'],
    l1: '从锁骨、胸骨和腋前襞定位。前外侧胸壁由皮肤、浅筋膜、深筋膜和胸肌逐层向深面过渡，乳腺位于浅筋膜内。',
    l2: '胸大肌形成腋前襞。抬起胸大肌后可见深面的胸小肌及锁胸筋膜，胸小肌由第 3–5 肋附近斜向外上至喙突。',
    l3: '乳房后间隙在乳腺与胸大肌筋膜之间。胸小肌和深面的腋动脉相邻，是分辨胸壁深面与腋腔前壁的重要标志。',
    l4: '头静脉在三角肌胸大肌间沟走行，穿锁胸筋膜后汇入腋静脉。胸肩峰动脉及胸外侧神经也可在锁胸筋膜附近识别。',
    source: '《胸部中文.pdf》PDF 第 8–15 页，乳房与胸壁层次；《上肢中文.pdf》PDF 第 17–24 页，腋窝前壁。',
  },
  {
    id: 'course-upper-superficial', region: 'upper', title: '上肢前面浅静脉与肘前浅层', en: 'Superficial Veins of the Anterior Upper Limb',
    terms: ['头静脉 Cephalic vein', '贵要静脉 Basilic vein', '肘正中静脉 Median cubital vein', '肱二头肌腱膜 Bicipital aponeurosis'],
    l1: '以前臂旋后、掌面朝前为标准。由手背静脉网追踪时，头静脉多走桡侧，贵要静脉多走尺侧。',
    l2: '肘正中静脉常在肘前浅筋膜斜向内上连接头静脉与贵要静脉，具体分支形态可变。',
    l3: '肘正中静脉位于肱二头肌腱膜浅面，肱动脉与正中神经则在深面。先区分深浅，再辨认它们的相对位置。',
    l4: '继续向近侧追踪，头静脉经三角肌胸大肌间沟走向腋静脉，贵要静脉在臂部穿深筋膜后参与形成腋静脉。',
    source: '《上肢中文.pdf》PDF 第 13–15 页，浅静脉；第 51–54 页，肘窝；《解剖实物图.pdf》图 6-74。',
  },
  {
    id: 'course-upper-axillary-artery', region: 'upper', title: '腋动脉三段与臂丛三束', en: 'Axillary Artery and the Brachial Plexus Cords',
    terms: ['腋动脉 Axillary artery', '胸小肌 Pectoralis minor', '外侧束 Lateral cord', '内侧束 Medial cord', '后束 Posterior cord'],
    l1: '第一肋外缘处锁骨下动脉续为腋动脉。向下到大圆肌下缘，腋动脉续为肱动脉。',
    l2: '以胸小肌作为分段标志。第一段在胸小肌内侧，第二段在其后方，第三段在其外侧。',
    l3: '臂丛外侧束、内侧束、后束以腋动脉第二段为参照命名。腋静脉通常居动脉内侧，位置较浅。',
    l4: '常见分支顺序为第一段胸上动脉，第二段胸肩峰动脉、胸外侧动脉，第三段肩胛下动脉及两支旋肱动脉。辨认第三段时可顺旋肱后动脉追向四边孔。',
    source: '《上肢中文.pdf》PDF 第 23–35 页，腋动脉及臂丛；《奈特图谱.pdf》图 412。',
  },
  {
    id: 'course-upper-anterior', region: 'upper', title: '臂前区与前臂屈肌群的神经定位', en: 'Anterior Arm and Flexor Compartment Innervation',
    terms: ['肌皮神经 Musculocutaneous nerve', '正中神经 Median nerve', '尺神经 Ulnar nerve', '旋前圆肌 Pronator teres'],
    l1: '臂前区由喙肱肌、肱二头肌、肱肌构成主要肌层。前臂浅层屈肌常可追到肱骨内上髁的共同起点。',
    l2: '肘前部先认肱二头肌腱，腱内侧可见肱动脉，再内侧可见正中神经。旋前圆肌构成肘窝内侧界。',
    l3: '肌皮神经穿过喙肱肌后在肱二头肌与肱肌之间走行，于肘外侧延为前臂外侧皮神经。',
    l4: '多数前臂屈肌由正中神经或其骨间前支支配。尺侧腕屈肌和指深屈肌尺侧半由尺神经支配，可用作辨认的两个例外。',
    source: '《上肢中文.pdf》PDF 第 41–54 页，臂前区与肘窝；第 55–67 页，前臂前区。',
  },
  {
    id: 'course-upper-radial', region: 'upper', title: '桡神经从臂后区到前臂后区的走行', en: 'Radial Nerve from Posterior Arm to Forearm',
    terms: ['桡神经沟 Radial groove', '肱深动脉 Profunda brachii artery', '旋后肌 Supinator', '骨间后神经 Posterior interosseous nerve'],
    l1: '臂后面先认肱三头肌长头与外侧头。桡神经在肱骨后方、肱三头肌深面贴近桡神经沟。',
    l2: '桡神经与肱深动脉经肱骨肌管至臂外侧，然后穿外侧肌间隔，来到肘外侧前方。',
    l3: '在肘外侧分出的浅支随桡动脉邻近走行，主要负责感觉。深支穿旋后肌后续为骨间后神经，进入前臂后区。',
    l4: '从肱骨外科颈后方辨出的多为腋神经，从肱骨干后方桡神经沟辨出的才是桡神经。桡神经浅支和骨间后神经可借旋后肌分辨。',
    source: '《上肢中文.pdf》PDF 第 77–83 页，臂后区与前臂后区；《奈特图谱.pdf》图 461。',
  },
  {
    id: 'course-lower-gluteal', region: 'lower', title: '臀部肌层与臀上、臀下神经定位', en: 'Gluteal Layers and Gluteal Nerves',
    terms: ['臀大肌 Gluteus maximus', '臀中肌 Gluteus medius', '臀小肌 Gluteus minimus', '梨状肌 Piriformis'],
    l1: '以髂嵴、股骨大转子和坐骨结节定向。臀大肌在浅面，臀中肌较上，臀小肌在臀中肌深面。',
    l2: '梨状肌从骶骨前面通向大转子，穿坐骨大孔, 是区分梨状肌上孔和下孔的主要标志。',
    l3: '臀上血管神经出上孔后进入臀中肌和臀小肌之间。臀下神经出下孔后分布于臀大肌深面。',
    l4: '坐骨神经同从下方经出后继续向股后区走行，较臀下神经粗大，常可见其沿大转子与坐骨结节之间下行。',
    source: '《下肢中文.pdf》PDF 第 54–64 页，臀区和梨状肌上下孔；《解剖实物图.pdf》图 8-59。',
  },
  {
    id: 'course-lower-posterior-thigh', region: 'lower', title: '股后肌群与坐骨神经从臀部到腘窝的连续走行', en: 'Posterior Thigh and the Sciatic Nerve',
    terms: ['股二头肌 Biceps femoris', '半腱肌 Semitendinosus', '半膜肌 Semimembranosus', '坐骨神经 Sciatic nerve'],
    l1: '股后区以股二头肌在外、半腱肌与半膜肌在内来定向。远端股二头肌腱走向腓骨头。',
    l2: '坐骨神经在股二头肌长头的深面向下，常在腘窝近端分为胫神经和腓总神经，实际分叉高度可变。',
    l3: '腘窝上界由股二头肌腱和半腱肌、半膜肌围成。从臀部追到股后区时，可用坐骨结节作为中途定位参照。',
    l4: '股后肌群大多由坐骨神经胫侧部分支配，股二头肌短头主要由腓总侧部分支配。股后皮神经主要分布于皮肤。',
    source: '《下肢中文.pdf》PDF 第 60–67 页，股后区与腘窝；《解剖实物图.pdf》图 8-59。',
  },
  {
    id: 'course-lower-popliteal', region: 'lower', title: '腘窝四界、窝底及血管神经排列', en: 'Popliteal Fossa Boundaries and Contents',
    terms: ['腘筋膜 Popliteal fascia', '腘动脉 Popliteal artery', '腘静脉 Popliteal vein', '胫神经 Tibial nerve'],
    l1: '屈膝后从后面认出股二头肌腱和半腱肌腱，再向下找腓肠肌内外侧头之间的凹陷。',
    l2: '窝顶含皮肤、浅筋膜和腘筋膜；窝底为股骨腘面、膝关节囊后部及腘肌筋膜。',
    l3: '在腘窝中央，从后方浅至深依次见胫神经、腘静脉、腘动脉。腘动脉较靠前，贴近关节囊。',
    l4: '腓总神经沿外侧界贴股二头肌腱下行，朝腓骨颈转向前外侧；胫神经则从腘窝中部进入小腿后区，二者的方向不同。',
    source: '《下肢中文.pdf》PDF 第 65–69 页，腘窝的境界和内容。',
  },
  {
    id: 'course-lower-tarsal', region: 'lower', title: '小腿后区深层与内踝后踝管', en: 'Deep Posterior Leg and Tarsal Tunnel',
    terms: ['屈肌支持带 Flexor retinaculum', '胫骨后肌腱 Tibialis posterior tendon', '胫后动脉 Posterior tibial artery', '胫神经 Tibial nerve'],
    l1: '沿腓肠肌与比目鱼肌形成的跟腱向远侧定位；再到内踝后方找屈肌支持带。',
    l2: '深层可识别腘肌、胫骨后肌、趾长屈肌和拇长屈肌。屈肌支持带与跟骨内侧共同形成内踝后管道。',
    l3: '踝管从前到后依次为胫骨后肌腱、趾长屈肌腱、胫后血管、胫神经和拇长屈肌腱。',
    l4: '胫神经经踝管入足底，分支向足底内外侧走行。踝前区是胫前动脉延续的足背动脉，和内踝后胫后动脉的位置不同。',
    source: '《下肢中文.pdf》PDF 第 74–78 页，小腿后区与踝管；《解剖实物图.pdf》图 8-61。',
  },
  {
    id: 'course-abdomen-wall', region: 'abdomen', title: '腹壁浅筋膜、腹股沟区与腹壁下血管', en: 'Abdominal Wall Fascia and the Inferior Epigastric Vessels',
    terms: ['Camper 筋膜 Camper fascia', 'Scarpa 筋膜 Scarpa fascia', '腹股沟韧带 Inguinal ligament', '腹壁下动脉 Inferior epigastric artery'],
    l1: '以脐和髂前上棘为参照。脐以下浅筋膜常可分浅层脂肪层与深层膜性层；由腹外斜肌腱膜下缘定位腹股沟韧带。',
    l2: '腹股沟管浅环在耻骨结节外上的腹外斜肌腱膜。深环为腹横筋膜的开口，居腹壁下血管外侧。',
    l3: '腹股沟三角由腹直肌外侧缘、腹股沟韧带和腹壁下血管围成。读图时先追血管，再辨开口或突出所在的内外侧。',
    l4: '腹壁下动脉从髂外动脉发出，上行到腹直肌鞘深面。浅筋膜内的腹壁浅动脉多由股动脉发出，不能只凭方向判断。',
    source: '《腹部中文.pdf》PDF 第 9–12、18、23–33、37 页，腹壁浅层和腹股沟管。',
  },
  {
    id: 'course-lower-thigh-superficial', region: 'lower', title: '股前内侧区浅层、大隐静脉和隐静脉裂孔', en: 'Superficial Anteromedial Thigh and Saphenous Opening',
    terms: ['大隐静脉 Great saphenous vein', '隐静脉裂孔 Saphenous opening', '筛筋膜 Cribriform fascia', '股静脉 Femoral vein'],
    l1: '由内踝前方从浅面沿小腿内侧向上追大隐静脉，在膝内侧绕过股骨内侧髁后方，再进入股前内侧区。',
    l2: '隐静脉裂孔位于阔筋膜，浅面覆盖筛筋膜。镰状缘位于裂孔外侧，可作为切面辨识依据。',
    l3: '大隐静脉穿筛筋膜后入股静脉；股静脉位于深面，所以浅表看到的汇聚属支不是股静脉主干。',
    l4: '终末段常接受腹壁浅、旋髂浅、阴部外及股前、股内侧的浅静脉属支，具体汇入方式有变异。辨图要先认汇入口。',
    source: '《下肢中文.pdf》PDF 第 14–19、25–27 页，股前内侧区浅层与隐静脉裂孔。',
  },
  {
    id: 'course-lower-profunda', region: 'lower', title: '股动脉、股深动脉和收肌管的连续定位', en: 'Femoral Artery, Profunda Femoris and Adductor Canal',
    terms: ['股动脉 Femoral artery', '股深动脉 Profunda femoris artery', '隐神经 Saphenous nerve', '收肌腱裂孔 Adductor hiatus'],
    l1: '在腹股沟韧带中点附近定位股动脉，先找股三角，再沿缝匠肌内侧缘向股中段追踪。',
    l2: '股深动脉通常从股动脉后外侧发出，常与旋股内、外侧动脉有分支联系，并发穿动脉到股后区。',
    l3: '收肌管主要由股内侧肌、长收肌或大收肌与管顶筋膜围成，缝匠肌覆盖其浅面。管远端通过收肌腱裂孔与腘窝相通。',
    l4: '股动、静脉通过收肌腱裂孔移行至腘窝。隐神经在股内侧离开收肌管，不通过收肌腱裂孔。',
    source: '《下肢中文.pdf》PDF 第 24–36 页，股三角、收肌管和股部深层。',
  },
  {
    id: 'course-lower-anterolateral-leg', region: 'lower', title: '小腿前外侧区的肌间隔与腓神经两支', en: 'Anterolateral Leg Compartments and Fibular Nerve Branches',
    terms: ['腓总神经 Common fibular nerve', '腓深神经 Deep fibular nerve', '腓浅神经 Superficial fibular nerve', '胫前动脉 Anterior tibial artery'],
    l1: '以胫骨前缘和腓骨小头定位。小腿前区紧邻胫骨前缘，外侧区位于腓骨外侧。',
    l2: '前骨筋膜鞘主要含胫骨前肌、拇长伸肌、趾长伸肌等。外侧骨筋膜鞘主要含腓骨长肌和腓骨短肌。',
    l3: '腓总神经过腓骨颈以后分为腓浅和腓深神经。腓浅神经在外侧肌群间下行并穿深筋膜，腓深神经进入前区。',
    l4: '腓深神经和胫前动脉伴行，足背第一趾蹼感觉由腓深神经支配。腓浅神经主要分布于足背其余较大区域。',
    source: '《下肢中文.pdf》PDF 第 41–51 页，小腿前外侧区和腓神经两支。',
  },
  {
    id: 'course-neck-submandibular', region: 'neck', title: '下颌下三角与颈前区浅深层标志', en: 'Submandibular Triangle and Anterior Neck Layers',
    terms: ['二腹肌 Digastric muscle', '下颌下腺 Submandibular gland', '面动脉 Facial artery', '舌下神经 Hypoglossal nerve'],
    l1: '在下颌骨下缘定位下颌下区域。表面经过皮肤、浅筋膜中的颈阔肌，再到封套筋膜。',
    l2: '三角上界为下颌骨下缘，前下界和后下界分别为二腹肌前腹和后腹。下颌下腺为该区明显的腺性结构。',
    l3: '腺的浅部在下颌舌骨肌浅面，深部可绕肌后缘进入深面。面动脉与腺关系较密切，面静脉多在较浅面。',
    l4: '舌下神经可在下颌下区深部辨认，并走在舌骨舌肌浅面。分辨面动脉时，可沿其至咬肌前缘越过下颌骨下缘。',
    source: '《颈部中文.pdf》PDF 第 20–29 页，颈前三角分区、下颌下三角。',
  },
  {
    id: 'course-neck-posterior-triangle', region: 'neck', title: '颈外侧区枕三角、锁骨上三角与副神经', en: 'Occipital and Supraclavicular Triangles',
    terms: ['枕三角 Occipital triangle', '锁骨上三角 Supraclavicular triangle', '肩胛舌骨肌 Omohyoid', '副神经 Accessory nerve'],
    l1: '胸锁乳突肌后缘、斜方肌前缘和锁骨中段围成颈外侧区。保持锁骨位于下方，可判断标本方向。',
    l2: '肩胛舌骨肌下腹将颈外侧区分为上部枕三角和下部锁骨上三角。识图时先在锁骨上方寻找斜行细肌腹。',
    l3: '枕三角底部可见椎前筋膜覆盖的颈深层肌。锁骨上三角更靠近臂丛、锁骨下血管与胸膜顶。',
    l4: '副神经离开胸锁乳突肌后横过枕三角，走向斜方肌深面；颈丛皮支则由胸锁乳突肌后缘中点附近穿出。',
    source: '《颈部中文.pdf》PDF 第 55–58 页，颈外侧区；第 7–8 页，颈丛皮支。',
  },
  {
    id: 'course-neck-venous-angle', region: 'neck', title: '颈根部静脉角、膈神经和胸膜顶', en: 'Venous Angle, Phrenic Nerve and Cervical Pleura',
    terms: ['静脉角 Venous angle', '胸导管 Thoracic duct', '膈神经 Phrenic nerve', '胸膜顶 Cervical pleura'],
    l1: '颈根部以锁骨、胸锁关节、第一肋和前斜角肌为参照。从颈内静脉向下追踪，常能在锁骨后邻近找到其汇合处。',
    l2: '同侧颈内静脉与锁骨下静脉汇合形成头臂静脉，汇合的夹角称为静脉角。',
    l3: '前斜角肌前面是膈神经，锁骨下静脉更靠前；锁骨下动脉及臂丛在其后方。胸膜顶位于第一肋内侧、锁骨上方深部。',
    l4: '胸导管在左颈根部弯转后通常进入左静脉角或邻近静脉。右侧对应汇流多由右淋巴导管或其组成干承担，具体注入方式存在变异。',
    source: '《颈部中文.pdf》PDF 第 47–54 页，颈根部、胸膜顶及静脉角。',
  },
  {
    id: 'course-thorax-pleura', region: 'thorax', title: '壁胸膜分部、胸膜隐窝与肺下缘', en: 'Parietal Pleura, Recesses and Pulmonary Borders',
    terms: ['壁胸膜 Parietal pleura', '脏胸膜 Visceral pleura', '肋膈隐窝 Costodiaphragmatic recess', '肺韧带 Pulmonary ligament'],
    l1: '由肋骨面转看膈面并辨肺根。肺的下缘通常高于胸膜返折下限，按锁骨中线、腋中线和肩胛线依次对照。',
    l2: '壁胸膜按相邻结构分肋、膈、纵隔与胸膜顶。脏胸膜贴在肺表面并进入叶裂。',
    l3: '肋胸膜与膈胸膜返折处为肋膈隐窝。肺根下方胸膜双层下垂形成肺韧带。',
    l4: '膈神经从纵隔侧沿心包外面、肺根前方下降，迷走神经经过肺根后方。以肺根为参照可同时定位两条神经。',
    source: '《胸部中文.pdf》PDF 第 24–32、39–41 页，胸膜、肺根及纵隔。',
  },
  {
    id: 'course-abdomen-bile-duct', region: 'abdomen', title: '胆总管四段及其前后毗邻', en: 'Common Bile Duct Segments and Relations',
    terms: ['胆总管 Common bile duct', '肝门静脉 Portal vein', '肝胰壶腹 Hepatopancreatic ampulla', '十二指肠大乳头 Major duodenal papilla'],
    l1: '由胆囊管与肝总管的汇合处向下追踪，先在肝十二指肠韧带右缘找到胆总管，再对照十二指肠上部、胰头和降部。',
    l2: '按走行依次分为十二指肠上段、十二指肠后段、胰腺段、十二指肠壁段。',
    l3: '上段左侧是肝固有动脉，后方是肝门静脉。后段在十二指肠上部后方，其左侧为肝门静脉，后方为下腔静脉。',
    l4: '胰腺段通常行于胰头后面的胆总管沟，壁段斜穿十二指肠降部后内侧壁，与胰管汇合后开口于十二指肠大乳头。',
    source: '《腹部中文.pdf》PDF 第 73–75 页；「wmu局解」考后回忆第 2 图问答考点。',
  },
  {
    id: 'course-abdomen-lesser-sac', region: 'abdomen', title: '小网膜、网膜孔与网膜囊的通路', en: 'Lesser Omentum and Omental Bursa',
    terms: ['小网膜 Lesser omentum', '网膜孔 Omental foramen', '网膜囊 Omental bursa', '肝胃韧带 Hepatogastric ligament'],
    l1: '先找到胃小弯和十二指肠上部，再沿小网膜向肝门方向识别肝胃韧带与肝十二指肠韧带。',
    l2: '网膜孔的前方是肝十二指肠韧带、后方是覆有腹膜的下腔静脉，上方为肝尾状叶，下方为十二指肠上部。',
    l3: '网膜囊在胃背面和胰前面之间，经网膜孔向右与大腹膜腔相通。用胃和胰的前后顺序判断所见间隙。',
    l4: '肝十二指肠韧带内，常见胆总管在右、肝固有动脉在左、肝门静脉在后。识图时留意这是韧带内的相对位置。',
    source: '《腹部中文.pdf》PDF 第 48–51、74–77 页，小网膜和网膜囊。',
  },
  {
    id: 'course-abdomen-inframesocolic', region: 'abdomen', title: '结肠下区、肠系膜根和结肠旁沟', en: 'Inframesocolic Region and Paracolic Gutters',
    terms: ['肠系膜根 Root of the mesentery', '结肠旁沟 Paracolic gutter', '结肠带 Taeniae coli', '肠系膜下动脉 Inferior mesenteric artery'],
    l1: '掀起横结肠及其系膜后，识别空回肠系膜和其固定的根部，再由内向外区别升、降结肠旁的沟。',
    l2: '肠系膜根从十二指肠空肠曲附近向右下斜行至回盲部附近，把结肠下区内侧分为左右系膜窦。',
    l3: '右结肠旁沟上方可通肝下间隙，下方可连盆腔；左结肠旁沟上方受到膈结肠韧带限制。可据此理解腹膜腔内液体蔓延的方向。',
    l4: '小肠大部分由肠系膜上动脉供血，降结肠和乙状结肠主要接受肠系膜下动脉分支。三条结肠带向阑尾根部会合，可作为盲肠标本定位标志。',
    source: '《腹部中文.pdf》PDF 第 85–103 页，结肠下区、结肠旁沟与肠管；第 127、132、137 页，系膜根和血管。',
  },
  {
    id: 'course-abdomen-renal-vessels', region: 'abdomen', title: '肾门顺序与左右肾血管的区别', en: 'Renal Hilum and Side-Specific Vascular Relations',
    terms: ['肾门 Renal hilum', '肾蒂 Renal pedicle', '肾盂 Renal pelvis', '肠系膜上动脉 Superior mesenteric artery'],
    l1: '肾在腹膜后。肾门位于肾脏内侧凹缘，先定内外侧，再由腹主动脉和下腔静脉定左右。',
    l2: '肾门主要结构从前到后概括为肾静脉、肾动脉与肾盂。标本有多支血管或显著变异时，应沿走行核对。',
    l3: '左肾静脉较长，经腹主动脉前面、肠系膜上动脉后面向右入下腔静脉。右肾动脉较长，向右行经下腔静脉后方。',
    l4: '辨认肾动脉时从腹主动脉追，辨认肾静脉时从下腔静脉追，向下沿肾盂的漏斗状连续结构可定位输尿管。',
    source: '《腹部中文.pdf》PDF 第 108–120 页，腹膜后间隙和肾；《奈特图谱.pdf》肾血管原位图。',
  },
  {
    id: 'course-abdomen-ureter', region: 'abdomen', title: '腹段输尿管、腰大肌与生殖血管', en: 'Abdominal Ureter and Psoas Relations',
    terms: ['输尿管 Ureter', '腰大肌 Psoas major', '肾盂输尿管移行处 Ureteropelvic junction', '生殖血管 Gonadal vessels'],
    l1: '腹段输尿管位于腹膜后，沿腰大肌前面下行。先把肾盂延续向下的管道与可追向主动脉或下腔静脉的血管分开。',
    l2: '腹段由肾盂至骨盆入口。肾盂输尿管移行处和跨髂血管附近是常考定位点。',
    l3: '生殖血管通常从输尿管前方斜跨。输尿管靠近骨盆入口时可跨髂总动脉分叉或邻近的髂外动脉。',
    l4: '输尿管的血供来自沿途邻近动脉的小分支。本区复习以腹段和髂血管交叉定位为主。',
    source: '《腹部中文.pdf》PDF 第 119、123–128 页，输尿管及腹膜后血管关系；《解剖实物图.pdf》图 4-5。',
  },
];

const GUIDE_LESSON_FIGURES = (() => {
  const questions = new Map(BUILTIN_ANATOMY_QUESTIONS.map(question => [question.id, question]));

  function fromBank(title, kind, ids, fields = {}) {
    const items = ids.map(id => questions.get(`pic-${id}`));
    const first = items[0];
    return {
      title, kind, src: first.image, alt: title, credit: first.source.split('。')[0],
      marks: items.map(item => ({ x: item.marker[0], y: item.marker[1], label: item.options[item.answer] })),
      ...fields,
    };
  }

  function station(id, title, kind, label, fields = {}) {
    const { image, marker, source, context } = STATION_FIGURES[id];
    return { title, kind, src: image, alt: title, credit: source, marks: [{ x: marker[0], y: marker[1], label }], context, ...fields };
  }

  function localPlate(filename, title, kind, page, pins, fields = {}) {
    const book = kind === '奈特图谱' ? '奈特图谱' : '解剖实物图';
    return {
      title, kind, src: `specimens/course-guide/${filename}.webp`, alt: title,
      credit: `《${book}》PDF 第 ${page} 页 · 局部裁图`,
      marks: pins.map(([label, x, y]) => ({ label, x, y })), ...fields,
    };
  }

  return {
    'chest-upper-superficial': [
      station('st-08', '三角肌胸大肌间沟与锁胸筋膜', '奈特图谱', '头静脉'),
      localPlate('pectoral-wall', '胸前壁全貌', '奈特图谱', 212, [['胸大肌',39.64,58.33],['胸小肌',73.8,54.71]], { cardIds:['course-chest-pectoral'] }),
      localPlate('pectoral-specimen', '胸肌浅深层实物对照', '实物标本图', 81, [['胸小肌',25.68,26.04],['胸大肌',74.77,29.69],['前锯肌',27.93,56.25]], { cardIds:['course-chest-pectoral'] }),
      fromBank('肘前浅静脉', '实物标本图', ['upper-median-cubital'], { regions: ['upper'], cardIds: ['course-upper-superficial'] }),
    ],
    'axilla-upper-deep': [
      fromBank('腋窝前面观', '奈特图谱', ['upper-axillary-artery'], { cardIds: ['upper-1', 'course-upper-axillary-artery'] }),
      fromBank('腋窝与臂部神经前面观', '实物标本图', ['upper-musculocutaneous', 'upper-thoracodorsal'], { cardIds: ['upper-2', 'course-upper-anterior'] }),
    ],
    'upper-posterior': [
      station('st-10', '桡神经深支与前臂后区', '奈特图谱', '骨间后神经', { cardIds: ['upper-4', 'course-upper-radial'] }),
      fromBank('肩胛区至臂后区的神经', '实物标本图', ['upper-axillary-nerve', 'upper-radial', 'upper-ulnar'], { cardIds: ['upper-3', 'course-upper-radial'] }),
    ],
    'gluteal-posterior-thigh': [
      localPlate('gluteal-nerve', '臀部深层肌和神经', '奈特图谱', 515, [['臀上神经',40.7,32.11],['梨状肌',54.74,41.67],['坐骨神经',52.63,73.28]], { cardIds:['lower-3','course-lower-gluteal'] }),
      fromBank('臀区后面观与梨状肌上下孔', '实物标本图', ['lower-piriformis', 'lower-superior-gluteal', 'lower-sciatic', 'lower-posterior-cutaneous'], { cardIds: ['lower-3', 'course-lower-gluteal', 'course-lower-posterior-thigh'] }),
      fromBank('臀部深层肌', '实验考模式图', ['lower-quadratus'], { cardIds: ['course-lower-gluteal'] }),
    ],
    'popliteal-posterior-leg': [
      localPlate('posterior-leg', '腘窝至内踝后方', '奈特图谱', 530, [['腘动脉',47.13,8.38],['胫神经',59.24,36.58],['屈肌支持带',38.85,84.96]], { cardIds:['course-lower-popliteal','course-lower-tarsal'] }),
      fromBank('腘窝外上侧的神经', '实物标本图', ['lower-common-fibular'], { cardIds: ['course-lower-popliteal'] }),
      fromBank('小腿后区胫神经', '实物标本图', ['lower-tibial'], { cardIds: ['lower-4', 'course-lower-tarsal'] }),
      station('st-12', '内踝后踝管', '实物标本图', '胫神经', { cardIds: ['course-lower-tarsal'] }),
    ],
    'wall-thigh-superficial': [
      localPlate('abdominal-wall', '腹壁肌、鞘和腹股沟韧带', '奈特图谱', 271, [['腹外斜肌',27.64,53.22],['腹直肌鞘',60.16,33.92],['腹股沟韧带',42.01,89.58]], { regions:['abdomen'], cardIds:['abdomen-1','course-abdomen-wall'] }),
      localPlate('abdominal-specimen', '腹前壁实物层次', '实物标本图', 82, [['腹直肌',62.5,37.5],['白线',50,58.33],['腹股沟韧带',78.57,81.77]], { regions:['abdomen'], cardIds:['abdomen-1'] }),
      fromBank('腹壁深面的腹壁下动脉', '实验考模式图', ['abdomen-epigastric'], { regions: ['abdomen'], cardIds: ['abdomen-2', 'course-abdomen-wall'] }),
      localPlate('superficial-thigh', '股前内侧区近端', '奈特图谱', 512, [['腹股沟韧带',28.4,31],['旋髂浅血管',47.34,38],['长收肌',72.78,74]], { regions:['lower'], cardIds:['lower-1','course-lower-thigh-superficial'] }),
      localPlate('great-saphenous', '大隐静脉的连续走行', '实物标本图', 184, [['大隐静脉（大腿段）',25.25,17.27],['大隐静脉（小腿段）',34.34,80.36]], { regions:['lower'], cardIds:['lower-1','course-lower-thigh-superficial'] }),
    ],
    'thigh-deep-anterolateral-leg': [
      localPlate('deep-thigh', '股前区血管和隐神经', '奈特图谱', 512, [['股动脉',50.78,21.1],['股深动脉',49.22,28.19],['隐神经',61.14,51.32]], { cardIds:['lower-2','course-lower-profunda'] }),
      localPlate('deep-thigh-specimen', '股三角实物的血管与边界', '实物标本图', 177, [['腹股沟韧带',68.79,16.43],['股动脉',50.35,41.26],['股静脉',43.97,58.39]], { cardIds:['lower-2','course-lower-profunda'] }),
      localPlate('anterolateral-leg', '小腿前外侧区的腓神经两支', '奈特图谱', 532, [['腓浅神经',29.77,30.92],['腓深神经',45.8,31.68],['胫骨',80.15,69.47]], { cardIds:['lower-5','course-lower-anterolateral-leg'] }),
      fromBank('绕向腓骨颈的腓总神经', '实物标本图', ['lower-common-fibular'], { cardIds: ['course-lower-anterolateral-leg'] }),
    ],
    'neck-anterior': [
      fromBank('甲状腺与喉软骨前面观', '奈特图谱', ['neck-isthmus', 'neck-cricoid'], { cardIds: ['neck-2'] }),
      fromBank('甲状腺后面观', '实物标本图', ['neck-parathyroid'], { cardIds: ['neck-2'] }),
      fromBank('颈部浅、深静脉', '实物标本图', ['neck-jugular', 'neck-external-jugular'], { cardIds: ['neck-1', 'neck-3'] }),
    ],
    'neck-root-lateral': [
      localPlate('neck-root', '前斜角肌及颈根部毗邻', '奈特图谱', 59, [['前斜角肌',35.29,40.8],['膈神经',48.74,44.4],['锁骨下静脉',39.5,75.6]], { cardIds:['neck-6','course-neck-venous-angle'] }),
      fromBank('颈部静脉向胸廓上口汇流', '实物标本图', ['neck-jugular', 'neck-external-jugular', 'neck-brachiocephalic-vein'], { cardIds: ['neck-6', 'course-neck-venous-angle'] }),
    ],
    'thoracic-cavity': [
      station('st-03', '左纵隔与左肺根', '奈特图谱', '左迷走神经', { cardIds: ['thorax-2', 'thorax-3', 'course-thorax-pleura'] }),
      fromBank('右纵隔与右肺根', '实验考模式图', ['thorax-phrenic', 'thorax-vagus', 'thorax-azygos', 'thorax-pulmonary-vein'], { cardIds: ['thorax-2', 'thorax-4'] }),
      fromBank('纵隔右侧奇静脉实物', '实物标本图', ['thorax-azygos-specimen'], { cardIds: ['thorax-4'] }),
    ],
    'supramesocolic-inframesocolic': [
      fromBank('肝外胆道与十二指肠降部', '实物标本图', ['abdomen-bile-duct', 'abdomen-cystic', 'abdomen-proper-hepatic', 'abdomen-duodenum'], { cardIds: ['abdomen-4', 'course-abdomen-bile-duct', 'course-abdomen-lesser-sac'] }),
      station('st-07', '胃、脾和胰后方的静脉', '实物标本图', '脾静脉', { cardIds: ['abdomen-5'] }),
      fromBank('上腹部静脉汇流', '实验考模式图', ['abdomen-portal', 'abdomen-splenic'], { cardIds: ['abdomen-5'] }),
      localPlate('colon-arteries', '结肠及回结肠动脉', '奈特图谱', 326, [['横结肠',37.95,10.51],['升结肠',6.68,61.61],['降结肠',84.01,44.01],['回结肠动脉',34.13,61.12]], { cardIds:['course-abdomen-inframesocolic'] }),
      localPlate('ileocecal-specimen', '回盲部实物的定位', '实物标本图', 109, [['升结肠',31.2,24.26],['回肠',80.8,60.85],['阑尾',82.4,85.96]], { cardIds:['abdomen-3','course-abdomen-inframesocolic'] }),
    ],
    retroperitoneum: [
      localPlate('renal-vessels', '肾血管与腹主动脉', '奈特图谱', 352, [['左肾静脉',61.29,59.86],['下腔静脉',43.67,79.59],['腹主动脉',53.6,87.16]], { cardIds:['abdomen-7','course-abdomen-renal-vessels'] }),
      localPlate('kidney-ureter-specimen', '肾门和腹段输尿管实物', '实物标本图', 132, [['右肾',13.82,31.8],['左肾静脉',64.06,21.34],['左输尿管',75.12,72.38]], { cardIds:['course-abdomen-renal-vessels','course-abdomen-ureter'] }),
    ],
  };
})();
