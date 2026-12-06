    const REGION_LABELS = {
      neck: `颈部 Neck`,
      thorax: `胸部 Thorax`,
      abdomen: `腹部 Abdomen`,
      upper: `上肢 Upper Limb`,
      lower: `下肢 Lower Limb`
    };

    const LAYER_LABELS = {
      l1: `【体表定位与层次】`,
      l2: `【边界与内容物】`,
      l3: `【毗邻与交通】`,
      l4: `【血管神经走行】`
    };

    // ==================== 1. REGIONAL GUIDE DATA (31 CARDS, 5 EXAM REGIONS ONLY) ====================
    const GUIDE_CARDS = [
      // NECK (6)
      {
        id: `neck-1`,
        region: `neck`,
        title: `颈部境界分区与颈深筋膜层次`,
        en: `Boundaries of Neck & Cervical Fascia`,
        terms: [
          `固有颈部 Neck proper`,
          `颈阔肌 Platysma`,
          `封套筋膜 Investing fascia`,
          `气管前筋膜 Pretracheal fascia`,
          `椎前筋膜 Prevertebral fascia`
        ],
        l1: `上界为下颌骨下缘、下颌角、乳突尖、上项线至枕外隆凸连线；下界为胸骨颈静脉切迹、胸锁关节、锁骨上缘、肩峰至第7颈椎棘突连线。颈前外侧浅层依次为皮肤、浅筋膜（含颈阔肌及颈前/颈外静脉、颈丛皮支）与深筋膜。`,
        l2: `固有颈部分为颈前区、胸锁乳突肌区及颈外侧区。颈深筋膜分三层：浅层为封套筋膜（包绕“两肌”胸锁乳突肌、斜方肌与“两腺”下颌下腺、腮腺）；中层为气管前筋膜（包绕甲状腺形成甲状腺假被膜）；深层为椎前筋膜（覆于椎前肌和斜角肌表面）。`,
        l3: `形成关键筋膜间隙：胸骨上间隙（含颈静脉弓）、气管前间隙（向下通上纵隔）、咽后间隙（向下通后纵隔）、椎前间隙（脊柱结核脓肿可沿此向下或经腋鞘扩散至腋窝）。`,
        l4: `颈丛皮支（枕小神经、耳大神经、颈横神经、锁骨上神经）均自胸锁乳突肌后缘中点（神经点 Erb's point）穿出；颈阔肌由面神经颈支 Cervical branch of facial nerve 支配。`,
        source: `《8.颈前区、胸锁乳突肌区-韦玉兵.pdf》；《11.颈浅层.pptx》；《局部解剖学（第10版）.pdf》第二章；图谱页码：《奈特图谱_01.pdf》待核对`
      },
      {
        id: `neck-2`,
        region: `neck`,
        title: `颈前区与甲状腺手术层次及甲状旁腺保护`,
        en: `Anterior Cervical Region & Thyroid Gland`,
        terms: [
          `甲状腺悬韧带 Suspensory ligament of thyroid`,
          `喉上神经外支 External branch of superior laryngeal n.`,
          `喉返神经 Recurrent laryngeal n.`,
          `甲状腺上动脉 Superior thyroid a.`,
          `甲状腺下动脉 Inferior thyroid a.`
        ],
        l1: `手术入路层次（由浅入深）：皮肤 → 浅筋膜及颈阔肌 → 颈深筋膜浅层（封套筋膜）→ 舌骨下肌群（多平环状软骨切断以避免损伤颈袢肌支）→ 气管前筋膜（甲状腺假被膜）。`,
        l2: `甲状腺峡多位于第2~4气管软骨环前方；侧叶后外侧有上下两对甲状旁腺 Parathyroid glands（位于真假被膜之间或气管前筋膜深面）。`,
        l3: `甲状腺侧叶后内侧毗邻喉与气管、咽与食管及喉返神经；后外侧毗邻颈动脉鞘及颈交感干。甲状腺假被膜在峡部与侧叶内侧面增厚形成甲状腺悬韧带（Berry韧带），使甲状腺随吞咽上下移动。`,
        l4: `“紧贴腺体结扎上极，远离腺体结扎下极”原则：甲状腺上动脉伴行喉上神经外支，越接近甲状腺上极两者分离，故应紧贴上极结扎；甲状腺下动脉在甲状腺侧叶下极后方与喉返神经交叉（右侧多经神经前方，左侧多经神经后方），故应远离下极或靠近腺体被膜处仔细保护神经。`,
        source: `《局部解剖学（第10版）.pdf》第二章（图2-18）；《12.甲状腺及颈根部.pptx》；《8.颈前区、胸锁乳突肌区-韦玉兵.pdf》；习题出处：《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `neck-3`,
        region: `neck`,
        title: `颈动脉鞘及其全长毗邻关系`,
        en: `Carotid Sheath & Cervical Root Relations`,
        terms: [
          `颈动脉鞘 Carotid sheath`,
          `颈内静脉 Internal jugular v.`,
          `颈总动脉 Common carotid a.`,
          `迷走神经 Vagus n.`,
          `胸膜顶 Cupula of pleura`
        ],
        l1: `颈动脉鞘位于胸锁乳突肌深面，上起自颅底，下续纵隔，由颈深筋膜向深面增厚包绕颈部大血管神经形成。`,
        l2: `鞘内全长包含颈内静脉与迷走神经；上部含颈内动脉，下部含颈总动脉。空间排列口诀：下部“静脉前外、动脉后内、迷走居中后”；上部“颈内动脉前内、颈内静脉后外、迷走居中后”。`,
        l3: `浅面为胸锁乳突肌、舌骨下肌群、颈袢及甲状腺上/中静脉；后方有甲状腺下动脉横过，隔椎前筋膜为颈交感干、椎前肌和颈椎横突；内侧为咽、食管、喉、气管、喉返神经及甲状腺侧叶。`,
        l4: `颈根部以胸膜顶和肺尖为重要标志（突出锁骨内侧1/3上方约2~3cm），锁骨下动脉被前斜角肌分为三段，胸导管（左侧）注入左静脉角 Left venous angle，右淋巴导管注入右静脉角；颈部与胸膜顶手术及臂丛阻滞需防气胸。`,
        source: `《局部解剖学（第10版）.pdf》第二章颈动脉鞘与第三章概述；《12.甲状腺及颈根部.pptx》；《奈特图谱_01.pdf》待核对`
      },
      {
        id: `neck-4`,
        region: `neck`,
        title: `颈丛、颈袢与颈交感干`,
        en: `Cervical Plexus, Ansa Cervicalis & Sympathetic Trunk`,
        terms: [
          `颈丛 Cervical plexus`,
          `膈神经 Phrenic n.`,
          `颈袢 Ansa cervicalis`,
          `颈胸神经节（星状神经节）Stellate ganglion`,
          `Horner综合征 Horner syndrome`
        ],
        l1: `颈丛位于胸锁乳突肌上段与中斜角肌、肩胛提肌之间，由第1~4颈神经前支组成；颈交感干被椎前筋膜覆盖，位于脊柱两侧。`,
        l2: `颈袢由第1颈神经前支（经舌下神经发出降支即上根）与第2、3颈神经前支（下根）在颈动脉鞘浅面或鞘内吻合而成，发出肌支支配肩胛舌骨肌、胸骨舌骨肌、胸骨甲状肌（甲状舌骨肌由C1单独经舌下神经分支支配）。`,
        l3: `颈上神经节位于C2~C3横突前方；颈中神经节最小，位于C6横突前方；颈下神经节位于C7横突平面、椎动脉起始部后方，常与T1交感神经节融合为星状神经节 Stellate ganglion。`,
        l4: `膈神经（C3~C5）行于前斜角肌表面（“前斜角肌前有膈神经，后有锁骨下动脉和臂丛”）经锁骨下动静脉之间入胸腔。颈交感干损伤引起同侧 Horner 综合征（瞳孔缩小、眼睑下垂、眼球内陷、面部无汗）。`,
        source: `《局部解剖学（第10版）.pdf》第二章（图2-18）；《12.甲状腺及颈根部.pptx》；《局解问答题.docx》待核对`
      },
      {
        id: `neck-5`,
        region: `neck`,
        title: `颈动脉三角与颈动脉分叉`,
        en: `Carotid Triangle and Carotid Bifurcation`,
        terms: [
          `颈动脉三角 Carotid triangle`,
          `颈动脉窦 Carotid sinus`,
          `颈动脉小球 Carotid body`,
          `舌下神经 Hypoglossal n.`
        ],
        l1: `从胸锁乳突肌前缘向前辨认二腹肌后腹与肩胛舌骨肌上腹。颈总动脉分叉通常与甲状软骨上缘同高。`,
        l2: `界为胸锁乳突肌前缘、二腹肌后腹与肩胛舌骨肌上腹。可见颈总动脉及其分支、颈内静脉、迷走神经和舌下神经等。`,
        l3: `颈动脉窦是颈总动脉分叉处或颈内动脉起始部的膨大，以感受压力变化为主。颈动脉小球位于分叉后方，感受血液化学成分变化。`,
        l4: `迷走神经在颈动脉鞘内，舌下神经跨过颈内、颈外动脉并向前走行。辨图时先找动脉分叉，沿血管向上追踪分支，在颈部发出分支的一般为颈外动脉。`,
        source: `《局部解剖学（第10版）》第二章 颈部；《颈部中文》PDF第26–29页`
      },
      {
        id: `neck-6`,
        region: `neck`,
        title: `颈根部与前斜角肌`,
        en: `Root of the Neck and Anterior Scalene`,
        terms: [
          `前斜角肌 Anterior scalene`,
          `斜角肌间隙 Interscalene space`,
          `膈神经 Phrenic n.`,
          `锁骨下动脉 Subclavian a.`,
          `锁骨下静脉 Subclavian v.`
        ],
        l1: `在第一肋与锁骨内侧附近先找前斜角肌，再用肌肉前、后方定位血管神经。`,
        l2: `前斜角肌、中斜角肌与第一肋围成斜角肌间隙，锁骨下动脉和臂丛从中通过。`,
        l3: `锁骨下静脉从前斜角肌前方经过，与同名动脉分居该肌前后。胸膜顶向上突出至锁骨内侧段上方。`,
        l4: `膈神经沿前斜角肌前面下降。左侧胸导管末段通向左静脉角，辨图时可从左颈内静脉和左锁骨下静脉交界处定位。`,
        source: `《局部解剖学（第10版）》第二章 颈部；《颈部中文》PDF第49–55页`
      },

      // THORAX (6)
      {
        id: `thorax-1`,
        region: `thorax`,
        title: `胸壁表面标志、层次与肋间血管神经`,
        en: `Thoracic Wall Layers & Intercostal Neurovascular Bundle`,
        terms: [
          `胸骨角 Sternal angle`,
          `剑肋角 Xiphocostal angle`,
          `肋间后血管 Posterior intercostal vessels`,
          `肋间神经 Intercostal n.`,
          `胸内筋膜 Endothoracic fascia`
        ],
        l1: `胸骨角平第2肋软骨与第4胸椎体下缘，是计数肋和肋间隙的标志，也是主动脉弓起止、气管杈、左主支气管与食管交叉平面。左侧剑肋角为心包穿刺常用进针部位；男性乳头位于锁骨中线第4肋间隙。`,
        l2: `胸壁层次（由浅入深）：皮肤 → 浅筋膜（含乳房及乳腺悬韧带 Cooper ligament）→ 深筋膜 → 胸廓外肌层（胸大肌、胸小肌等）→ 胸廓及肋间肌（肋间外肌、肋间内肌、肋间最内肌）→ 胸内筋膜 → 壁胸膜。`,
        l3: `胸壁每侧分为胸前区、胸外侧区和胸背区。下界因膈呈穹窿状，肝、脾、肾等腹腔器官位于胸壁下部深面，故下部胸壁外伤易累及腹腔脏器。`,
        l4: `肋间血管神经束在肋间内肌与肋间最内肌之间沿肋沟前行，自上而下严格排列为：静脉 V → 动脉 A → 神经 N（VAN）。临床胸腔穿刺应在下一肋骨上缘进针（肋间隙下缘），以避开上一肋骨下缘肋沟内的血管神经。`,
        source: `《1.课程导学、胸壁.pptx》；《局部解剖学（第10版）.pdf》第三章胸壁与表面解剖；《奈特图谱_02.pdf》待核对`
      },
      {
        id: `thorax-2`,
        region: `thorax`,
        title: `胸膜腔、肺根结构排列与肺韧带`,
        en: `Pleural Cavity & Arrangement of Lung Root`,
        terms: [
          `肋膈隐窝 Costodiaphragmatic recess`,
          `肺根 Root of lung`,
          `肺动脉 Pulmonary a.`,
          `主支气管 Main bronchus`,
          `肺静脉 Pulmonary v.`
        ],
        l1: `肺下界在锁骨中线、腋中线和肩胛线分别为第6、8、10肋，胸膜下界在同三条线分别为第8、10、11肋。胸膜下界在后正中线平第12胸椎棘突。胸膜反折形成的肋膈隐窝在胸膜腔低处。`,
        l2: `肋膈隐窝是胸膜腔最低部位，直立位胸腔积液最先聚积于此。肺根内含主支气管、肺动脉、肺静脉（上、下）、支气管动静脉、淋巴管与肺丛。`,
        l3: `以肺根为纵隔定位中心：前后方向（从前向后）两侧均为 V（上肺静脉）→ A（肺动脉）→ B（主支气管）。上下方向（从上向下）：左肺根为“动脉在上、支气管居中、下肺静脉在下”（A-B-V）；右肺根为“上叶支气管在上、肺动脉居中、中下肺支气管、下肺静脉在下”（B-A-B-V）。`,
        l4: `肺内淋巴通常先流向肺内淋巴结，再到支气管肺淋巴结（肺门淋巴结），继而流向气管支气管淋巴结。`,
        source: `《胸部中文》PDF第29、33页；《局部解剖学（第10版）》胸部·肺；《13.胸腔.pptx》；《局部解剖学（第10版）.pdf》第三章胸部（图3-17、图3-18）`
      },
      {
        id: `thorax-3`,
        region: `thorax`,
        title: `纵隔四分法与纵隔左侧面观（动脉侧）`,
        en: `Mediastinum & Left Mediastinal Aspect`,
        terms: [
          `上纵隔 Superior mediastinum`,
          `主动脉弓 Aortic arch`,
          `左喉返神经 Left recurrent laryngeal n.`,
          `食管上三角 Superior esophageal triangle`,
          `食管下三角 Inferior esophageal triangle`
        ],
        l1: `四分法：以胸骨角至第4胸椎体下缘平面分为上纵隔和下纵隔；下纵隔以心包为界分为前、中、后纵隔。胸骨角水平对应纵隔内多处大血管与气管交界。`,
        l2: `纵隔左侧面又称“动脉侧”，左肺根居中。肺根上方为主动脉弓及发出的左颈总动脉、左锁骨下动脉；肺根后方为胸主动脉、左胸交感干及内脏大神经。`,
        l3: `左锁骨下动脉、脊柱与主动脉弓围成“食管上三角”，内有胸导管和食管胸部上段；心包、胸主动脉与膈围成“食管下三角”，内有食管胸部下段。`,
        l4: `左膈神经伴心包膈血管经主动脉弓左前方和肺根前方贴心包侧壁下行至膈；左迷走神经经主动脉弓左前方下行至肺根后方，并在主动脉弓左前方发出左喉返神经绕动脉韧带下方上行。`,
        source: `《局部解剖学（第10版）.pdf》第三章纵隔左侧面观（图3-17）；《13.胸腔.pptx》；《奈特图谱_02.pdf》待核对`
      },
      {
        id: `thorax-4`,
        region: `thorax`,
        title: `纵隔右侧面观（静脉侧）与后纵隔结构`,
        en: `Right Mediastinal Aspect & Posterior Mediastinum`,
        terms: [
          `奇静脉弓 Arch of azygos v.`,
          `上腔静脉 Superior vena cava`,
          `右膈神经 Right phrenic n.`,
          `胸导管 Thoracic duct`,
          `下腔静脉 Inferior vena cava`
        ],
        l1: `纵隔右侧面又称“静脉侧”，以右肺根和肺韧带作为定位标志。上纵隔前方可见胸腺或胸腺剩件，中纵隔包含心包、心脏及出入心脏的大血管根部。`,
        l2: `右肺根上方有右头臂静脉、奇静脉弓（向前绕过右肺根上方注入上腔静脉）、上腔静脉、气管和食管；肺根后方有食管、奇静脉、右胸交感干及内脏大神经；肺根下方有下腔静脉。`,
        l3: `后纵隔主要结构由前向后大体为：心包后壁 → 食管与迷走神经丛 → 胸导管（位于胸主动脉与奇静脉之间，第5胸椎水平斜向左上）→ 胸主动脉与奇静脉/半奇静脉 → 胸交感干。`,
        l4: `右膈神经和心包膈血管经上腔静脉右侧及右肺根前方下行至膈；右迷走神经在右锁骨下动脉前方发出右喉返神经后，沿气管右侧及右肺根后方下行构成食管后丛。`,
        source: `《局部解剖学（第10版）.pdf》第三章纵隔右侧面观（图3-18）；《13.胸腔.pptx》；《局解问答题.docx》待核对`
      },
      {
        id: `thorax-5`,
        region: `thorax`,
        title: `膈的三个大孔与通过结构`,
        en: `Major Openings of the Diaphragm`,
        terms: [
          `腔静脉孔 Caval opening`,
          `食管裂孔 Esophageal hiatus`,
          `主动脉裂孔 Aortic hiatus`,
          `迷走神经干 Vagal trunks`,
          `胸导管 Thoracic duct`
        ],
        l1: `由高到低依次为腔静脉孔（T8）、食管裂孔（T10）、主动脉裂孔（T12）。`,
        l2: `腔静脉孔在中心腱，内有下腔静脉。食管裂孔位于肌部，内有食管及迷走神经前、后干。`,
        l3: `主动脉裂孔位于两膈脚之间、膈的后方，与前方中心腱的腔静脉孔位置不同。`,
        l4: `胸主动脉与胸导管一同经过主动脉裂孔。识别图片时先找中心腱和脊柱，区分前上方的腔静脉孔和后下方的主动脉裂孔。`,
        source: `《局部解剖学（第10版）》第三章 胸部；《胸部中文》PDF第24页`
      },
      {
        id: `thorax-6`,
        region: `thorax`,
        title: `心包层次与心包窦`,
        en: `Pericardial Layers and Sinuses`,
        terms: [
          `纤维心包 Fibrous pericardium`,
          `浆膜心包 Serous pericardium`,
          `心包横窦 Transverse pericardial sinus`,
          `心包斜窦 Oblique pericardial sinus`
        ],
        l1: `纤维心包下方与膈中心腱相连。浆膜心包可分壁层与脏层，脏层即心外膜。`,
        l2: `心包腔位于浆膜心包壁层与脏层之间，两层在大血管根部的返折形成心包窦。`,
        l3: `横窦在升主动脉和肺动脉干之后、上腔静脉之前。斜窦在左心房后方，向上为盲端。`,
        l4: `辨图时沿升主动脉、肺动脉干后面找横窦，沿肺静脉等处的心包返折找斜窦。`,
        source: `《局部解剖学（第10版）》第三章 胸部；《胸部中文》PDF第50–51页`
      },

      // ABDOMEN (7)
      {
        id: `abdomen-1`,
        region: `abdomen`,
        title: `腹前外侧壁层次、腹直肌鞘与弓状线`,
        en: `Anterolateral Abdominal Wall & Rectus Sheath`,
        terms: [
          `Camper筋膜与Scarpa筋膜`,
          `腹直肌鞘 Rectus sheath`,
          `弓状线 Arcuate line`,
          `腹白线 Linea alba`,
          `腹壁下动脉 Inferior epigastric a.`
        ],
        l1: `腹壁浅筋膜在脐平面以下分两层：浅层为富含脂肪的 Camper 筋膜；深层为膜性的 Scarpa 筋膜（向下附着于阔筋膜并续于会阴浅筋膜 Colles 筋膜）。`,
        l2: `腹直肌鞘分前后两层：弓状线（脐下4~5cm）以上，前层由腹外斜肌腱膜和腹内斜肌腱膜前层构成，后层由腹内斜肌腱膜后层和腹横肌腱膜构成；弓状线以下，三层扁肌腱膜全部转至腹直肌前方构成前层，后层缺如，腹直肌直接贴附腹横筋膜。`,
        l3: `腹白线由两侧扁肌腱膜在正中线交织而成，脐以下狭窄，血管极少；脐环为腹壁薄弱区，易发脐疝。`,
        l4: `腹壁上动脉（胸廓内动脉终支）穿肋剑角下行进入腹直肌鞘；腹壁下动脉（髂外动脉分支）经弓状线前方进入腹直肌鞘与腹壁上动脉吻合。旁正中切口需将腹直肌向外侧牵开，保护节段性肋间神经及腹壁上下血管。`,
        source: `《8.腹壁.pptx》；《局部解剖学（第10版）.pdf》第四章腹部；《奈特图谱_02.pdf》待核对`
      },
      {
        id: `abdomen-2`,
        region: `abdomen`,
        title: `腹股沟管四壁两口与腹股沟三角`,
        en: `Inguinal Canal & Hesselbach Triangle`,
        terms: [
          `腹股沟管深环 Deep inguinal ring`,
          `腹股沟管浅环 Superficial inguinal ring`,
          `联合腱 Conjoint tendon`,
          `腹股沟三角 Hesselbach triangle`,
          `精索 Spermatic cord`
        ],
        l1: `腹股沟管位于腹股沟韧带内侧半上方，长约4~5cm，方向由外上斜向内下。深环位于腹股沟韧带中点上方约1.5cm（腹壁下动脉外侧），浅环位于耻骨结节外上方。`,
        l2: `四壁构成：前壁为腹外斜肌腱膜（外1/3有腹内斜肌）；后壁为腹横筋膜（内1/3有联合腱/腹股沟镰）；上壁为腹内斜肌与腹横肌弓状下缘；下壁为腹股沟韧带和腔隙韧带。男性含精索，女性含子宫圆韧带。`,
        l3: `腹股沟三角（Hesselbach三角）界限：外侧为腹壁下动脉，内侧为腹直肌外侧缘，下界为腹股沟韧带。此区缺少腹内斜肌和腹横肌覆盖，后壁仅靠腹横筋膜，是腹股沟直疝的好发部位。`,
        l4: `以腹壁下动脉为辨别标志。斜疝从其外侧的深环进入腹股沟管，部分可进入阴囊。直疝从其内侧的腹股沟三角突出。`,
        source: `《腹部中文》腹股沟区与腹股沟疝；《8.腹壁.pptx》；《局部解剖学（第10版）.pdf》第四章腹壁`
      },
      {
        id: `abdomen-3`,
        region: `abdomen`,
        title: `结肠上区：网膜囊与网膜孔毗邻`,
        en: `Omental Bursa & Omental Foramen (Winslow)`,
        terms: [
          `网膜囊 Omental bursa`,
          `网膜孔 Omental foramen`,
          `肝十二指肠韧带 Hepatoduodenal ligament`,
          `下腔静脉 Inferior vena cava`,
          `胃后壁 Posterior wall of stomach`
        ],
        l1: `横结肠及其系膜将腹膜腔分为结肠上区与结肠下区；网膜囊位于小网膜和胃后方，是腹膜腔最大隐窝，仅经网膜孔（Winslow孔）与大腹膜腔相通。`,
        l2: `网膜囊边界：前壁为小网膜、胃后壁及胃结肠韧带；后壁为覆盖胰、左肾、左肾上腺及腹主动脉的壁腹膜；上壁为肝尾状叶及膈下腹膜；下壁为大网膜前后叶愈着部及横结肠系膜。`,
        l3: `网膜孔（约容1~2指）四界：前界为肝十二指肠韧带（内含胆总管、肝固有动脉、肝门静脉）；后界为覆盖下腔静脉的腹膜；上界为肝尾状叶；下界为十二指肠上部。`,
        l4: `临床联系：胃后壁溃疡穿孔时，胃内容物多聚积于网膜囊内，形成局部脓肿；若腹腔大出血（如肝破裂）难以止血，可经网膜孔置入手指或止血钳行 Pringle 法暂时阻断肝十二指肠韧带内的肝固有动脉和肝门静脉。`,
        source: `《14.结肠上区.pptx》；《局部解剖学（第10版）.pdf》第四章腹部；《奈特图谱_02.pdf》待核对`
      },
      {
        id: `abdomen-4`,
        region: `abdomen`,
        title: `肝十二指肠韧带与胆囊三角（Calot三角）`,
        en: `Hepatoduodenal Ligament & Calot's Triangle`,
        terms: [
          `胆总管 Common bile duct`,
          `肝固有动脉 Proper hepatic a.`,
          `肝门静脉 Hepatic portal v.`,
          `胆囊三角 Cystohepatic (Calot) triangle`,
          `胆囊动脉 Cystic a.`
        ],
        l1: `肝十二指肠韧带位于小网膜右侧游离缘，是解剖肝门管道及胆道手术的关键结构；胆囊位于肝右叶下面胆囊窝内，分底、体、颈、管四部（胆囊底体表投影在右锁骨中线与右肋弓交点处）。`,
        l2: `肝十二指肠韧带内三大结构排列关系：右前方为胆总管，左前方为肝固有动脉，二者后方为粗大的肝门静脉（记住“左动、右胆、后门脉”）。`,
        l3: `胆囊三角（Calot三角）由胆囊管（左下）、肝总管（左侧/内侧）和肝脏面（上方）共同围成，是胆囊切除术寻找胆囊动脉的必经解剖标志。`,
        l4: `胆囊动脉多起自肝右动脉，经胆囊三角内到达胆囊颈与体部；解剖肝固有动脉时应注意其左、右支及胆囊动脉起始变异，切忌误伤肝右动脉或肝总管。`,
        source: `《局部解剖学（第10版）.pdf》第四章腹部（解剖肝十二指肠韧带与胆囊）；《14.结肠上区.pptx》；《12.29局解实验考.pdf》待核对`
      },
      {
        id: `abdomen-5`,
        region: `abdomen`,
        title: `腹腔干、胰脾血管与肝门静脉汇合`,
        en: `Celiac Trunk, Splenic Vessels & Portal Vein`,
        terms: [
          `腹腔干 Celiac trunk`,
          `脾动脉 Splenic a.`,
          `胃十二指肠动脉 Gastroduodenal a.`,
          `脾静脉 Splenic v.`,
          `肠系膜上静脉 Superior mesenteric v.`
        ],
        l1: `胃的动脉弓均行于大小弯两层腹膜之间：胃小弯侧由胃左动脉（腹腔干）与胃右动脉（肝固有动脉）吻合；胃大弯侧由胃网膜左动脉（脾动脉）与胃网膜右动脉（胃十二指肠动脉）吻合。`,
        l2: `腹腔干发出胃左动脉、脾动脉和肝总动脉。肝总动脉发出胃十二指肠动脉，后者经过十二指肠上部后方。做毗邻题时重点区分动脉与十二指肠的前后位置。`,
        l3: `胰腺位于腹膜后隙（腹膜外位器官），前方隔网膜囊邻胃后壁；胰颈后方为脾静脉与肠系膜上静脉汇合成肝门静脉之处，肠系膜下静脉常汇入脾静脉。`,
        l4: `脾动脉沿胰上缘迂曲左行至脾门，沿途发出胰支、胃短动脉、胃后动脉（至胃底后壁）及胃网膜左动脉。胰头十二指肠沟内前后方分别有胰十二指肠上、下动脉前弓和后弓吻合。`,
        source: `《腹部中文》腹腔干与胃十二指肠动脉；《局部解剖学（第10版）.pdf》第四章腹部（解剖胰、十二指肠与脾血管）；《14.结肠上区.pptx》`
      },
      {
        id: `abdomen-6`,
        region: `abdomen`,
        title: `阑尾根、体表投影与阑尾系膜`,
        en: `Appendiceal Base, Surface Projection and Mesoappendix`,
        terms: [
          `盲肠 Cecum`,
          `结肠带 Taeniae coli`,
          `阑尾根 Base of appendix`,
          `麦氏点 McBurney point`,
          `阑尾系膜 Mesoappendix`
        ],
        l1: `麦氏点位于脐与右髂前上棘连线的中、外三分之一交界处。标本上沿三条结肠带的汇合处找阑尾根。`,
        l2: `阑尾根通常位于盲肠后内侧壁，远端位置变异较多。辨认时优先追踪根部。`,
        l3: `阑尾远端可朝盆腔或位于盲肠后等位置。看图时标出盲肠、回肠末端，再判断阑尾方向。`,
        l4: `阑尾动脉通常来自回结肠动脉，沿阑尾系膜到达阑尾。`,
        source: `《局部解剖学（第10版）》第四章 腹部；《腹部中文》PDF第97–101页`
      },
      {
        id: `abdomen-7`,
        region: `abdomen`,
        title: `腹膜后隙、肾被膜与肾门`,
        en: `Retroperitoneum, Renal Coverings and Hilum`,
        terms: [
          `腹膜后隙 Retroperitoneal space`,
          `肾纤维囊 Fibrous capsule`,
          `肾脂肪囊 Adipose capsule`,
          `肾筋膜 Renal fascia`,
          `肾门 Renal hilum`
        ],
        l1: `腹膜后隙在腹后壁与腹后壁腹膜之间。肾门位于肾的内侧缘。`,
        l2: `肾的被膜由内向外为纤维囊、脂肪囊和肾筋膜。输尿管腹部沿腰大肌前面下行。`,
        l3: `肾门通向肾窦。肾盂从肾门进入腹膜后区，向下续为输尿管。`,
        l4: `肾门主要结构由前向后通常为肾静脉、肾动脉、肾盂。由右肾门沿肾静脉向内追踪可到下腔静脉。`,
        source: `《局部解剖学（第10版）》第四章 腹部；《腹部中文》PDF第113–121页`
      },

      // UPPER LIMB (7)
      {
        id: `upper-1`,
        region: `upper`,
        title: `腋窝构成（一尖一底四壁）与锁胸筋膜`,
        en: `Axilla Boundaries & Clavipectoral Fascia`,
        terms: [
          `锁胸筋膜 Clavipectoral fascia`,
          `头静脉 Cephalic v.`,
          `胸肩峰动脉 Thoracoacromial a.`,
          `胸外侧神经 Lateral pectoral n.`,
          `胸背神经 Thoracodorsal n.`
        ],
        l1: `腋窝位于肩关节下方、胸壁与上肢之间，呈四棱锥形，由一尖、一底、四壁构成。体表可触及腋前襞（胸大肌下缘）和腋后襞（大圆肌与背阔肌下缘）。`,
        l2: `境界构成：顶（尖）由锁骨中1/3、第1肋外缘和肩胛骨上缘围成（通颈根部）；底由皮肤、浅筋膜和腋筋膜构成；前壁为胸大肌、胸小肌、锁骨下肌及锁胸筋膜；后壁为肩胛下肌、大圆肌、背阔肌及肩胛骨；内侧壁为前锯肌及第1~4肋；外侧壁为肱二头肌短头、喙肱肌及肱骨结节间沟。`,
        l3: `锁胸筋膜位于锁骨下肌、胸小肌上缘和喙突之间，向深面连于腋鞘；前锯肌贴胸廓外侧壁，受损致“翼状肩” Winged scapula。`,
        l4: `穿经锁胸筋膜的四结构（记忆：“头、胸外、胸肩峰、淋巴”）：头静脉 Cephalic vein、胸肩峰动脉及其分支、胸外侧神经以及淋巴管。后壁沿背阔肌走行的为胸背神经，内侧壁沿前锯肌表面垂直下行的为胸长神经 Long thoracic nerve。`,
        source: `《2.腋窝.pptx》；《局部解剖学（第10版）.pdf》第七章上肢；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `upper-2`,
        region: `upper`,
        title: `腋淋巴结分群与臂丛分支损伤定位`,
        en: `Axillary Lymph Nodes & Brachial Plexus`,
        terms: [
          `胸肌淋巴结 Pectoral nodes`,
          `中央淋巴结 Central nodes`,
          `尖淋巴结 Apical nodes`,
          `胸长神经 Long thoracic n.`,
          `正中神经/尺神经/桡神经`
        ],
        l1: `锁骨下窝位于锁骨中外1/3交界处下方，深面有腋血管和臂丛通过；喙突可在锁骨下窝稍外侧、锁骨下方一横指处扪及。`,
        l2: `腋淋巴结按位置分5群：外侧群（引流上肢大部分）、胸肌（前）群（引流胸前外侧壁及乳房外侧份，乳腺癌最先转移至此）、肩胛下（后）群（引流背上部及颈后）、中央群（腋底脂肪内，接受前三群）→ 最后全部汇入尖群（锁胸筋膜深面）→ 经锁骨下干入静脉角。`,
        l3: `臂丛内、外侧束和后束围绕腋动脉第2段排列（以胸小肌为标志分为三段：第1段胸小肌上缘上方，第2段胸小肌后方，第3段胸小肌下缘下方）。`,
        l4: `乳腺癌根治术清扫腋淋巴结时最易损伤：1) 胸长神经（内侧壁前锯肌表面）→ 患侧肩胛骨内侧缘翘起呈“翼状肩”；2) 胸背神经（后壁肩胛下动脉旁）→ 背阔肌瘫痪；3) 肋间臂神经 → 腋底及臂内侧上部皮肤感觉障碍。`,
        source: `《2.腋窝.pptx》；《局部解剖学（第10版）.pdf》第七章上肢；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `upper-3`,
        region: `upper`,
        title: `三边孔、四边孔与肱骨肌管`,
        en: `Triangular/Quadrangular Spaces & Humeral Muscular Canal`,
        terms: [
          `三边孔 Triangular space`,
          `四边孔 Quadrangular space`,
          `腋神经 Axillary n.`,
          `旋肱后动脉 Posterior circumflex humeral a.`,
          `肱骨肌管 Humeral muscular canal`,
          `桡神经沟 Radial groove`,
          `桡神经 Radial nerve`
        ],
        l1: `肩胛区深部在小圆肌、大圆肌、肱三头肌长头与肱骨外科颈之间形成三边孔与四边孔；臂后区在肱三头肌与肱骨桡神经沟之间形成肱骨肌管。`,
        l2: `三边孔边界：上界小圆肌/肩胛下肌，下界大圆肌，外侧界肱三头肌长头 → 穿行结构为旋肩胛动脉 Circumflex scapular a.。四边孔边界：内侧界肱三头肌长头，外侧界肱骨外科颈，上界小圆肌，下界大圆肌 → 穿行结构为腋神经和旋肱后动脉。`,
        l3: `肱骨肌管位于臂后区肱骨中段后面，由桡神经沟与肱三头肌内、外侧头及长头围成，管内斜向外下走行桡神经和肱深血管。`,
        l4: `临床意义：肱骨外科颈骨折易损伤腋神经，导致三角肌瘫痪萎缩呈“方肩”畸形及肩外侧皮肤感觉减退；肱骨干中下段骨折易损伤肱骨肌管内桡神经，导致“垂腕、垂指”及虎口区（第1、2掌骨间隙背面）感觉障碍（肱三头肌支多在入管前发出，故中下段骨折常仍能伸肘）。`,
        source: `《局部解剖学（第10版）.pdf》第七章（肩胛区、臂后区与图7-35）；《5.上肢后面.pptx》；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `upper-4`,
        region: `upper`,
        title: `前臂后区：骨间后血管神经束与后群肌`,
        en: `Posterior Forearm & Posterior Interosseous Nerve`,
        terms: [
          `骨间后神经 Posterior interosseous n.`,
          `旋后肌 Supinator`,
          `骨间后动脉 Posterior interosseous a.`,
          `前臂后群肌（10块，浅深两层）`,
          `尺神经 Ulnar n.`
        ],
        l1: `肘部两侧最突出骨性标志为肱骨内、外上髁，外上髁下方可扪及桡骨头；后区最显著隆起为尺骨鹰嘴；内上髁后方尺神经沟内可触及尺神经。`,
        l2: `按本课教材，前臂肌后群共10块（未计肘肌）。浅层5块（桡侧腕长伸肌、桡侧腕短伸肌、指伸肌、小指伸肌、尺侧腕伸肌），深层5块（旋后肌、拇长展肌、拇短伸肌、拇长伸肌、示指伸肌）。`,
        l3: `骨间后血管神经束下行于前臂后群浅、深两层肌肉之间。腕后区深筋膜增厚形成伸肌支持带（腕背侧韧带）。`,
        l4: `桡神经深支穿旋后肌（旋后肌管/Frohse弓）延续为骨间后神经，支配前臂后群除浅层外侧组外的肌；桡骨颈/头骨折或旋后肌卡压可致“垂指而不垂腕”（因桡侧腕长伸肌由桡神经主干/穿旋后肌前支配）。`,
        source: `《3.上肢后面-韦玉兵.pdf》；《5.上肢后面.pptx》；《局部解剖学（第10版）.pdf》第240页（印刷页221），第七章前臂后区`
      },
      {
        id: `upper-5`,
        region: `upper`,
        title: `腕后区（鼻烟窝与伸肌腱鞘）及手掌层次`,
        en: `Anatomical Snuffbox, Extensor Retinaculum & Palm`,
        terms: [
          `解剖学鼻烟窝 Anatomical snuffbox`,
          `伸肌支持带 Extensor retinaculum`,
          `腕管 Carpal tunnel`,
          `手掌正中神经返支 Recurrent branch of median n.`,
          `掌浅弓与掌深弓`
        ],
        l1: `伸腕伸拇时腕背外侧凹陷为解剖学鼻烟窝，窝底骨性结构主要为手舟骨和大多角骨（手舟骨骨折时鼻烟窝压痛明显）。手掌鱼际肌近侧“安全区”外侧需保护正中神经返支。`,
        l2: `伸肌支持带深面分6个骨纤维管，由外向内（桡→尺）依次通过：①拇长展肌和拇短伸肌腱；②桡侧腕长与腕短伸肌腱；③拇长伸肌腱；④指伸肌与示指伸肌腱；⑤小指伸肌腱；⑥尺侧腕伸肌腱。`,
        l3: `腕管由屈肌支持带与腕骨沟围成，内有9条肌腱（拇长屈肌腱+4指浅屈肌腱+4指深屈肌腱）及正中神经；尺神经与尺动脉经屈肌支持带浅面的腕尺侧管（Guyon管）入掌。`,
        l4: `鼻烟窝边界与内容：桡侧界为拇长展肌腱与拇短伸肌腱，尺侧界为拇长伸肌腱，浅面有头静脉起始支及桡神经浅支，窝底有桡动脉穿行至第1骨间背侧肌。手掌层次注意掌腱膜 → 掌浅弓（主要尺动脉终支构成）→ 正中/尺神经分支 → 屈肌腱与腱鞘 → 掌深弓（主要桡动脉终支构成）。`,
        source: `《3.上肢后面-韦玉兵.pdf》；《4.手掌.pptx》；《局部解剖学（第10版）.pdf》第七章；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `upper-6`,
        region: `upper`,
        title: `肘窝的界与内容物`,
        en: `Boundaries and Contents of the Cubital Fossa`,
        terms: [
          `肘窝 Cubital fossa`,
          `肱桡肌 Brachioradialis`,
          `旋前圆肌 Pronator teres`,
          `肱二头肌腱膜 Bicipital aponeurosis`,
          `肱动脉 Brachial a.`
        ],
        l1: `在标本正面先找肱骨内、外上髁，再辨认中部的肱二头肌腱。`,
        l2: `上界为肱骨内、外上髁连线，内侧界为旋前圆肌，外侧界为肱桡肌。底部主要是肱肌与旋后肌。`,
        l3: `肱二头肌腱膜在肱动脉和正中神经浅面，肘正中静脉位于浅筋膜。尺神经在内上髁后方的尺神经沟区域经过。`,
        l4: `由内向外可依次辨认正中神经、肱动脉、肱二头肌腱及桡神经。肱动脉常在肘窝附近分为桡动脉和尺动脉。`,
        source: `《局部解剖学（第10版）》第七章 上肢；《上肢中文》PDF第51–54页`
      },
      {
        id: `upper-7`,
        region: `upper`,
        title: `腕管与尺神经管`,
        en: `Carpal Tunnel and Ulnar Canal`,
        terms: [
          `腕管 Carpal tunnel`,
          `屈肌支持带 Flexor retinaculum`,
          `正中神经 Median n.`,
          `尺神经管 Guyon canal`,
          `桡侧腕屈肌 Flexor carpi radialis`
        ],
        l1: `掌侧辨认腕骨沟和覆盖其上的屈肌支持带。豆状骨可用于定位尺侧的尺神经管。`,
        l2: `腕管内为正中神经及九条屈肌腱，包括四条指浅屈肌腱、四条指深屈肌腱和一条拇长屈肌腱。`,
        l3: `桡侧腕屈肌腱走独立的纤维骨性管。尺神经与尺血管走腕掌侧的尺神经管。`,
        l4: `正中神经掌皮支通常走在屈肌支持带浅面。标本辨认可利用该层次区分掌皮支与进入腕管的神经主干。`,
        source: `《局部解剖学（第10版）》第七章 上肢；《上肢中文》PDF第85–93页`
      },

      // LOWER LIMB (5)
      {
        id: `lower-1`,
        region: `lower`,
        title: `下肢体表标志、浅静脉与隐静脉裂孔`,
        en: `Lower Limb Landmarks, Great Saphenous Vein & Saphenous Opening`,
        terms: [
          `大隐静脉 Great saphenous v.`,
          `小隐静脉 Small saphenous v.`,
          `隐静脉裂孔 Saphenous opening`,
          `髂前上棘 ASIS`,
          `股骨大转子 Greater trochanter`
        ],
        l1: `臀部与股部标志：髂前上棘、髂结节（髂前上棘后上方5cm）、大转子（髂结节下方10cm）、坐骨结节、耻骨结节。膝部标志：髌骨、髌韧带、胫骨粗隆、股/胫骨内外侧髁、腓骨头（后外方，腓总神经绕腓骨颈）。`,
        l2: `大隐静脉起自足背静脉弓内侧端，经内踝前方约1cm上行，沿小腿及大腿内侧（膝关节内侧即股骨内上髁后方）上行至腹股沟韧带中内1/3交界下方，穿隐静脉裂孔（筛筋膜）注入股静脉。`,
        l3: `隐静脉裂孔外侧缘锐利呈镰状称为镰状缘 Falciform margin，裂孔表面被筛筋膜覆盖；其深面紧邻股鞘与股环。`,
        l4: `大隐静脉注入股静脉前接纳5条属支：旋髂浅静脉、腹壁浅静脉、阴部外静脉、股内侧浅静脉和股外侧浅静脉（高位结扎剥脱术需全部结扎以防复发）。小隐静脉经外踝后方伴腓肠神经上行穿腘筋膜注入腘静脉。`,
        source: `《下肢中文.pdf》；《局部解剖学（第10版）.pdf》第八章下肢概述；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `lower-2`,
        region: `lower`,
        title: `肌腔隙、血管腔隙、股三角与股鞘`,
        en: `Lacunae, Femoral Triangle & Femoral Sheath`,
        terms: [
          `肌腔隙 Lacuna musculorum`,
          `血管腔隙 Lacuna vasorum`,
          `股三角 Femoral triangle`,
          `股鞘 Femoral sheath`,
          `股环与股管 Femoral ring & canal`
        ],
        l1: `腹股沟韧带下方至髋骨前缘之间的间隙被髂耻弓 Iliopectineal arch 分为外侧的肌腔隙与内侧的血管腔隙。股三角位于股前内侧区上1/3，底朝上、尖朝下续收肌管（Hunter管）。`,
        l2: `股三角三界：上界腹股沟韧带，外侧界缝匠肌内侧缘，内侧界长收肌内侧缘；前壁阔筋膜，后壁髂腰肌、耻骨肌和长收肌。内容物由外向内依次为：股神经 Femoral n. → 股动脉 Femoral a. → 股静脉 Femoral v. → 股管/淋巴管（口诀：NAVEL）。`,
        l3: `股鞘由腹横筋膜（前壁）和髂筋膜（后壁）向下延续包绕股动静脉而成，内部分隔为3格：外侧格含股动脉、中间格含股静脉、内侧格为盲端向下的股管（上口为股环，女性骨盆较宽故股疝多见）。`,
        l4: `肌腔隙内含髂腰肌、股神经及股外侧皮神经（位于腹股沟韧带内侧端外侧易卡压致感觉异常性股痛）；血管腔隙内含股鞘（股动静脉、股管）和生殖股神经股支。收肌管内通过股动脉、股静脉、隐神经及股内侧肌神经。`,
        source: `《局部解剖学（第10版）.pdf》第八章下肢；《15.局部解剖学习题集-全书签.pdf》待核对；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `lower-3`,
        region: `lower`,
        title: `臀部梨状肌上、下孔及坐骨神经`,
        en: `Gluteal Region, Piriformis Foramina & Sciatic Nerve`,
        terms: [
          `梨状肌上孔 Suprapiriform foramen`,
          `梨状肌下孔 Infrapiriform foramen`,
          `坐骨神经 Sciatic n.`,
          `阴部神经 Pudendal n.`,
          `臀上动脉 Superior gluteal a.`
        ],
        l1: `臀部上界髂嵴，下界臀沟；体表标志有髂后上棘、坐骨结节与股骨大转子。臀肌分三层：浅层臀大肌、中层臀中肌与梨状肌、深层臀小肌等。臀大肌外上1/4象限为肌肉注射安全区。`,
        l2: `梨状肌起自骶骨前面穿坐骨大孔止于大转子，将其分为上、下两孔。梨状肌上孔穿行结构（外→内）：臀上神经、臀上动脉、臀上静脉（无内侧神经）。`,
        l3: `梨状肌下孔穿行结构（外→内依次为）：坐骨神经 → 股后皮神经 → 臀下神经 → 臀下动静脉 → 阴部内动静脉 → 阴部神经（口诀：“坐股后、臀下、阴部内血管神经”）。`,
        l4: `阴部神经与阴部内血管出梨状肌下孔后，绕坐骨棘后面经坐骨小孔进入坐骨直肠窝（属非考区盆会阴结构，仅记绕行路径）。坐骨神经出下孔后经大转子与坐骨结节中点深面下行至股后区，通常在腘窝上角分为胫神经与腓总神经。`,
        source: `《6.臀部及股后区.pptx》；《局部解剖学（第10版）.pdf》第八章；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `lower-4`,
        region: `lower`,
        title: `腘窝、小腿骨筋膜鞘、腓总神经与踝管`,
        en: `Popliteal Fossa, Crural Compartments & Tarsal Tunnel`,
        terms: [
          `腘窝 Popliteal fossa`,
          `腓总神经 Common fibular n.`,
          `胫神经 Tibial n.`,
          `胫后动脉 Posterior tibial a.`,
          `屈肌支持带（踝管）Tarsal tunnel`
        ],
        l1: `腘窝呈菱形：上外界股二头肌腱，上内界半腱/半膜肌，下内外界腓肠肌内外侧头。内容物由浅入深依次为：胫神经（最浅）→ 腘静脉 → 腘动脉（最深，紧贴关节囊）。`,
        l2: `小腿深筋膜与骨间膜等围成前、外、后三个骨筋膜鞘。后鞘分浅深两鞘：浅鞘容纳小腿三头肌（跟腱）；深鞘由外向内依次容纳拇长屈肌、胫骨后肌、趾长屈肌。`,
        l3: `在内踝后上方，趾长屈肌腱越过胫骨后肌腱浅面行向外侧；内踝后方由屈肌支持带与跟骨内侧面围成踝管，经踝管进入足底的结构由前向后依次为：胫骨后肌腱 → 趾长屈肌腱 → 胫后动静脉及胫神经 → 拇长屈肌腱（“汤姆看医生：T-D-VAN-H”）。`,
        l4: `胫神经伴胫后血管行于小腿后群浅深肌之间；腓总神经沿股二头肌腱内侧缘下行绕腓骨颈（极易骨折受损，致足下垂、不能外翻即“马蹄内翻足”与小腿外侧/足背感觉障碍），分为腓浅神经（外侧鞘，支配腓骨长短肌）和腓深神经（前鞘，伴胫前动脉，支配小腿前群肌及第1趾蹼皮肤）。`,
        source: `《局部解剖学（第10版）.pdf》第八章小腿后区与踝部（图8-22）；《下肢中文.pdf》；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `lower-5`,
        region: `lower`,
        title: `收肌管及股血管、隐神经的去向`,
        en: `Adductor Canal and the Course of Femoral Vessels`,
        terms: [
          `收肌管 Adductor canal`,
          `股内侧肌 Vastus medialis`,
          `收肌腱裂孔 Adductor hiatus`,
          `腘动脉 Popliteal a.`,
          `隐神经 Saphenous n.`
        ],
        l1: `收肌管在大腿中段内侧，位于缝匠肌深面，向上与股三角尖相续。`,
        l2: `前方为缝匠肌深面的腱膜，前外侧为股内侧肌，后内侧为长收肌及大收肌。管内可见股血管和隐神经。`,
        l3: `远端沿股血管到大收肌腱的收肌腱裂孔，连通收肌管与腘窝。`,
        l4: `股血管经收肌腱裂孔延续为腘动、静脉。隐神经从管前壁穿出，向膝与小腿内侧走行。`,
        source: `《局部解剖学（第10版）》第八章 下肢；《下肢中文》PDF第30–36、68页`
      }
    ];

    // ==================== 2. SCHEMATICS (INTERACTIVE SVG PER REGION) ====================
    const SCHEMATICS = {
      neck: {
        title: `颈部筋膜与颈动脉鞘断面示意（平 C6 水平）`,
        chip: `颈部 Neck`,
        svg: `
          <svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="颈部筋膜与颈动脉鞘断面示意图">
            <rect x="8" y="8" width="404" height="244" rx="12" fill="var(--background)" stroke="var(--outline-variant)" stroke-width="1.5"/>
            <!-- Investing fascia ring -->
            <ellipse cx="210" cy="132" rx="170" ry="102" fill="var(--surface-container-low)" stroke="var(--primary)" stroke-width="2.5"/>
            <!-- SCM muscles -->
            <ellipse cx="95" cy="95" rx="34" ry="16" transform="rotate(-24 95 95)" fill="var(--surface-container-high)" stroke="var(--outline)" stroke-width="1.5"/>
            <ellipse cx="325" cy="95" rx="34" ry="16" transform="rotate(24 325 95)" fill="var(--surface-container-high)" stroke="var(--outline)" stroke-width="1.5"/>
            <!-- Pretracheal fascia & visceral compartment -->
            <ellipse cx="210" cy="92" rx="58" ry="38" fill="var(--primary-container)" stroke="var(--primary)" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="210" cy="84" r="16" fill="var(--background)" stroke="var(--on-surface)" stroke-width="2"/>
            <ellipse cx="210" cy="115" rx="18" ry="9" fill="var(--background)" stroke="var(--on-surface)" stroke-width="1.5"/>
            <!-- Prevertebral fascia & vertebra -->
            <rect x="150" y="142" width="120" height="72" rx="18" fill="var(--surface-container)" stroke="var(--tertiary)" stroke-width="2"/>
            <circle cx="210" cy="178" r="24" fill="var(--background)" stroke="var(--on-surface)" stroke-width="2"/>
            <!-- Carotid Sheath (Left/Right) -->
            <ellipse cx="122" cy="126" rx="28" ry="22" fill="var(--ok-tint)" stroke="var(--tertiary)" stroke-width="2.5"/>
            <circle cx="112" cy="122" r="9" fill="var(--primary)" opacity="0.85"/>
            <circle cx="131" cy="122" r="8" fill="var(--error)" opacity="0.85"/>
            <circle cx="121" cy="137" r="4.5" fill="var(--warning)"/>
            <ellipse cx="298" cy="126" rx="28" ry="22" fill="var(--ok-tint)" stroke="var(--tertiary)" stroke-width="2.5"/>
            <circle cx="308" cy="122" r="9" fill="var(--primary)" opacity="0.85"/>
            <circle cx="289" cy="122" r="8" fill="var(--error)" opacity="0.85"/>
            <circle cx="299" cy="137" r="4.5" fill="var(--warning)"/>
            <!-- Labels -->
            <text x="210" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--on-primary-container)">前方 Anterior · 封套筋膜 Investing fascia</text>
            <text x="210" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--on-surface)">气管</text>
            <text x="210" y="119" text-anchor="middle" font-size="9" fill="var(--on-surface)">食管</text>
            <text x="95" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="var(--on-surface)">SCM</text>
            <text x="325" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="var(--on-surface)">SCM</text>
            <text x="122" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="var(--secondary)">颈动脉鞘</text>
            <text x="210" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="var(--on-surface)">C6 椎体</text>
            <text x="210" y="242" text-anchor="middle" font-size="10" fill="var(--on-surface-variant)">红: 颈总动脉 · 蓝: 颈内静脉 · 黄: 迷走神经</text>
          </svg>
        `,
        hotspots: [
          { name: `封套筋膜 Investing fascia`, desc: `颈深筋膜浅层，包绕胸锁乳突肌(SCM)和斜方肌、腮腺及下颌下腺，在胸骨柄上方分为两层形成胸骨上间隙（内含颈静脉弓）。出处：《8.颈前区、胸锁乳突肌区-韦玉兵.pdf》。` },
          { name: `气管前筋膜 Pretracheal fascia`, desc: `包绕甲状腺形成甲状腺假被膜；与颈深筋膜浅层之间为气管前间隙，向下直通上纵隔。出处：《局部解剖学（第10版）.pdf》第二章。` },
          { name: `颈动脉鞘 Carotid sheath`, desc: `下部：颈内静脉居前外侧，颈总动脉居后内侧，迷走神经居二者之间后方。鞘内侧有喉返神经、气管和食管，后方隔椎前筋膜有颈交感干。出处：《局部解剖学（第10版）.pdf》第二章。` },
          { name: `椎前筋膜 Prevertebral fascia`, desc: `覆盖椎前肌、斜角肌、膈神经、臂丛及锁骨下动脉并向下外延续为腋鞘；前方为咽后间隙（通后纵隔）。出处：《局部解剖学（第10版）.pdf》第二章。` }
        ]
      },
      thorax: {
        title: `纵隔左侧面观（动脉侧）肺根与毗邻`,
        chip: `胸部 Thorax`,
        svg: `
          <svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="纵隔左侧面观示意图">
            <rect x="8" y="8" width="404" height="244" rx="12" fill="var(--background)" stroke="var(--outline-variant)" stroke-width="1.5"/>
            <!-- Aortic arch & descending thoracic aorta -->
            <path d="M 180 120 C 180 55, 270 50, 275 110 L 275 232" fill="none" stroke="var(--error)" stroke-width="16" stroke-linecap="round" opacity="0.75"/>
            <!-- Left common carotid & left subclavian -->
            <line x1="215" y1="68" x2="210" y2="24" stroke="var(--error)" stroke-width="8" stroke-linecap="round" opacity="0.75"/>
            <line x1="242" y1="68" x2="248" y2="24" stroke="var(--error)" stroke-width="9" stroke-linecap="round" opacity="0.75"/>
            <!-- Esophagus behind -->
            <rect x="295" y="28" width="18" height="205" rx="6" fill="var(--surface-container-high)" stroke="var(--outline)" stroke-width="1.5"/>
            <!-- Heart / Pericardium -->
            <ellipse cx="148" cy="178" rx="62" ry="48" fill="var(--primary-container)" stroke="var(--primary)" stroke-width="2"/>
            <!-- Left Lung Root -->
            <ellipse cx="205" cy="128" rx="44" ry="30" fill="var(--ok-tint)" stroke="var(--tertiary)" stroke-width="2.5"/>
            <!-- Phrenic nerve (anterior to root) -->
            <path d="M 192 26 Q 158 105 152 232" fill="none" stroke="var(--warning)" stroke-width="3"/>
            <!-- Vagus nerve (posterior to root) -->
            <path d="M 225 26 Q 245 95 256 232" fill="none" stroke="var(--data-4)" stroke-width="3"/>
            <!-- Left recurrent laryngeal hook -->
            <path d="M 228 84 C 215 95, 228 100, 238 68" fill="none" stroke="var(--data-4)" stroke-width="2.2" stroke-dasharray="3 2"/>
            <text x="68" y="32" font-size="11" font-weight="700" fill="var(--on-surface)">前 Anterior</text>
            <text x="355" y="32" font-size="11" font-weight="700" fill="var(--on-surface)">后 Posterior</text>
            <text x="205" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--secondary)">左肺根 (A-B-V)</text>
            <text x="148" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--on-primary-container)">心包隆凸</text>
            <text x="122" y="110" font-size="10" font-weight="700" fill="var(--on-surface)">左膈N(前)</text>
            <text x="260" y="148" font-size="10" font-weight="700" fill="var(--on-surface)">左迷走N(后)</text>
            <text x="330" y="132" font-size="10" fill="var(--on-surface-variant)">食管</text>
            <text x="210" y="246" text-anchor="middle" font-size="10" fill="var(--on-surface-variant)">肺根自上而下: 动脉在上(A)-支气管居中(B)-下肺静脉(V)</text>
          </svg>
        `,
        hotspots: [
          { name: `左肺根 Left root of lung`, desc: `自上而下依次为左肺动脉(A)、左主支气管(B)、左下肺静脉(V)；自前向后依次为左上肺静脉(V)、左肺动脉(A)、左主支气管(B)。出处：《局部解剖学（第10版）.pdf》第三章（图3-17）。` },
          { name: `左膈神经与左迷走神经`, desc: `记忆口诀“前膈后迷”：左膈神经伴心包膈血管经肺根前方；左迷走神经经主动脉弓左前方至肺根后方，在弓下发出左喉返神经绕动脉韧带。出处：《局部解剖学（第10版）.pdf》图3-17。` },
          { name: `食管上三角与下三角`, desc: `食管上三角（左锁骨下动脉、脊柱、主动脉弓）内有胸导管和食管上段；食管下三角（心包、胸主动脉、膈）内有食管下段。出处：《局部解剖学（第10版）.pdf》第三章。` }
        ]
      },
      abdomen: {
        title: `肝十二指肠韧带与胆囊三角（Calot三角）示意`,
        chip: `腹部 Abdomen`,
        svg: `
          <svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="肝十二指肠韧带与胆囊三角示意图">
            <rect x="8" y="8" width="404" height="244" rx="12" fill="var(--background)" stroke="var(--outline-variant)" stroke-width="1.5"/>
            <!-- Liver inferior margin -->
            <path d="M 30 50 Q 210 25 380 55 L 380 28 L 30 28 Z" fill="var(--warn-tint)" stroke="var(--warning)" stroke-width="2"/>
            <text x="210" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--on-surface)">肝脏面 Inferior surface of liver</text>
            <!-- Gallbladder -->
            <ellipse cx="105" cy="112" rx="34" ry="20" transform="rotate(-25 105 112)" fill="var(--ok-tint)" stroke="var(--tertiary)" stroke-width="2"/>
            <text x="98" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="var(--secondary)">胆囊</text>
            <!-- Cystic duct & Common hepatic duct & CBD -->
            <path d="M 134 102 Q 175 102 205 130" fill="none" stroke="var(--tertiary)" stroke-width="6" stroke-linecap="round"/>
            <line x1="205" y1="54" x2="205" y2="215" stroke="var(--tertiary)" stroke-width="7" stroke-linecap="round"/>
            <!-- Proper hepatic artery (left) -->
            <path d="M 248 215 L 248 92 Q 248 70 220 55" fill="none" stroke="var(--error)" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
            <!-- Cystic artery crossing Calot triangle -->
            <path d="M 248 82 Q 190 78 145 96" fill="none" stroke="var(--error)" stroke-width="3.5" stroke-dasharray="4 2"/>
            <!-- Portal vein behind -->
            <line x1="227" y1="62" x2="227" y2="225" stroke="var(--primary)" stroke-width="14" stroke-linecap="round" opacity="0.38"/>
            <!-- Calot triangle highlight -->
            <polygon points="150,100 202,56 202,126" fill="var(--warning)" opacity="0.22" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="3 2"/>
            <!-- Labels -->
            <text x="180" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--on-surface)">Calot三角</text>
            <text x="155" y="165" text-anchor="end" font-size="10" font-weight="700" fill="var(--secondary)">右前: 胆总管</text>
            <text x="264" y="165" font-size="10" font-weight="700" fill="var(--error)">左前: 肝固有动脉</text>
            <text x="230" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="var(--on-primary-container)">后方: 粗大肝门静脉 · 网膜孔前界即此韧带</text>
          </svg>
        `,
        hotspots: [
          { name: `肝十二指肠韧带三结构`, desc: `右侧为胆总管，左侧为肝固有动脉，二者后方为肝门静脉。它是网膜孔的前界，后界为下腔静脉。出处：《局部解剖学（第10版）.pdf》第四章。` },
          { name: `胆囊三角 Calot triangle`, desc: `由胆囊管、肝总管和肝脏面共同围成，内有胆囊动脉（多起自肝右动脉）通过，是胆囊切除术寻找并结扎胆囊动脉的核心定位区。出处：《局部解剖学（第10版）.pdf》第四章。` }
        ]
      },
      upper: {
        title: `肩胛后区三边孔、四边孔与肱骨肌管`,
        chip: `上肢 Upper Limb`,
        svg: `
          <svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三边孔、四边孔与肱骨肌管示意图">
            <rect x="8" y="8" width="404" height="244" rx="12" fill="var(--background)" stroke="var(--outline-variant)" stroke-width="1.5"/>
            <!-- Humerus shaft (lateral) -->
            <rect x="296" y="25" width="32" height="215" rx="12" fill="var(--surface-container-high)" stroke="var(--outline)" stroke-width="2"/>
            <text x="312" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="var(--on-surface)" transform="rotate(-90 312 142)">肱骨外科颈与骨干</text>
            <!-- Teres minor (superior) -->
            <path d="M 55 72 L 296 62" stroke="var(--primary)" stroke-width="22" stroke-linecap="round" opacity="0.28"/>
            <text x="125" y="76" font-size="10" font-weight="700" fill="var(--on-primary-container)">小圆肌 Teres minor</text>
            <!-- Teres major (inferior) -->
            <path d="M 55 135 L 296 142" stroke="var(--tertiary)" stroke-width="24" stroke-linecap="round" opacity="0.28"/>
            <text x="115" y="139" font-size="10" font-weight="700" fill="var(--secondary)">大圆肌 Teres major</text>
            <!-- Long head of triceps (vertical crossing) -->
            <rect x="195" y="45" width="24" height="190" rx="8" fill="var(--surface-container)" stroke="var(--primary)" stroke-width="2"/>
            <text x="207" y="205" text-anchor="middle" font-size="9" font-weight="700" fill="var(--on-primary-container)" transform="rotate(-90 207 205)">肱三头肌长头</text>
            <!-- Triangular space (medial) -->
            <circle cx="155" cy="103" r="14" fill="var(--warn-tint)" stroke="var(--warning)" stroke-width="2"/>
            <text x="155" y="107" text-anchor="middle" font-size="9" font-weight="700" fill="var(--on-surface)">三边孔</text>
            <!-- Quadrangular space (lateral) -->
            <rect x="234" y="88" width="46" height="32" rx="6" fill="var(--error-tint)" stroke="var(--error)" stroke-width="2"/>
            <text x="257" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="var(--error)">四边孔</text>
            <!-- Radial nerve in humeral canal below -->
            <path d="M 225 162 Q 280 185 338 220" fill="none" stroke="var(--warning)" stroke-width="4" stroke-dasharray="5 3"/>
            <text x="295" y="246" text-anchor="middle" font-size="10" font-weight="700" fill="var(--on-surface)">肱骨肌管(桡神经+肱深动脉)</text>
          </svg>
        `,
        hotspots: [
          { name: `三边孔 Triangular space`, desc: `位于肱三头肌长头内侧，小圆肌与大圆肌之间，内有旋肩胛动脉穿出。出处：《局部解剖学（第10版）.pdf》第七章。` },
          { name: `四边孔 Quadrangular space`, desc: `位于肱三头肌长头与肱骨外科颈之间，内有腋神经与旋肱后动脉穿出；肱骨外科颈骨折易伤腋神经致“方肩”畸形。出处：《局部解剖学（第10版）.pdf》第七章。` },
          { name: `肱骨肌管 Humeral muscular canal`, desc: `大圆肌下缘以下，桡神经伴肱深动脉斜向外下穿行，紧贴肱骨中段骨面，故肱骨干中下段骨折易致垂腕、垂指及虎口区麻木。出处：《局部解剖学（第10版）.pdf》图7-35。` }
        ]
      },
      lower: {
        title: `腹股沟韧带下：肌腔隙、血管腔隙与股鞘排列`,
        chip: `下肢 Lower Limb`,
        svg: `
          <svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="肌腔隙与血管腔隙示意图">
            <rect x="8" y="8" width="404" height="244" rx="12" fill="var(--background)" stroke="var(--outline-variant)" stroke-width="1.5"/>
            <!-- Inguinal ligament -->
            <line x1="42" y1="62" x2="375" y2="128" stroke="var(--on-surface)" stroke-width="8" stroke-linecap="round"/>
            <text x="210" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--on-surface)">腹股沟韧带 Inguinal ligament (外上→内下)</text>
            <!-- Hip bone anterior border -->
            <path d="M 42 62 Q 110 155 215 170 Q 315 178 375 128" fill="var(--surface-container-low)" stroke="var(--outline)" stroke-width="3"/>
            <!-- Iliopectineal arch divider -->
            <line x1="188" y1="91" x2="188" y2="167" stroke="var(--primary)" stroke-width="5"/>
            <text x="188" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--on-primary-container)">髂耻弓</text>
            <!-- Lacuna musculorum (Lateral) -->
            <ellipse cx="115" cy="118" rx="46" ry="26" fill="var(--warn-tint)" stroke="var(--warning)" stroke-width="2"/>
            <text x="115" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--on-surface)">肌腔隙</text>
            <text x="115" y="128" text-anchor="middle" font-size="9" fill="var(--on-surface-variant)">髂腰肌 · 股神经</text>
            <!-- Lacuna vasorum (Medial) - Femoral sheath 3 compartments -->
            <rect x="208" y="102" width="132" height="50" rx="8" fill="var(--primary-container)" stroke="var(--primary)" stroke-width="2"/>
            <line x1="252" y1="102" x2="252" y2="152" stroke="var(--primary)" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="296" y1="102" x2="296" y2="152" stroke="var(--primary)" stroke-width="1.5" stroke-dasharray="3 2"/>
            <circle cx="230" cy="126" r="11" fill="var(--error)" opacity="0.8"/>
            <text x="230" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="var(--on-error)">A</text>
            <circle cx="274" cy="126" r="12" fill="var(--primary)" opacity="0.85"/>
            <text x="274" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="var(--on-primary)">V</text>
            <circle cx="318" cy="126" r="10" fill="var(--ok-tint)" stroke="var(--tertiary)" stroke-width="1.5"/>
            <text x="318" y="130" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--secondary)">股管</text>
            <text x="274" y="218" text-anchor="middle" font-size="10" fill="var(--on-surface-variant)">自外向内(NAVEL): 股N(肌腔隙) → 股A → 股V → 股管/股环(血管腔隙)</text>
          </svg>
        `,
        hotspots: [
          { name: `肌腔隙 Lacuna musculorum`, desc: `外侧界髂骨，内侧界髂耻弓，前界腹股沟韧带。内有髂腰肌、股神经和股外侧皮神经通过。出处：《局部解剖学（第10版）.pdf》第八章。` },
          { name: `血管腔隙 Lacuna vasorum`, desc: `外侧界髂耻弓，内侧界腔隙韧带（陷窝韧带），后界耻骨梳韧带。内有股鞘（股动脉、股静脉、股管）和生殖股神经股支。出处：《局部解剖学（第10版）.pdf》第八章。` },
          { name: `股环与股疝 Femoral hernia`, desc: `股环前为腹股沟韧带、后为耻骨梳韧带、内为腔隙韧带、外为股静脉。腹压增高时腹腔内容物可经股环入股管从卵圆窝突出。出处：《局部解剖学（第10版）.pdf》第八章。` }
        ]
      }
    };

    // ==================== 3. DIFFERENTIAL COMPARISON MATRICES (7 HIGH-YIELD) ====================
    const COMPARISONS = [
      {
        id: `cmp-1`,
        region: `lower`,
        title: `肌腔隙 vs 血管腔隙（Lacuna musculorum vs Lacuna vasorum）`,
        headers: [`比较维度`, `肌腔隙 Lacuna musculorum`, `血管腔隙 Lacuna vasorum`],
        rows: [
          [`所在位置`, `髂耻弓外侧（腹股沟韧带外侧份深面）`, `髂耻弓内侧（腹股沟韧带内侧份深面）`],
          [`围成边界`, `前：腹股沟韧带；后外：髂骨；内：髂耻弓`, `前：腹股沟韧带；后：耻骨梳韧带；内：腔隙韧带；外：髂耻弓`],
          [`主要内容物`, `髂腰肌、股神经 Femoral n.、股外侧皮神经`, `股鞘（外侧格股动脉、中间格股静脉、内侧格股管/股环）、生殖股神经股支`],
          [`临床意义`, `髂腰肌脓肿或腰大肌血肿可压迫股神经；股外侧皮神经卡压致股外侧麻木`, `股动脉穿刺（中点下方）；股静脉穿刺（股动脉内侧）；股环薄弱易发生股疝（多见于女性）`]
        ],
        source: `《局部解剖学（第10版）.pdf》第八章下肢；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `cmp-2`,
        region: `upper`,
        title: `三边孔 vs 四边孔（Triangular space vs Quadrangular space）`,
        headers: [`比较维度`, `三边孔 Triangular space`, `四边孔 Quadrangular space`],
        rows: [
          [`内/外侧界`, `外侧界：肱三头肌长头`, `内侧界：肱三头肌长头；外侧界：肱骨外科颈`],
          [`上/下界`, `上界：小圆肌（前为肩胛下肌）；下界：大圆肌`, `上界：小圆肌（前为肩胛下肌）；下界：大圆肌`],
          [`穿行血管神经`, `旋肩胛动脉 Circumflex scapular a. 及伴行静脉`, `腋神经 Axillary n. + 旋肱后动脉 Posterior circumflex humeral a.`],
          [`损伤/临床考点`, `肩胛动脉网重要侧支循环通路`, `肱骨外科颈骨折/肩关节前脱位易损伤腋神经→三角肌萎缩“方肩”畸形及肩外侧皮肤感觉减退`]
        ],
        source: `《局部解剖学（第10版）.pdf》第七章上肢肩胛区；《5.上肢后面.pptx》；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `cmp-3`,
        region: `upper`,
        title: `上肢三大神经损伤对比：正中神经 vs 尺神经 vs 桡神经`,
        headers: [`鉴别项目`, `正中神经 Median n.`, `尺神经 Ulnar n.`, `桡神经 Radial n.`],
        rows: [
          [`常见损伤部位`, `肱骨髁上骨折、腕管综合征`, `肱骨内上髁骨折（尺神经沟）、腕尺管`, `肱骨干中下段骨折（肱骨肌管）、桡骨头骨折`],
          [`运动障碍与畸形`, `鱼际肌萎缩、不能对掌 → “猿手 Ape hand”`, `骨间肌与第3/4蚓状肌萎缩 → “爪形手 Claw hand”`, `前臂伸肌瘫痪 → “垂腕、垂指 Wrist drop”`],
          [`感觉障碍区`, `手掌桡侧3个半指掌面及中远节背面`, `手掌/手背尺侧1个半指（小指及环指尺侧半）`, `手背“虎口区”（第1、2掌骨间隙背面）`],
          [`特殊体征`, `示指、中指屈曲受限（枪形手/握拳障碍）`, `Froment征阳性（拇内收肌无力），夹纸试验阳性`, `不能主动伸腕、伸指及伸拇（中下段骨折仍可伸肘）`]
        ],
        source: `《局部解剖学（第10版）.pdf》第七章（图7-35）；《3.上肢后面-韦玉兵.pdf》；《4.手掌.pptx》；《局解问答题.docx》待核对`
      },
      {
        id: `cmp-4`,
        region: `thorax`,
        title: `纵隔左侧面观（动脉侧）vs 右侧面观（静脉侧）`,
        headers: [`以肺根为标志`, `纵隔左侧面观 (动脉侧)`, `纵隔右侧面观 (静脉侧)`],
        rows: [
          [`肺根前方`, `左膈神经 Phrenic n. + 心包膈血管、心包隆凸`, `右膈神经 Phrenic n. + 心包膈血管、心包隆凸`],
          [`肺根后方`, `左迷走神经 Vagus n.、胸主动脉、左交感干、内脏大神经`, `右迷走神经 Vagus n.、食管、奇静脉、右交感干、内脏大神经`],
          [`肺根上方`, `主动脉弓及其发出的左颈总动脉、左锁骨下动脉`, `奇静脉弓 Arch of azygos v.、上腔静脉、右头臂静脉、气管、食管`],
          [`肺根下方及排列`, `食管下三角；肺根自上而下 A-B-V`, `下腔静脉；肺根自上而下 B-A-B-V`]
        ],
        source: `《局部解剖学（第10版）.pdf》第三章胸部（图3-17、图3-18）；《13.胸腔.pptx》`
      },
      {
        id: `cmp-5`,
        region: `abdomen`,
        title: `腹股沟斜疝 vs 腹股沟直疝（解剖学鉴别）`,
        headers: [`比较项目`, `腹股沟斜疝 Indirect inguinal hernia`, `腹股沟直疝 Direct inguinal hernia`],
        rows: [
          [`突出部位`, `经腹股沟管深环 → 腹股沟管 → 浅环`, `经腹股沟三角（Hesselbach三角）直接向前突出`],
          [`与腹壁下动脉关系`, `位于腹壁下动脉 Inferior epigastric a. 的外侧`, `位于腹壁下动脉 Inferior epigastric a. 的内侧`],
          [`与精索被膜关系`, `疝囊在精索前外方，被提睾肌包裹（可入阴囊）`, `疝囊在精索后内方，不经深环，极少进入阴囊`],
          [`回纳后按压深环`, `按压深环（中点上方1.5cm），疝块不再突出`, `按压深环后，疝块仍可从内侧直接突出`]
        ],
        source: `《8.腹壁.pptx》；《局部解剖学（第10版）.pdf》第四章腹壁；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `cmp-6`,
        region: `neck`,
        title: `颈部筋膜间隙及其向下交通路径`,
        headers: [`筋膜间隙`, `主要围成边界`, `内容物与临床扩散路径`],
        rows: [
          [`胸骨上间隙 Suprasternal space`, `封套筋膜在胸骨柄上方分为两层附着于前后缘`, `内含颈静脉弓、胸锁乳突肌胸骨头及淋巴结`],
          [`气管前间隙 Pretracheal space`, `气管前筋膜与气管颈部之间`, `含甲状腺最下动脉、奇静脉丛、小儿胸腺；向下直接通上纵隔`],
          [`咽后间隙 Retropharyngeal space`, `颊咽筋膜（脏层）与椎前筋膜之间`, `仅含疏松结缔组织；感染向下扩散至后纵隔`],
          [`椎前间隙 Prevertebral space`, `椎前筋膜与颈椎体/椎前肌之间`, `颈椎结核寒性脓肿可破入咽后间隙，或沿锁骨下血管及腋鞘扩散至腋窝`]
        ],
        source: `《8.颈前区、胸锁乳突肌区-韦玉兵.pdf》；《局部解剖学（第10版）.pdf》第二章`
      },
      {
        id: `cmp-7`,
        region: `lower`,
        title: `小腿三大骨筋膜鞘神经血管与损伤对比`,
        headers: [`比较项目`, `前骨筋膜鞘（腓深N）`, `外侧骨筋膜鞘（腓浅N）`, `后骨筋膜鞘（胫神经）`],
        rows: [
          [`血管神经束`, `胫前动静脉 + 腓深神经 Deep fibular n.`, `腓浅神经 Superficial fibular n.（营养靠腓动脉穿支）`, `胫后动静脉、腓动脉 + 胫神经 Tibial n.`],
          [`支配肌群功能`, `足背伸（背屈）与伸趾`, `足外翻（腓骨长、短肌）`, `足跖屈与屈趾、足内翻`],
          [`皮肤感觉区`, `第1、2趾相对缘（第1趾蹼）背面皮肤`, `小腿外侧及足背大部分皮肤`, `小腿后方及足底皮肤`],
          [`损伤典型表现`, `“垂足”不能背伸（跨阈步态）`, `足不能外翻（呈内翻位）`, `“钩状足”不能跖屈、不能踮脚站立`]
        ],
        source: `《局部解剖学（第10版）.pdf》第八章下肢；《下肢中文.pdf》；《奈特图谱_03.pdf》待核对`
      }
    ];

    // ==================== 4. SPECIMEN LAB STATIONS (12 STATIONS) ====================
    const STATIONS = [
      {
        id: `st-01`,
        region: `neck`,
        title: `第 01 站 · 颈部手术与甲状旁腺区`,
        orientation: `正面观（已切开舌骨下肌群，将甲状腺左侧叶向内前方牵拉暴露其后外侧沟）`,
        clues: [
          `该神经纵行于气管食管沟 Tracheoesophageal groove 内`,
          `在甲状腺侧叶下极深面，与一条来自锁骨下动脉甲状颈干的动脉分支呈直角或锐角交叉`,
          `最终在环甲关节后方穿入喉内`
        ],
        pinLabel: `解剖针定位：气管食管沟内与甲状腺下动脉交叉之白色神经束`,
        diagramType: `neck-rln`,
        options: [
          `喉返神经 Recurrent laryngeal nerve`,
          `喉上神经外支 External branch of superior laryngeal nerve`,
          `迷走神经主干 Vagus nerve trunk`,
          `颈交感干 Cervical sympathetic trunk`
        ],
        answerIndex: 0,
        answerBilingual: `喉返神经 Recurrent laryngeal nerve`,
        basis: `位于气管与食管之间的沟内，紧贴甲状腺侧叶背侧上行入喉，与甲状腺下动脉交叉是术中辨认和保护的核心标志。`,
        traps: `容易与“喉上神经外支”（行于甲状腺上极附近伴甲状腺上动脉下行）及“颈交感干”（位于椎前筋膜深面、颈动脉鞘后方脊柱旁）混淆。`,
        source: `《局部解剖学（第10版）.pdf》第二章颈前区甲状腺毗邻；《12.甲状腺及颈根部.pptx》；《解剖实物图.pdf》待核对`
      },
      {
        id: `st-02`,
        region: `neck`,
        title: `第 02 站 · 胸锁乳突肌深面血管神经鞘`,
        orientation: `颈前外侧观（翻开胸锁乳突肌，暴露C5平面筋膜鞘并纵行剪开其前壁）`,
        clues: [
          `该结构居鞘内后外侧或前外侧（在鞘下部位于前外侧，上部位于后外侧）`,
          `壁薄、管径粗大、呈暗蓝色，内侧伴行搏动性粗大动脉`,
          `二者之间的后方夹有一条粗大白色纵行神经`
        ],
        pinLabel: `解剖针定位：C6平面颈动脉鞘内位于最前外侧的粗大静脉`,
        diagramType: `neck-sheath`,
        options: [
          `颈外静脉 External jugular vein`,
          `颈内静脉 Internal jugular vein`,
          `锁骨下静脉 Subclavian vein`,
          `甲状腺下静脉 Inferior thyroid vein`
        ],
        answerIndex: 1,
        answerBilingual: `颈内静脉 Internal jugular vein`,
        basis: `颈动脉鞘下部结构排列为“前外侧颈内静脉、后内侧颈总动脉、二者之间后外方为迷走神经”；颈外静脉则位于浅筋膜内胸锁乳突肌表面，不在颈动脉鞘内。`,
        traps: `易与浅层的“颈外静脉”混淆——判断关键在于是否包绕在胸锁乳突肌深面的颈动脉鞘内且直接伴行颈总动脉。`,
        source: `《局部解剖学（第10版）.pdf》第二章颈动脉鞘及其内容；《8.颈前区、胸锁乳突肌区-韦玉兵.pdf》；《12.29局解实验考.pdf》待核对`
      },
      {
        id: `st-03`,
        region: `thorax`,
        title: `第 03 站 · 纵隔左侧面观（动脉侧）`,
        orientation: `左侧面观（去除左肺，以左肺根为中央定位点）`,
        clues: [
          `该神经沿上纵隔左侧主动脉弓左前方下行`,
          `在肺根后方继续下行参与肺丛与食管前丛`,
          `于主动脉弓下方发出一条反折上行的分支绕动脉韧带`
        ],
        pinLabel: `解剖针定位：跨过主动脉弓左前方并向左肺根后方下行的粗神经`,
        diagramType: `thorax-left`,
        options: [
          `左膈神经 Left phrenic nerve`,
          `左迷走神经 Left vagus nerve`,
          `左胸交感干 Left sympathetic trunk`,
          `左内脏大神经 Left greater splanchnic nerve`
        ],
        answerIndex: 1,
        answerBilingual: `左迷走神经 Left vagus nerve`,
        basis: `记住肺根前后神经定位口诀“前膈后迷”：左膈神经伴心包膈血管走在肺根前方贴心包侧壁下行；左迷走神经经肺根后方下行，并在主动脉弓下发出左喉返神经。`,
        traps: `最易与“左膈神经”混淆；若题目指出行于心包侧壁、肺根前方且伴心包膈血管，才选左膈神经。`,
        source: `《局部解剖学（第10版）.pdf》第三章纵隔左侧面观（图3-17）；《13.胸腔.pptx》；《解剖实物图.pdf》待核对`
      },
      {
        id: `st-04`,
        region: `thorax`,
        title: `第 04 站 · 纵隔右侧面观（静脉侧）`,
        orientation: `右侧面观（去除右肺，观察右肺根上方钩绕结构）`,
        clues: [
          `位于后纵隔脊柱右侧上行至第4~5胸椎高度`,
          `向前弓形跨过右肺根上方`,
          `最终注入上腔静脉后壁`
        ],
        pinLabel: `解剖针定位：呈弓形向前跨过右肺根上方并汇入上腔静脉的粗大静脉`,
        diagramType: `thorax-right`,
        options: [
          `右头臂静脉 Right brachiocephalic vein`,
          `奇静脉弓 Arch of azygos vein`,
          `右上肺静脉 Right superior pulmonary vein`,
          `胸导管 Thoracic duct`
        ],
        answerIndex: 1,
        answerBilingual: `奇静脉弓 Arch of azygos vein`,
        basis: `在纵隔右侧面观中，奇静脉沿胸椎体右侧上行，至第4胸椎体高度向前弯成奇静脉弓，跨过右肺根上方注入上腔静脉，与左侧主动脉弓跨过左肺根上方形成鲜明对比。`,
        traps: `易与“右上肺静脉”（位于右肺根内部最前下方、直接入左心房）及“右头臂静脉”（位于上纵隔上方偏前汇合成上腔静脉，不跨肺根）混淆。`,
        source: `《局部解剖学（第10版）.pdf》第三章纵隔右侧面观（图3-18）；《13.胸腔.pptx》；《奈特图谱_02.pdf》待核对`
      },
      {
        id: `st-05`,
        region: `abdomen`,
        title: `第 05 站 · 肝门与小网膜右侧游离缘`,
        orientation: `结肠上区前面观（将肝向上牵开，撕开肝十二指肠韧带腹膜并解剖其内部管道）`,
        clues: [
          `位于肝十二指肠韧带内部`,
          `在胆总管的左前方、胆囊管的左侧，呈纵行搏动性分支向肝门上行`,
          `上方发出左、右支入肝门`
        ],
        pinLabel: `解剖针定位：肝十二指肠韧带内居左前方、分出左右支入肝门的动脉`,
        diagramType: `abd-lig`,
        options: [
          `胃十二指肠动脉 Gastroduodenal artery`,
          `肝固有动脉 Proper hepatic artery`,
          `肝门静脉 Hepatic portal vein`,
          `脾动脉 Splenic artery`
        ],
        answerIndex: 1,
        answerBilingual: `肝固有动脉 Proper hepatic artery`,
        basis: `肝十二指肠韧带三结构严格遵循“右胆、左动、后门脉”：胆总管在右前方，肝固有动脉在左前方，粗大壁薄的肝门静脉在二者后方。`,
        traps: `易与“肝总动脉”（在韧带左下缘未分出胃十二指肠动脉之前）或“胃十二指肠动脉”（向下行经十二指肠上部后方）混淆。`,
        source: `《局部解剖学（第10版）.pdf》第四章腹部（解剖肝十二指肠韧带）；《14.结肠上区.pptx》；《12.29局解实验考.pdf》待核对`
      },
      {
        id: `st-06`,
        region: `abdomen`,
        title: `第 06 站 · 胆道手术关键三角区`,
        orientation: `肝下面观（向上翻起肝右叶，显露胆囊管与肝总管夹角）`,
        clues: [
          `该血管穿行于胆囊管、肝总管与肝脏面围成的三角形间隙内`,
          `多起自肝右动脉`,
          `最终行向胆囊颈与胆囊体供血`
        ],
        pinLabel: `解剖针定位：行经胆囊三角（Calot三角）内部的小动脉分支`,
        diagramType: `abd-calot`,
        options: [
          `胆囊动脉 Cystic artery`,
          `胃右动脉 Right gastric artery`,
          `胰十二指肠上动脉 Superior pancreaticoduodenal artery`,
          `肝左动脉 Left hepatic artery`
        ],
        answerIndex: 0,
        answerBilingual: `胆囊动脉 Cystic artery`,
        basis: `胆囊三角（Calot三角）由胆囊管、肝总管和肝脏面构成，是临床胆囊切除术寻找并结扎胆囊动脉的标志；胆囊动脉多起自肝右动脉穿过该三角。`,
        traps: `若题目问“该三角的境界”需选胆囊管+肝总管+肝脏面（注意不是胆总管！）；易把发源动脉肝右动脉当成穿行小分支本身。`,
        source: `《局部解剖学（第10版）.pdf》第四章腹部（解剖肝外胆道与胆囊）；《14.结肠上区.pptx》；《解剖实物图.pdf》待核对`
      },
      {
        id: `st-07`,
        region: `abdomen`,
        title: `第 07 站 · 胰颈后方大静脉汇合处`,
        orientation: `结肠上区深部观（游离胃及横结肠，在胰腺后方分离腹后壁结缔组织）`,
        clues: [
          `该静脉沿胰腺后面右行，沿途接纳肠系膜下静脉`,
          `在胰颈后方与垂直上行的肠系膜上静脉汇合`,
          `共同形成进入肝十二指肠韧带的粗大静脉干`
        ],
        pinLabel: `解剖针定位：行于胰腺后方、与肠系膜上静脉汇合成肝门静脉的水平静脉`,
        diagramType: `abd-portal`,
        options: [
          `肝门静脉 Hepatic portal vein`,
          `脾静脉 Splenic vein`,
          `肾静脉 Renal vein`,
          `下腔静脉 Inferior vena cava`
        ],
        answerIndex: 1,
        answerBilingual: `脾静脉 Splenic vein`,
        basis: `脾动脉沿胰上缘迂曲走行，而脾静脉则走行于胰腺后面的沟内（不迂曲），在胰颈后方与肠系膜上静脉汇合形成肝门静脉。`,
        traps: `注意区分“脾动脉（胰上缘迂曲）”与“脾静脉（胰后面直行）”，以及不要把汇合前的脾静脉直接误认成汇合后的“肝门静脉”。`,
        source: `《局部解剖学（第10版）.pdf》第四章腹部（解剖胰、十二指肠与脾血管）；《14.结肠上区.pptx》；《奈特图谱_02.pdf》待核对`
      },
      {
        id: `st-08`,
        region: `upper`,
        title: `第 08 站 · 腋窝前壁深层与胸小肌上缘`,
        orientation: `右侧胸前区与腋窝前面观（翻开胸大肌，显露胸小肌及其上缘韧带样筋膜）`,
        clues: [
          `该静脉起自手背静脉网桡侧，沿臂部肱二头肌外侧沟上行`,
          `经三角肌胸大肌间沟至锁骨下窝`,
          `在此处穿经锁胸筋膜注入腋静脉`
        ],
        pinLabel: `解剖针定位：经三角肌胸大肌间沟穿锁胸筋膜入腋静脉的浅静脉`,
        diagramType: `upper-clavipect`,
        options: [
          `贵要静脉 Basilic vein`,
          `头静脉 Cephalic vein`,
          `胸肩峰静脉 Thoracoacromial vein`,
          `肱静脉 Brachial vein`
        ],
        answerIndex: 1,
        answerBilingual: `头静脉 Cephalic vein`,
        basis: `穿经锁胸筋膜的四结构为：头静脉、胸肩峰动脉（及静脉）、胸外侧神经与淋巴管；其中头静脉行于三角肌胸大肌间沟（外侧），穿锁胸筋膜汇入腋静脉第1段。`,
        traps: `贵要静脉行于臂内侧沟中点穿深筋膜注入肱静脉或续为腋静脉，不经三角肌胸大肌间沟，也不穿锁胸筋膜！`,
        source: `《2.腋窝.pptx》；《局部解剖学（第10版）.pdf》第七章上肢；《解剖实物图.pdf》待核对`
      },
      {
        id: `st-09`,
        region: `upper`,
        title: `第 09 站 · 肩胛后区与肱骨外科颈`,
        orientation: `右肩胛区后面观（切断并向外翻开三角肌，暴露小圆肌、大圆肌与肱三头肌长头）`,
        clues: [
          `由小圆肌下缘、大圆肌上缘、肱三头肌长头外侧缘与肱骨外科颈围成`,
          `从该孔穿出后立即绕肱骨外科颈向后外行`,
          `与旋肱后动脉伴行，分支支配三角肌和小圆肌`
        ],
        pinLabel: `解剖针定位：穿出四边孔并绕肱骨外科颈进入三角肌深面的粗神经`,
        diagramType: `upper-quad`,
        options: [
          `桡神经 Radial nerve`,
          `肩胛上神经 Suprascapular nerve`,
          `腋神经 Axillary nerve`,
          `肌皮神经 Musculocutaneous nerve`
        ],
        answerIndex: 2,
        answerBilingual: `腋神经 Axillary nerve`,
        basis: `四边孔穿行结构为腋神经与旋肱后动脉；三边孔穿行旋肩胛动脉。腋神经分支支配三角肌和小圆肌，皮支为臂外侧上皮神经分布于三角肌区皮肤。`,
        traps: `容易与下方绕肱骨中段后面进入肱骨肌管的“桡神经”混淆；看清位置是在大圆肌上方（四边孔）还是大圆肌下方（肱骨肌管）。`,
        source: `《局部解剖学（第10版）.pdf》第七章（解剖四边孔中的腋神经）；《5.上肢后面.pptx》；《12.29局解实验考.pdf》待核对`
      },
      {
        id: `st-10`,
        region: `upper`,
        title: `第 10 站 · 前臂后区浅深层肌之间`,
        orientation: `右前臂后面观（剥除深筋膜，牵开指伸肌与尺侧腕伸肌，显露深层旋后肌下缘）`,
        clues: [
          `由桡神经深支穿旋后肌后延续而来`,
          `在旋后肌下缘出现，伴骨间后动脉下行于前臂后群浅、深两层肌之间`,
          `主要发出肌支支配前臂伸肌群（不包含桡侧腕长伸肌）`
        ],
        pinLabel: `解剖针定位：穿旋后肌后行于前臂后群浅深层肌肉之间的神经束`,
        diagramType: `upper-pin`,
        options: [
          `桡神经浅支 Superficial branch of radial nerve`,
          `骨间后神经 Posterior interosseous nerve`,
          `骨间前神经 Anterior interosseous nerve`,
          `前臂后皮神经 Posterior cutaneous nerve of forearm`
        ],
        answerIndex: 1,
        answerBilingual: `骨间后神经 Posterior interosseous nerve`,
        basis: `骨间后神经即桡神经深支穿旋后肌后的延续，与骨间后动脉伴行构成骨间后血管神经束，走行于后群浅深两层肌肉之间。`,
        traps: `桡神经浅支行于前臂前面肱桡肌深面（纯感觉支），至前臂下1/3转至手背，不穿旋后肌也不进入前臂后群肌间隙。`,
        source: `《3.上肢后面-韦玉兵.pdf》（前臂后区）；《局部解剖学（第10版）.pdf》第七章；《奈特图谱_03.pdf》待核对`
      },
      {
        id: `st-11`,
        region: `lower`,
        title: `第 11 站 · 臀部梨状肌下孔结构`,
        orientation: `左臀部后面观（切断臀大肌并翻开，暴露梨状肌及其上下缘）`,
        clues: [
          `位于梨状肌下孔的最外侧，粗大扁平`,
          `经大转子与坐骨结节连线中点深面垂直下行至股后区`,
          `通常在腘窝上角分为胫神经与腓总神经`
        ],
        pinLabel: `解剖针定位：出梨状肌下孔最外侧的粗大扁平神经干`,
        diagramType: `lower-sciatic`,
        options: [
          `股后皮神经 Posterior femoral cutaneous nerve`,
          `臀下神经 Inferior gluteal nerve`,
          `坐骨神经 Sciatic nerve`,
          `阴部神经 Pudendal nerve`
        ],
        answerIndex: 2,
        answerBilingual: `坐骨神经 Sciatic nerve`,
        basis: `梨状肌下孔穿行结构由外向内依次为：坐骨神经（最粗大、最外侧）→ 股后皮神经 → 臀下神经 → 臀下血管 → 阴部内血管 → 阴部神经。`,
        traps: `股后皮神经紧贴坐骨神经浅面或内侧下行，但明显较细（纯皮神经）；阴部神经居最内侧且迅速绕坐骨棘经坐骨小孔离开臀部。`,
        source: `《6.臀部及股后区.pptx》；《局部解剖学（第10版）.pdf》第八章臀部；《解剖实物图.pdf》待核对`
      },
      {
        id: `st-12`,
        region: `lower`,
        title: `第 12 站 · 内踝后方踝管排列`,
        orientation: `右踝内侧面观（切开内踝与跟骨之间的屈肌支持带，由前向后依次辨认肌腱与血管神经）`,
        clues: [
          `位于内踝后方踝管内，处于趾长屈肌腱的后方、拇长屈肌腱的前方`,
          `伴行两条同名静脉和粗大白色神经（主干入足底分为足底内、外侧动脉与神经）`,
          `体表在内踝与跟腱之间可触及其动脉搏动`
        ],
        pinLabel: `解剖针定位：踝管内位于趾长屈肌腱与拇长屈肌腱之间的血管神经束`,
        diagramType: `lower-tarsal`,
        options: [
          `大隐静脉与隐神经 Great saphenous v. & saphenous n.`,
          `胫后动静脉与胫神经 Posterior tibial vessels & tibial n.`,
          `腓动脉与腓肠神经 Fibular a. & sural n.`,
          `胫前动脉与腓深神经 Anterior tibial a. & deep fibular n.`
        ],
        answerIndex: 1,
        answerBilingual: `胫后动静脉与胫神经 Posterior tibial vessels & tibial n.`,
        basis: `踝管结构由前向后严格为：胫骨后肌腱(T) → 趾长屈肌腱(D) → 胫后动静脉及胫神经(VAN) → 拇长屈肌腱(H)。内踝前方才是大隐静脉，外踝后方才是小隐静脉与腓肠神经。`,
        traps: `易将“大隐静脉”（走在内踝前方）或“腓动脉”（走在外踝后方，于拇长屈肌与腓骨之间下行终于外踝支）误认入内踝后方踝管。`,
        source: `《局部解剖学（第10版）.pdf》第八章小腿后区及踝部（图8-22）；《下肢中文.pdf》；《12.29局解实验考.pdf》待核对`
      }
    ];

    // ==================== 5. QUESTION BANK (26 QUESTIONS: A1/A2/A3/B1/SPECIMEN/SHORT) ====================
    const QUESTIONS = [
      // NECK (4 MCQs)
      {
        id: `q-neck-1`,
        region: `neck`,
        type: `A1`,
        stem: `颈丛皮支阻滞麻醉（颈丛神经点阻滞）常选择的进针定位标志是：`,
        options: [
          `胸锁乳突肌前缘中点`,
          `胸锁乳突肌后缘中点`,
          `环状软骨平面颈动脉鞘前缘`,
          `前斜角肌外侧缘中点`
        ],
        answer: 1,
        explanation: `颈丛皮支（枕小神经、耳大神经、颈横神经、锁骨上神经）均自胸锁乳突肌后缘中点穿出深筋膜，此处称为神经点，为颈丛浸润麻醉阻滞点。`,
        enTerm: `Cutaneous branches of cervical plexus · Nerve point`,
        source: `《8.颈前区、胸锁乳突肌区-韦玉兵.pdf》；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-neck-2`,
        region: `neck`,
        type: `A2`,
        stem: `患者女性，42岁，行甲状腺大部切除术。术中于环状软骨平面切断舌骨下肌群后，紧贴甲状腺上极结扎甲状腺上动脉，并在远离甲状腺下极处处理血管。术后患者出现声音低钝、高音调不能，无呼吸困难。最可能受损的神经是：`,
        options: [
          `喉返神经前支`,
          `喉上神经内支`,
          `喉上神经外支`,
          `颈袢下根`
        ],
        answer: 2,
        explanation: `喉上神经外支伴甲状腺上动脉下行，支配环甲肌（调节声带紧张度）。损伤后表现为音调降低、发高音困难。若损伤喉上神经内支表现为饮水呛咳；损伤单侧喉返神经表现为声音嘶哑。`,
        enTerm: `External branch of superior laryngeal nerve`,
        source: `《局部解剖学（第10版）.pdf》第二章甲状腺；《12.甲状腺及颈根部.pptx》；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-neck-3`,
        region: `neck`,
        type: `B1`,
        sharedBank: `共用备选答案：A. 胸骨上间隙  B. 气管前间隙  C. 咽后间隙  D. 颈动脉鞘  E. 颈交感干`,
        stem: `[B1型配伍题] 位于第6颈椎横突前方、被椎前筋膜覆盖，且受损可引起同侧 Horner 综合征的结构是：`,
        options: [
          `A. 胸骨上间隙 Suprasternal space`,
          `B. 气管前间隙 Pretracheal space`,
          `C. 咽后间隙 Retropharyngeal space`,
          `D. 颈动脉鞘 Carotid sheath`,
          `E. 颈交感干 Cervical sympathetic trunk`
        ],
        answer: 4,
        explanation: `颈交感干位于颈动脉鞘后方、椎前筋膜深面，其颈中神经节常位于第6颈椎横突前方，颈下神经节位于第7颈椎平面。损伤引起同侧瞳孔缩小、上睑下垂、眼球内陷和面部无汗（Horner综合征）。`,
        enTerm: `Cervical sympathetic trunk · Horner syndrome`,
        source: `《局部解剖学（第10版）.pdf》第二章颈交感干；《12.甲状腺及颈根部.pptx》`
      },
      {
        id: `q-neck-4`,
        region: `neck`,
        type: `Specimen`,
        stem: `[标本定位] 在颈动脉鞘下部水平横切面上，鞘内三大主要结构的准确空间位置关系是：`,
        options: [
          `颈内静脉居前内侧，颈总动脉居后外侧，迷走神经居二者前方`,
          `颈内静脉居前外侧，颈总动脉居后内侧，迷走神经居二者之间后外方`,
          `颈总动脉居前外侧，颈内静脉居后内侧，膈神经居二者之间`,
          `颈内动脉居前内侧，颈内静脉居后外侧，喉返神经居二者之间`
        ],
        answer: 1,
        explanation: `教材明确描述：在颈动脉鞘下部，颈内静脉位于前外侧，颈总动脉位于后内侧，在二者之间的后外方有迷走神经；而在鞘的上部，颈内动脉居前内侧，颈内静脉在其后外方。`,
        enTerm: `Carotid sheath · Internal jugular v. / Common carotid a. / Vagus n.`,
        source: `《局部解剖学（第10版）.pdf》第二章颈动脉鞘及其内容`
      },

      // THORAX (4 MCQs)
      {
        id: `q-thorax-1`,
        region: `thorax`,
        type: `A1`,
        stem: `经胸骨角（Sternal angle）的横断面在胸部解剖中具有重要意义，下列哪项结构不经过此平面？`,
        options: [
          `第2肋软骨与胸骨连接处`,
          `主动脉弓与升、降主动脉的分界处`,
          `气管杈及第4胸椎体下缘`,
          `剑突尖及第10胸椎体下缘`
        ],
        answer: 3,
        explanation: `胸骨角两侧连第2肋软骨，其横断面对应第4胸椎体下缘、主动脉弓起止（分界升/降主动脉）、气管杈、左主支气管与食管交叉处及奇静脉弓注入上腔静脉处。剑突尖约平第10胸椎体下缘。`,
        enTerm: `Sternal angle · Transverse thoracic plane (T4/T5)`,
        source: `《局部解剖学（第10版）.pdf》第三章表面解剖；《1.课程导学、胸壁.pptx》`
      },
      {
        id: `q-thorax-2`,
        region: `thorax`,
        type: `A2`,
        stem: `患者因右侧大量胸腔积液需行诊断性胸腔穿刺术。在右腋中线第7或第8肋间隙进针时，为避免损伤肋间后血管和肋间神经，正确的进针部位及肋沟内结构自上而下的排列顺序分别是：`,
        options: [
          `上一肋骨下缘进针；动脉—静脉—神经 (A-V-N)`,
          `下一肋骨上缘进针；静脉—动脉—神经 (V-A-N)`,
          `下一肋骨上缘进针；神经—动脉—静脉 (N-A-V)`,
          `肋间隙正中进针；静脉—神经—动脉 (V-N-A)`
        ],
        answer: 1,
        explanation: `肋间后血管及肋间神经行于肋间内肌与肋间最内肌之间，沿上一肋骨下缘的肋沟向前走行，自上而下排列为静脉—动脉—神经（VAN）。故穿刺必须沿下一肋骨上缘进针。`,
        enTerm: `Intercostal space · Vein-Artery-Nerve (VAN)`,
        source: `《1.课程导学、胸壁.pptx》；《局部解剖学（第10版）.pdf》第三章胸壁；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-thorax-3`,
        region: `thorax`,
        type: `A3`,
        context: `[A3型病例组题干] 患者男性，56岁，因食管中上段占位行经左胸后外侧切口食管切除术。术中打开纵隔胸膜，以左肺根作为核心定位标志分离周围血管、神经及食管。`,
        stem: `第1问：术者在左肺根前方与后方分别识别两条纵行神经以防误伤，它们自前向后依次是：`,
        options: [
          `左迷走神经（前）、左膈神经（后）`,
          `左膈神经（前）、左迷走神经（后）`,
          `左喉返神经（前）、左交感干（后）`,
          `左内脏大神经（前）、左膈神经（后）`
        ],
        answer: 1,
        explanation: `纵隔左侧面观以肺根为标志，“前膈后迷”：左膈神经伴心包膈血管经肺根前方下行至膈；左迷走神经经肺根后方下行，在主动脉弓左前方发出左喉返神经。`,
        enTerm: `Left phrenic nerve & Left vagus nerve`,
        source: `《局部解剖学（第10版）.pdf》第三章纵隔左侧面观（图3-17）；《13.胸腔.pptx》`
      },
      {
        id: `q-thorax-4`,
        region: `thorax`,
        type: `A3`,
        context: `[A3型病例] 食管切除术中，术者自左侧肺根继续向上分离食管上段，解剖由左锁骨下动脉、脊柱和主动脉弓围成的三角形区域。`,
        stem: `第2问：该三角形区域称为食管上三角，其内部除食管胸部上段外，还紧邻哪一重要淋巴管道，手术剥离时最易损伤导致乳糜胸？`,
        options: [
          `奇静脉弓 Arch of azygos vein`,
          `右淋巴导管 Right lymphatic duct`,
          `胸导管 Thoracic duct`,
          `胸廓内动脉 Internal thoracic artery`
        ],
        answer: 2,
        explanation: `左锁骨下动脉、脊柱和主动脉弓围成食管上三角，内有胸导管和食管胸部上段。胸导管在此处沿食管左侧上行入颈根部，损伤易致左侧乳糜胸。`,
        enTerm: `Superior esophageal triangle · Thoracic duct`,
        source: `《局部解剖学（第10版）.pdf》第三章纵隔左侧面观（图3-17）`
      },

      // ABDOMEN (4 MCQs)
      {
        id: `q-abd-1`,
        region: `abdomen`,
        type: `A1`,
        stem: `关于腹直肌鞘（Rectus sheath）在弓状线（Arcuate line）以下构成的描述，正确的是：`,
        options: [
          `前层由腹外斜肌腱膜构成，后层由腹横肌腱膜构成`,
          `三层腹壁扁肌腱膜全部转至腹直肌前方构成前层，后层缺如`,
          `腹直肌后方直接贴附壁腹膜，无腹横筋膜分隔`,
          `腹壁上动脉经弓状线下方直接进入腹直肌鞘`
        ],
        answer: 1,
        explanation: `在脐下4~5cm的弓状线以下，腹外斜肌腱膜、腹内斜肌腱膜及腹横肌腱膜全部移行至腹直肌前方构成鞘前层，鞘后层缺如，腹直肌后面直接与腹横筋膜相贴；腹壁下动脉在弓状线前方进入腹直肌鞘。`,
        enTerm: `Rectus sheath · Arcuate line`,
        source: `《8.腹壁.pptx》；《局部解剖学（第10版）.pdf》第四章腹壁；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-abd-2`,
        region: `abdomen`,
        type: `A2`,
        stem: `老年男性，右腹股沟区可复性半球形肿物3年，站立时突出，平卧消失，肿物从未降入阴囊。查体压迫腹股沟韧带中点上方1.5cm处，肿物仍可突出。该疝突出部位与腹壁下动脉的位置关系为：`,
        options: [
          `经腹股沟管深环突出，位于腹壁下动脉外侧`,
          `经腹股沟三角突出，位于腹壁下动脉内侧`,
          `经股环突出，位于股静脉内侧`,
          `经脐环突出，位于腹白线下方`
        ],
        answer: 1,
        explanation: `压迫深环后肿物仍突出、且很少进入阴囊，提示腹股沟直疝。直疝经腹股沟三角（Hesselbach三角：外侧界为腹壁下动脉、内侧界为腹直肌外侧缘、下界为腹股沟韧带）向前突出，居腹壁下动脉内侧。`,
        enTerm: `Direct inguinal hernia · Hesselbach triangle · Inferior epigastric a.`,
        source: `《8.腹壁.pptx》；《局部解剖学（第10版）.pdf》第四章腹壁；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-abd-3`,
        region: `abdomen`,
        type: `A3`,
        context: `[A3型病例组题干] 患者女性，48岁，反复右上腹绞痛伴发热2年，诊断为胆囊结石伴慢性胆囊炎，拟行腹腔镜胆囊切除术。`,
        stem: `第1问：术中清晰解剖胆囊三角（Calot triangle）是防止误伤肝外胆道的关键，构成该三角的三条边界是：`,
        options: [
          `胆总管、肝固有动脉、肝脏面`,
          `胆囊管、肝总管、肝脏面`,
          `胆囊管、胆总管、十二指肠上部`,
          `肝左管、肝右管、下腔静脉`
        ],
        answer: 1,
        explanation: `教材明确定义：由胆囊管、肝总管及肝脏面围成胆囊三角（Calot三角），其内常有胆囊动脉通过。切记下内侧界是“肝总管”而非“胆总管”。`,
        enTerm: `Cystohepatic (Calot) triangle · Cystic duct / Common hepatic duct`,
        source: `《局部解剖学（第10版）.pdf》第四章腹部（解剖肝外胆道与胆囊）；《14.结肠上区.pptx》`
      },
      {
        id: `q-abd-4`,
        region: `abdomen`,
        type: `B1`,
        sharedBank: `共用备选答案：A. 肝固有动脉  B. 胆总管  C. 肝门静脉  D. 胃十二指肠动脉  E. 下腔静脉`,
        stem: `[B1型配伍题] 在肝十二指肠韧带内，位于胆总管和肝固有动脉二者后方、且构成网膜孔前界重要成分的结构是：`,
        options: [
          `A. 肝固有动脉 Proper hepatic a.`,
          `B. 胆总管 Common bile duct`,
          `C. 肝门静脉 Hepatic portal v.`,
          `D. 胃十二指肠动脉 Gastroduodenal a.`,
          `E. 下腔静脉 Inferior vena cava`
        ],
        answer: 2,
        explanation: `肝十二指肠韧带构成网膜孔（Winslow孔）的前界（后界为下腔静脉），韧带内右前方为胆总管，左前方为肝固有动脉，二者后方为粗大的肝门静脉。`,
        enTerm: `Hepatoduodenal ligament · Hepatic portal vein`,
        source: `《局部解剖学（第10版）.pdf》第四章腹部；《14.结肠上区.pptx》`
      },

      // UPPER LIMB (4 MCQs)
      {
        id: `q-upper-1`,
        region: `upper`,
        type: `A1`,
        stem: `下列结构中，不穿经锁胸筋膜（Clavipectoral fascia）的是：`,
        options: [
          `头静脉 Cephalic vein`,
          `胸肩峰动脉 Thoracoacromial artery`,
          `胸外侧神经 Lateral pectoral nerve`,
          `胸长神经 Long thoracic nerve`
        ],
        answer: 3,
        explanation: `穿经锁胸筋膜的4个结构为头静脉、胸肩峰动脉（及伴行静脉）、胸外侧神经与淋巴管。胸长神经起自臂丛根部，沿腋窝内侧壁前锯肌表面垂直下行，不穿锁胸筋膜。`,
        enTerm: `Clavipectoral fascia · Long thoracic nerve`,
        source: `《2.腋窝.pptx》；《局部解剖学（第10版）.pdf》第七章；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-upper-2`,
        region: `upper`,
        type: `A2`,
        stem: `患者男性，28岁，车祸致右肱骨干中下1/3交界处闭合性骨折（X线见骨折线位于桡神经沟下段）。查体见“垂腕、垂指”畸形，虎口区皮肤感觉减退，但尚能部分伸肘。该患者最可能损伤的结构及原因分析正确的是：`,
        options: [
          `腋神经；紧贴肱骨外科颈走行`,
          `正中神经；行于肱二头肌内侧沟`,
          `桡神经；紧贴肱骨中下段桡神经沟（肱骨肌管）走行，肱三头肌支多在入管前已发出`,
          `骨间后神经；在旋后肌处受卡压，故必定伴有明显伸肘障碍`
        ],
        answer: 2,
        explanation: `桡神经与肱深动脉紧贴肱骨中段后面的桡神经沟（肱骨肌管）斜向外下走行，肱骨干中下段骨折极易损伤之，造成“垂腕、垂指”和第1、2掌骨间隙背面（虎口区）感觉丧失；因支配肱三头肌的大部分肌支在入管前高位发出，故常保留伸肘能力。`,
        enTerm: `Radial nerve · Humeral muscular canal · Wrist drop`,
        source: `《局部解剖学（第10版）.pdf》第七章图7-35病例思考；《5.上肢后面.pptx》`
      },
      {
        id: `q-upper-3`,
        region: `upper`,
        type: `A2`,
        stem: `患者女性，50岁，右乳癌根治术清扫腋窝淋巴结。术后1个月复查，嘱其双手推墙时右侧肩胛骨内侧缘明显翘起，出现“翼状肩”畸形。术中最可能误伤的神经及其所处的腋窝壁分别是：`,
        options: [
          `胸背神经；腋窝后壁`,
          `胸长神经；腋窝内侧壁（前锯肌表面）`,
          `胸内侧神经；腋窝前壁`,
          `腋神经；四边孔`
        ],
        answer: 1,
        explanation: `胸长神经下行于腋窝内侧壁的前锯肌表面并支配该肌。前锯肌瘫痪时肩胛骨内侧缘和下角不能紧贴胸壁而向后翘起，称为“翼状肩（Winged scapula）”。`,
        enTerm: `Long thoracic nerve · Serratus anterior · Winged scapula`,
        source: `《2.腋窝.pptx》；《局部解剖学（第10版）.pdf》第七章上肢；《局解问答题.docx》待核对`
      },
      {
        id: `q-upper-4`,
        region: `upper`,
        type: `Specimen`,
        stem: `[标本定位] 在腕后区伸肌支持带深面的6个骨纤维管中，由桡侧（外侧）向尺侧（内侧）第3个腱鞘内通过的是：`,
        options: [
          `拇长展肌腱和拇短伸肌腱`,
          `桡侧腕长伸肌腱和桡侧腕短伸肌腱`,
          `拇长伸肌腱 Extensor pollicis longus tendon`,
          `指伸肌腱和示指伸肌腱`
        ],
        answer: 2,
        explanation: `教材及讲义明确排列：腕伸肌腱及腱鞘从外向内依次为：①拇长展肌与拇短伸肌腱；②桡侧腕长与腕短伸肌腱；③拇长伸肌腱；④指伸肌与示指伸肌腱；⑤小指伸肌腱；⑥尺侧腕伸肌腱。`,
        enTerm: `Extensor retinaculum · Extensor pollicis longus`,
        source: `《3.上肢后面-韦玉兵.pdf》（腕后区8字标注图）；《局部解剖学（第10版）.pdf》第七章`
      },

      // LOWER LIMB (4 MCQs)
      {
        id: `q-lower-1`,
        region: `lower`,
        type: `A1`,
        stem: `自外向内穿过股三角上部（及肌/血管腔隙）的主要神经、血管与腔隙排列顺序为：`,
        options: [
          `股动脉 → 股静脉 → 股神经 → 股管`,
          `股神经 → 股动脉 → 股静脉 → 股管（NAVEL）`,
          `股静脉 → 股动脉 → 股神经 → 股外侧皮神经`,
          `股管 → 股静脉 → 股动脉 → 股神经`
        ],
        answer: 1,
        explanation: `股三角上部（腹股沟韧带下方）自外向内严格为：股神经（经肌腔隙，位于股鞘之外）→ 股动脉（股鞘外侧格）→ 股静脉（股鞘中间格）→ 股管/淋巴管（股鞘内侧格），助记词 NAVEL（Nerve-Artery-Vein-Empty space-Lymphatics）。`,
        enTerm: `Femoral triangle · Femoral sheath · NAVEL`,
        source: `《局部解剖学（第10版）.pdf》第八章股前内侧区；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-lower-2`,
        region: `lower`,
        type: `A2`,
        stem: `患者男性，31岁，踢足球时右膝外侧遭直接撞击致腓骨颈骨折。入院查体见右足呈下垂内翻位（“马蹄内翻足”），主动背伸及外翻不能，小腿外侧及足背皮肤感觉减退。受损的神经是：`,
        options: [
          `胫神经 Tibial nerve`,
          `腓总神经 Common fibular nerve`,
          `隐神经 Saphenous nerve`,
          `坐骨神经干（仅损伤后股）`
        ],
        answer: 1,
        explanation: `腓总神经绕腓骨颈外侧前行，位置表浅紧贴骨面，腓骨颈骨折极易同时累及其分支腓浅神经（司外翻与小腿外侧/足背大部分感觉）和腓深神经（司背伸与第1趾蹼感觉），表现为足下垂并内翻畸形。`,
        enTerm: `Common fibular nerve · Foot drop & inversion`,
        source: `《局部解剖学（第10版）.pdf》第八章下肢概述与小腿；《下肢中文.pdf》；《15.局部解剖学习题集-全书签.pdf》待核对`
      },
      {
        id: `q-lower-3`,
        region: `lower`,
        type: `B1`,
        sharedBank: `共用备选答案：A. 臀上神经  B. 旋肩胛动脉  C. 股神经  D. 阴部神经  E. 胫后血管`,
        stem: `[B1型配伍题] 与臀上血管一起穿经梨状肌上孔出盆至臀部，支配臀中肌、臀小肌及阔筋膜张肌的结构是：`,
        options: [
          `A. 臀上神经 Superior gluteal n.`,
          `B. 旋肩胛动脉 Circumflex scapular a.`,
          `C. 股神经 Femoral n.`,
          `D. 阴部神经 Pudendal n.`,
          `E. 胫后血管 Posterior tibial vessels`
        ],
        answer: 0,
        explanation: `穿梨状肌上孔的结构有臀上神经和臀上动静脉（记住梨状肌上孔无“内侧”及坐骨神经）；阴部神经则穿梨状肌下孔最内侧。`,
        enTerm: `Superior gluteal nerve · Suprapiriform foramen`,
        source: `《6.臀部及股后区.pptx》；《局部解剖学（第10版）.pdf》第八章臀部`
      },
      {
        id: `q-lower-4`,
        region: `lower`,
        type: `Specimen`,
        stem: `[标本定位] 在腘窝（Popliteal fossa）深面解剖由浅入深依次暴露主要血管和神经，其正确的排列层次是：`,
        options: [
          `腘动脉最浅 → 腘静脉居中 → 胫神经最深`,
          `胫神经最浅 → 腘静脉居中 → 腘动脉最深（紧贴膝关节囊）`,
          `腓总神经最浅 → 腘动脉居中 → 腘静脉最深`,
          `腘静脉最浅 → 胫神经居中 → 腘动脉最深`
        ],
        answer: 1,
        explanation: `腘窝主要内容物自浅入深依次为：胫神经（最浅，偏外）→ 腘静脉（居中）→ 腘动脉（最深，偏内，紧贴股骨腘面和膝关节囊后壁）。`,
        enTerm: `Popliteal fossa · Tibial n. / Popliteal v. / Popliteal a.`,
        source: `《局部解剖学（第10版）.pdf》第八章下肢；《下肢中文.pdf》；《解剖实物图.pdf》待核对`
      },

      // SHORT-ANSWER SELF-EVALUATION QUESTIONS (6 CLASSIC ESSAYS ACROSS 5 REGIONS)
      {
        id: `q-short-1`,
        region: `neck`,
        type: `Short`,
        stem: `【简答自评 · 颈部】简述甲状腺手术中需注意保护哪两对重要神经？结合局部解剖毗邻说明临床应如何预防损伤。`,
        rubricPoints: [
          `1. 喉上神经外支 (External branch of superior laryngeal n.)：与甲状腺上动脉伴行下行至甲状腺上极，越靠近上极二者越分离（或仅极近处分离），故应“紧贴甲状腺上极”逐支结扎甲状腺上动脉，避免损伤导致环甲肌瘫痪（声调低钝）。`,
          `2. 喉返神经 (Recurrent laryngeal n.)：行于气管食管沟内，在甲状腺侧叶下极后方与甲状腺下动脉交叉；故应“远离甲状腺下极”结扎主干或紧贴甲状腺真被膜进行被膜内结扎（囊内结扎），同时保护位于真假被膜之间的甲状旁腺。`,
          `3. 附加要点：平环状软骨水平切断舌骨下肌群，可避免损伤颈袢 (Ansa cervicalis) 肌支。`
        ],
        enTerm: `Superior laryngeal n. (external branch) · Recurrent laryngeal n. · Ansa cervicalis`,
        source: `《局部解剖学（第10版）.pdf》第二章颈部（图2-18）；《12.甲状腺及颈根部.pptx》；《局解问答题.docx》待核对`
      },
      {
        id: `q-short-2`,
        region: `thorax`,
        type: `Short`,
        stem: `【简答自评 · 胸部】试述纵隔左侧面观（以左肺根为定位标志）前、后、上、下各方的毗邻结构（含食管上、下三角）。`,
        rubricPoints: [
          `1. 左肺根居中，内部由上而下为左肺动脉—左主支气管—左下肺静脉 (A-B-V)。`,
          `2. 肺根前方：心包隆凸、左膈神经 (Left phrenic n.) 及心包膈血管下行至膈。`,
          `3. 肺根后方：左迷走神经 (Left vagus n.)、胸主动脉、左胸交感干及内脏大神经。`,
          `4. 肺根上方：主动脉弓及其发出的左颈总动脉、左锁骨下动脉（左迷走神经在此发出左喉返神经绕动脉韧带）。`,
          `5. 食管上三角（左锁骨下动脉、脊柱、主动脉弓）内含胸导管与食管上段；食管下三角（心包、胸主动脉、膈）内含食管下段。`
        ],
        enTerm: `Left aspect of mediastinum · Root of lung · Esophageal triangles`,
        source: `《局部解剖学（第10版）.pdf》第三章纵隔左侧面观（图3-17）；《13.胸腔.pptx》；《局解问答题.docx》待核对`
      },
      {
        id: `q-short-3`,
        region: `abdomen`,
        type: `Short`,
        stem: `【简答自评 · 腹部】简述网膜孔（Winslow孔）的四界及肝十二指肠韧带内三大主要结构的空间排列关系。`,
        rubricPoints: [
          `1. 网膜孔四界：前界为肝十二指肠韧带 (Hepatoduodenal ligament)；后界为覆盖下腔静脉 (IVC) 前面的壁腹膜；上界为肝尾状叶；下界为十二指肠上部。`,
          `2. 肝十二指肠韧带内三大结构排列：右前方为胆总管 (Common bile duct)，左前方为肝固有动脉 (Proper hepatic a.)，二者后方为粗大的肝门静脉 (Hepatic portal v.)。`,
          `3. 临床联系：腹腔肝胆手术大出血时，可经网膜孔暂时夹闭或指压肝十二指肠韧带阻断入肝血流（Pringle手法）。`
        ],
        enTerm: `Omental foramen · Hepatoduodenal ligament`,
        source: `《局部解剖学（第10版）.pdf》第四章腹部；《14.结肠上区.pptx》；《局解问答题.docx》待核对`
      },
      {
        id: `q-short-4`,
        region: `upper`,
        type: `Short`,
        stem: `【简答自评 · 上肢】试述腋窝的构成（一尖、一底、四壁）及腋淋巴结5群的淋巴引流顺序。`,
        rubricPoints: [
          `1. 腋窝构成：一尖（锁骨中1/3、第1肋外缘、肩胛骨上缘）；一底（皮肤、浅筋膜、腋筋膜）；四壁：前壁（胸大肌、胸小肌、锁骨下肌、锁胸筋膜）、后壁（肩胛下肌、大圆肌、背阔肌、肩胛骨）、内侧壁（前锯肌及第1~4肋）、外侧壁（肱二头肌短头、喙肱肌、肱骨结节间沟）。`,
          `2. 腋淋巴结5群：外侧群（引流上肢）、胸肌群/前群（引流胸前外侧壁及乳房外侧份）、肩胛下群/后群（引流背上部）→ 上述三群均汇入中央群 (Central nodes) → 再汇入尖群 (Apical nodes) → 合成锁骨下干注入静脉角。`
        ],
        enTerm: `Axilla boundaries · Five groups of axillary lymph nodes`,
        source: `《2.腋窝.pptx》；《局部解剖学（第10版）.pdf》第七章上肢；《局解问答题.docx》待核对`
      },
      {
        id: `q-short-5`,
        region: `lower`,
        type: `Short`,
        stem: `【简答自评 · 下肢】简述股鞘与股管的构成、股环四界及其在股疝发生中的临床解剖学意义。`,
        rubricPoints: [
          `1. 股鞘 (Femoral sheath)：由腹横筋膜（前壁）与髂筋膜（后壁）向下延续包绕股动静脉上段形成漏斗状鞘，内部借两纤维隔分3格：外侧格（股动脉）、中间格（股静脉）、内侧格（股管）。`,
          `2. 股管 (Femoral canal)：长约1.3cm的盲端锥形管，下端闭锁，上口为股环 (Femoral ring)。`,
          `3. 股环四界：前为腹股沟韧带，后为耻骨梳韧带，内侧为腔隙韧带（陷窝韧带），外侧为股静脉。`,
          `4. 临床意义：女性骨盆较宽、韧带相对薄弱，腹压升高时腹腔器官可经股环入股管从隐静脉裂孔（卵圆窝）突出形成股疝；因股环三面为韧带且外侧紧邻股静脉，极易嵌顿绞窄，手术松解切勿向外侧切开（防伤股静脉及异常闭孔动脉）。`
        ],
        enTerm: `Femoral sheath · Femoral canal · Femoral ring · Femoral hernia`,
        source: `《局部解剖学（第10版）.pdf》第八章下肢；《局解问答题.docx》待核对`
      },
      {
        id: `q-short-6`,
        region: `abdomen`,
        type: `Short`,
        stem: `【简答自评 · 腹部】简述腹股沟管（Inguinal canal）的四壁两口构成及男性精索的穿行路径。`,
        rubricPoints: [
          `1. 两口：深环（腹环）位于腹股沟韧带中点上方约1.5cm、腹壁下动脉外侧，为腹横筋膜向外突出的卵圆形裂隙；浅环（皮下环）位于耻骨结节外上方，为腹外斜肌腱膜三角形裂隙。`,
          `2. 四壁：前壁为腹外斜肌腱膜（外1/3有腹内斜肌）；后壁为腹横筋膜（内1/3有联合腱/腹股沟镰加强）；上壁为腹内斜肌和腹横肌弓状下缘；下壁为腹股沟韧带和腔隙韧带。`,
          `3. 内容与意义：男性有精索 (Spermatic cord) 经深环入管出浅环入阴囊，女性有子宫圆韧带通过；斜疝即循此管道行于精索前外方突出。`
        ],
        enTerm: `Inguinal canal · Deep/Superficial ring · Conjoint tendon`,
        source: `《8.腹壁.pptx》；《局部解剖学（第10版）.pdf》第四章腹壁；《局解问答题.docx》待核对`
      }
    ];
