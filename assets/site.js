(function(){
  "use strict";
  var LANG = "en";

  /* ============ mobile menu ============ */
  var burger = document.getElementById("burger");
  var menuPanel = document.getElementById("menuPanel");
  if (burger && menuPanel) {
  burger.addEventListener("click", function(){
    var open = menuPanel.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menuPanel.addEventListener("click", function(e){
    if (e.target.closest && e.target.closest("a")){
      menuPanel.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });
  }

  /* ============ i18n ============ */
  var T = {
    en: {
      draftTag:"sensepoint.ca · Toronto, Canada", navGap:"The gap", navWho:"Who it's for", navMap:"Sensor map", navSpecs:"Specs", navOffer:"Pricing & services", navDl:"Downloads", navFaq:"FAQ", navHome:"Home", navProduct:"Product", navPricing:"Pricing", navResources:"Resources", navContact:"Contact", navQuote:"Book a demo",
      fig01:"Fig. 01 · Tactile data capture unit",
      heroCap1:"SensePoint glove · In hand", heroCap2:"Concept render",
      fig2b1:"Fig. 02-B · Full array, palm side", fig2b2:"Concept render",
      heroH1:'Every grasp,<br /><span class="hl">measured.</span>',
      heroSub:'A <strong>flexible fabric tactile glove</strong> that turns human touch into training data for physical AI — <strong>162 sensing points</strong> streaming pressure, finger bend, and hand orientation at <strong>100 Hz</strong>, in a glove <strong>under 2.33&nbsp;mm thin</strong>.',
      ctaQuote:"Book a live demo", ctaDl:"Download public datasheet", ctaMap:"Explore the sensor map", priceNote:"<b>Hardware from US $3,000+</b> per glove · Data services quoted separately after purchase · Standard sizes only — customisation is not offered at this time.", cesTxt:"<b>Meet SensePoint at CES 2027</b> · Jan 6–9, 2027 · Las Vegas — book a demo slot in advance and see the data path live.", cesBtn:"Book a CES demo", whoH:"Built for teams collecting robot training data", whoNote:"Who it's for", whoLead:"SensePoint is not a general-purpose glove. It is built first for two buyers who feel the missing-contact problem every day.", who1k:"Primary · Robotics startups", who1h:"Embodied AI & dexterous-hand teams", who1p:"You are training manipulation policies and your demos fail on contact, not vision. SensePoint adds pressure, bend and orientation in sync with video — so replay and training use the same signal your robot hand will need.", who2k:"Primary · Data-collection companies", who2h:"Demonstration data at scale", who2p:"You sell or operate human demonstration pipelines. A thin, durable, wireless glove your operators can wear for full sessions — with CSV and raw-stream export that drops into existing labelling and training stacks.", who3k:"Also used for", who3h:"Teleoperation & hand R&D", who3p:"Teleoperation, dexterous-hand validation, ergonomics and assembly QA — anywhere contact force is the variable you cannot currently measure.", who4k:"Honest fit check", who4h:"Not a force-feedback or mocap replacement", who4p:"SensePoint measures contact; it does not track full-body pose and does not push back. If you already own mocap gloves, this is the missing channel — not a replacement. We will tell you on the demo call if it is not a fit.", demoH:"See the data, not just the glove", demoNote:"Demo & media", demoLead:"Buyers do not buy a sensor count — they buy <strong>data they can train on</strong>. The grip simulation above shows the pressure-heatmap view (blue → cyan → green → yellow → red) that the capture software produces. A recorded heatmap video from a live grasp will be added here as soon as the first production unit is in Toronto.", demo1k:"Live demo — 30 minutes", demo1h:"What you see on a demo call", demo1p:"Live pressure map while grasping different objects, raw 16 × 16 frames, CSV export, sync with video/mocap, and an honest discussion of limits, delivery and data-service options for your pipeline.", demo2k:"Video & sample data", demo2h:"Coming with the first unit", demo2p:"Our first unit is in transit and arrives in Canada at the end of November 2026. Until the real heatmap video and a sample CSV are published here, book a demo — we will walk you through the live software view rather than show you a polished render as if it were data.", cmpH1:"What you need", cmpH2:"Camera only", cmpH3:"Mocap glove (Manus-class)", cmpR1:"Finger pose / joint angles", cmpR1c:"Bend + IMU orientation", cmpR2:"Contact pressure per point", cmpYes:"Yes — 157 points, 0.01 N", cmpR3:"Slip / load distribution", cmpYes2:"Yes — palm + fingers", cmpR4:"Works alongside the others", cmpR4c:"Yes — designed to pair with video + mocap", offerH:"Hardware first. Data services when you need them.", offerNote:"Pricing & services", off1t:"Hardware", off1h:"SensePoint glove", off1p:"From US $3,000+", off1d:"Per glove (left or right), with acquisition board, battery, Bluetooth receiver and capture software. Pair and multi-unit program pricing confirmed on your demo call — no hidden starter price below cost.", off2t:"Paid service · After purchase", off2h:"Data services", off2p:"Quoted per program", off2d:"For glove owners: collection-program setup, operator workflow, data formatting and delivery support for your training pipeline. This is a paid service, scoped separately from the hardware price.", off3t:"Future", off3h:"Datasets", off3p:"In development", off3d:"High-quality tactile demonstration data is scarce — and valuable. We are building toward licensed tactile datasets for model teams. Join a demo call to discuss early data partnerships; no dataset is on sale yet.", offNote2:"Customisation is an option for the future and is not offered at this time. Standard glove sizes and geometry only. Delivery timing is confirmed on the demo call — first stock arrives in Toronto at the end of November 2026. 1-year limited warranty.", openH:"Open where it helps you. Closed where it protects the product.", openLead:"Our recommendation — and our plan — is hybrid: open the integration layer so your team and the community can build on SensePoint without waiting for us, and keep the sensing core closed so quality and calibration stay accountable.", open1k:"Open", open1h:"SDK, protocol & examples", open1p:"Serial protocol, 16 × 16 data format, CSV structure and integration examples are documented and readable — no black box. This is how a small team earns ecosystem iteration without giving away the product.", open2k:"Closed", open2h:"Sensing design & calibration", open2p:"Sensor construction, firmware core and factory calibration stay proprietary. That protects data quality, warranty and the future dataset business — and it is why the public datasheet below withholds core detail.", dlH:"Downloads", dlNote:"Public materials", dl1k:"Public datasheet", dl1h:"SensePoint — Public Datasheet", dl1p:"Safe to share: headline specs, system overview, what's in the kit, pricing floor and contact. Deliberately withheld: sensor construction, calibration method, firmware and full internal spec book.", dlBtn2:"Download public datasheet (.txt)", dl2k:"Full spec book", dl2h:"Available on a demo call", dl2p:"The complete specification book is shared with qualified buyers during/after a demo — not posted publicly. Book a demo below and tell us what you need to evaluate.", dl2b:"Book a demo to get full specs",
      st1:"Sensing points per glove", st2:"Force resolution", st3:"Streaming rate",
      gapH:"Cameras see the grasp. They can't feel it.", gapNote:"The challenge",
      gapLead:'Robot learning runs on video and joint angles. But manipulation succeeds or fails at the contact patch — how hard each finger presses, where the load sits, when an object starts to slip. <strong>A camera sees none of it.</strong> SensePoint records that missing channel, in sync with the demonstration.',
      gapC2h:"Demos that replay — Touch2Robot (2026)",
      gapC2p:'When demonstrators could see the robot hand\u2019s contacts during collection, replay completion jumped from <strong>37.9% to 72.1%</strong> — and each usable demo took <strong>18.2 s instead of 58.6 s</strong>.',
      fn1s:"Real-robot replay completion",
      mapH:"162 points, mapped to the hand",
      mapLead:'Each finger carries <strong>12 pressure points and a bend sensor</strong>; the palm carries <strong>97</strong>. Pick a region — or run the grip simulation — and watch a grasp light up the array.',
      lgP:"Pressure point", lgB:"Bend sensor", lgC:"Contact (simulation)",
      roPtsL:"Total points", roPressL:"Pressure", roBendL:"Bend",
      simBtn:"▶ Simulate a grip", simBtnStop:"■ Stop simulation", simIdle:"Simulation · Illustrative signal, not live data",
      mapN1k:"Data format", mapN1p:"Pressure streams as a 16 × 16 array with IMU quaternions over an open serial protocol — read it directly, no black box.",
      mapN2k:"Built to be abused", mapN2p:"Z-fold, crumple, and 200,000-impact tested at 3 MPa. The fabric springs back — no recalibration ritual before a session.",
      specSecH:"Specifications and system", specH:"Full specifications", specNote:"Per glove · Left and right models",
      sgSense:"Sensing", sgData:"Data and sampling", sgPhys:"Physical", sgElec:"Power and environment",
      s1:"Sensing points", s2:"Layout", s2v:"12 + bend × 5 fingers · 97 palm", s3:"Max range, per point", s4:"Force resolution", s5:"Spatial resolution",
      s6:"Repeatability / consistency", s7:"Response time", s8:"IMU", s8v:"TDK ICM-42688 · 3-axis gyro + accel · quaternion",
      s9:"Sample rate", s9v:"100 Hz · up to 600 Hz custom", s10:"Array format", s10v:"16 × 16 · 8-bit per point", s11:"Baud rate", s12:"Export", s12v:"Raw stream · CSV",
      s13:"Sensor size", s14:"Sensing area", s15:"Thickness", s16:"Weight", s17:"Min. fold radius", s18:"Durability", s18v:"200,000 × 3 MPa impacts · Z-fold rated",
      s19:"Ingress protection", s20:"Material", s20v:"Black breathable fabric · skin-friendly",
      s21:"Battery", s22:"Runtime (Bluetooth)", s23:"Standby", s23v:"~1 week · auto-sleep after 1 min idle", s24:"Working voltage / current",
      s25:"Operating temperature", s26:"Warranty", s26v:"1-year limited warranty",
      sysH:"System and software",
      f1h:"Glove", f1p:"Pressure + bend + IMU, sampled on the hand", f2h:"Bluetooth / USB", f2p:"Wireless for free motion, wired for long sessions",
      f3h:"Capture software", f3p:"Live 2D / 3D pressure maps, record and replay", f4h:"CSV / raw stream", f4p:"Open serial protocol, 8-bit array frames",
      f5h:"Your pipeline", f5p:"Sync with video and mocap, train, deploy",
      kitK:"In the kit", kitC1:"Component", kitC2:"Weight",
      kit1:"Fabric tactile glove (L or R)", kit2:"Acquisition board (Bluetooth master)", kit3:"Battery", kit4:"Bluetooth receiver", kit5:"USB hub / expander", kit6:"Serial data cable, 2 m",
      swK:"Capture software",
      sw1:"<b>Live pressure maps</b> — 2D, 3D, and matrix views of the full array",
      sw2:"<b>Record, store, replay</b> — review a grasp frame by frame after the session",
      sw3:"<b>CSV export</b> — raw data out in one step, ready for your training stack",
      sw4:"<b>Zoned analysis</b> — box-select regions, track center of pressure, swap in your robot's 3D model",
      sw5:"<b>English / 中文 UI</b> — Windows 8+ and macOS",
      sw6:"<b>Pairs with motion capture</b> — SensePoint adds the contact channel that mocap gloves (Manus-class) don't measure",
      beyondH:"Beyond data capture",
      appsLine:"The same glove is also used for teleoperation, dexterous-hand R&D, rehabilitation, ergonomics and assembly QA, prosthetics research, and surgical training.",
      senseOnly:"<strong>One honest boundary:</strong> SensePoint measures force; it doesn't push back. For VR force feedback you need a different, heavier device — we'll tell you so on a call.",
      faqH:"Questions, answered",
      q1:"Does the glove provide force feedback?", a1:"No — SensePoint is sensing-only: contact pressure, finger bend, hand orientation. No actuators is exactly why it weighs 35.4 g and stays under 2.33 mm thin.",
      q2:"Can I read the raw data myself?", a2:"Yes. The serial protocol is open — pressure as a 16 × 16 array (8-bit per point) with IMU quaternions alongside, plus CSV export from the capture software. Need a specific format or sync signal? Put it in the quote request.",
      q3:"Bluetooth or wired — which should I use?", a3:"Both stream at 100 Hz. Bluetooth gives you free, natural demonstrations (about 3.75 hours per charge, ~1 week standby). USB serial powers the glove from the host for all-day capture stations and fixed rigs. Most data programs use Bluetooth for collection and USB on the bench.",
      q4:"How does this work with motion-capture gloves?", a4:"They measure different things and are usually combined: mocap gloves (Manus-class) track finger pose; SensePoint measures contact. Touch2Robot's rig used exactly that pairing. If you already own mocap, SensePoint is the missing channel, not a replacement.",
      q5:"Can I order a custom size or a robot-hand version?", a5:"Not at this time. Customisation is a future option — today SensePoint is sold in standard sizes and geometry only, so we can support quality and delivery properly. Tell us on a demo call what geometry you need and we will log it for the roadmap.", q8:"When can I get one, and where does it ship from?", a8:"First stock arrives in Toronto at the end of November 2026 and ships from Canada. Exact lead time for your quantity is confirmed on the demo call — we do not promise a date we cannot hold.", q9:"What are the data services — and can I buy datasets?", a9:"Data services are a paid add-on for glove owners: collection-program setup, formatting and delivery support for your training stack, quoted per program. Licensed tactile datasets are in development and not on sale yet — discuss early partnerships on a demo call.",
      q6:"What about calibration and durability?", a6:"The fabric is Z-fold and crumple tested, rated for 200,000 impacts at 3 MPa, and springs back without a recalibration ritual. Every glove passes a factory check on every sensing point (response and overflow thresholds) plus a five-finger linearity test before it ships.",
      q7:"How is it priced?", a7:"Hardware starts at US $3,000+ per glove. Pair and multi-unit pricing, plus any data services, are quoted with a breakdown after a short demo call — so the number reflects your pipeline, not a generic list. No sales-call ambush.",
      ctH:"Book a demo", ctK:"North America · Sales and support",
      ctP:"SensePoint is represented in North America by its founder — the person who specced the glove and tested the data path supports your deployment directly.",
      ctLoc:"Toronto, Canada · Eastern Time",
      ctNick:'Primary contact · <a href="mailto:nick@sensepoint.ca"><b>nick@sensepoint.ca</b></a>',
      ctInfo:'General inquiries · <a href="mailto:info@sensepoint.ca"><b>info@sensepoint.ca</b></a>',
      ctMail:"Email either address directly, or use the form — it builds your demo request and opens it in your email app addressed to us, ready to send.",
      fmName:"Your name *", fmCompany:"Company / lab", fmEmail:"Work email *", fmUse:"Primary use case", fmQty:"Quantity",
      fmMsg:"What are you collecting, and on what timeline?", fmBtn:"Build my demo request →",
      u1:"AI data collection", u2:"Teleoperation", u3:"Dexterous hand R&D", u4:"Rehabilitation / ergonomics", u5:"Other",
      n1:"Single glove (L or R)", n2:"One pair", n3:"3–10 gloves", n4:"10+ / program",
      sumK:"Your demo request · Send it by email, or copy / download it", copyBtn:"Copy inquiry", dlBtn:"Download .txt",
      ft1:"Flexible tactile sensing for physical AI", ft2:"15921759 Canada Inc. · Toronto, Canada",
      copied:"Copied ✓", copyFail:"Copy failed · Select the text and copy it manually",
      regions:{
        all:{label:"Full hand", sub:"Region · Full hand", title:"The whole contact surface", desc:"157 pressure points and 5 bend sensors, read as one array — where contact happens, how hard, and how it moves during a grasp.", pts:"162", press:"157", bend:"5"},
        thumb:{label:"Thumb", sub:"Region · Thumb", title:"The opposition anchor", desc:"The counter-force in nearly every precision grip. Twelve points show whether a grasp is truly opposed — or only looks that way on camera.", pts:"13", press:"12", bend:"1"},
        index:{label:"Index", sub:"Region · Index finger", title:"The precision finger", desc:"First contact in most manipulation tasks. Twelve points track fingertip load and how an object rolls during in-hand adjustment.", pts:"13", press:"12", bend:"1"},
        middle:{label:"Middle", sub:"Region · Middle finger", title:"The power carrier", desc:"The largest share of power-grip load. Its array separates a stable power grasp from a fingertip-only hold.", pts:"13", press:"12", bend:"1"},
        ring:{label:"Ring", sub:"Region · Ring finger", title:"The stabilizer", desc:"Quietly stabilizes rotation tasks — the contact transitions dexterity research cares about, and video rarely catches.", pts:"13", press:"12", bend:"1"},
        pinky:{label:"Pinky", sub:"Region · Pinky", title:"The edge guard", desc:"Seals the ulnar side of the grip, catching the early slip events that precede a dropped object.", pts:"13", press:"12", bend:"1"},
        palm:{label:"Palm", sub:"Region · Palm", title:"Where the load lands", desc:"97 points — the densest region — map load distribution and center of pressure as an object settles into the hand.", pts:"97", press:"97", bend:"0"}
      }
    },
    zh: {
      draftTag:"sensepoint.ca · 加拿大多伦多", navGap:"问题", navWho:"适合谁", navMap:"传感分布", navSpecs:"规格", navOffer:"价格与服务", navDl:"下载", navFaq:"常见问题", navHome:"首页", navProduct:"产品", navPricing:"价格", navResources:"资料", navContact:"联系", navQuote:"预约演示",
      fig01:"图 01 · 触觉数据采集单元",
      heroCap1:"SensePoint 手套 · 佩戴中", heroCap2:"概念渲染图",
      fig2b1:"图 02-B · 完整阵列，掌心面", fig2b2:"概念渲染图",
      heroH1:'每一次抓握，<br /><span class="hl">都有数据。</span>',
      heroSub:'一只<strong>柔性织物触觉手套</strong>，把人的触觉变成具身智能的训练数据——<strong>162 个传感点</strong>以 <strong>100 Hz</strong> 输出接触压力、手指弯折与手部姿态，整只手套<strong>厚度不到 2.33 mm</strong>。',
      ctaQuote:"预约在线演示", ctaDl:"下载公开版数据表", ctaMap:"看传感分布图", priceNote:"<b>硬件 US $3,000 起</b> / 只 · 数据服务在购买后另行报价 · 目前只售标准尺寸，暂不提供定制。", cesTxt:"<b>在 CES 2027 现场见</b> · 2027 年 1 月 6–9 日 · 拉斯维加斯 — 请提前预约演示时段，现场看完整数据链路。", cesBtn:"预约 CES 演示", whoH:"为采集机器人训练数据的团队而造", whoNote:"适合谁", whoLead:"SensePoint 不是通用手套。它首先为两类每天都被“缺接触数据”困扰的买家而造。", who1k:"首选 · 机器人创业公司", who1h:"具身 AI 与灵巧手团队", who1p:"你在训练操作策略，演示失败在接触而不是视觉。SensePoint 把压力、弯折与姿态与视频同步补上，让复现与训练用上机器人手真正需要的信号。", who2k:"首选 · 数据采集公司", who2h:"规模化演示数据", who2p:"你运营人类演示数据管线。一只轻薄、耐用、无线的手套，操作员能戴满全程——CSV 与原始流导出可直接进入现有标注与训练栈。", who3k:"也用于", who3h:"遥操作与手部研发", who3p:"遥操作、灵巧手验证、人体工学与装配质检——凡是接触力是你目前测不到的变量。", who4k:"诚实的适配判断", who4h:"不是力反馈，也不是动捕的替代", who4p:"SensePoint 测接触；它不追踪全身姿态，也不推手。已有动捕手套的话，这是补上的通道，不是替代。演示电话里若不适配，我们会直说。", demoH:"看数据，不只是看手套", demoNote:"演示与媒体", demoLead:"买家买的不是传感点数量，而是<strong>能训练的数据</strong>。上方抓握模拟展示了采集软件的压力热力图视图（蓝→青→绿→黄→红）。第一台量产机到多伦多后，这里会换上真实抓握的热力图录像。", demo1k:"在线演示 — 30 分钟", demo1h:"演示电话里你会看到什么", demo1p:"抓不同物体时的实时压力图、原始 16 × 16 帧、CSV 导出、与视频/动捕的同步，以及关于限制、交付与数据服务的坦诚讨论。", demo2k:"视频与样例数据", demo2h:"随第一台机器一起到来", demo2p:"第一台机器在途，2026 年 11 月底到加拿大。真实热力图视频与样例 CSV 发布到这里之前，请先预约演示——我们带你看实时软件界面，而不是拿精修渲染图冒充数据。", cmpH1:"你需要什么", cmpH2:"只有摄像头", cmpH3:"动捕手套（Manus 类）", cmpR1:"手指姿态 / 关节角", cmpR1c:"弯折 + IMU 姿态", cmpR2:"逐点接触压力", cmpYes:"是 — 157 点，0.01 N", cmpR3:"滑移 / 载荷分布", cmpYes2:"是 — 掌心 + 五指", cmpR4:"与其它设备配合", cmpR4c:"是 — 专为与视频 + 动捕搭配设计", offerH:"先硬件。需要时再加数据服务。", offerNote:"价格与服务", off1t:"硬件", off1h:"SensePoint 手套", off1p:"US $3,000 起", off1d:"每只（左或右），含采集板、电池、蓝牙接收器与采集软件。一对与多套项目价在演示电话确认——没有低于成本的隐藏起步价。", off2t:"收费服务 · 购买后", off2h:"数据服务", off2p:"按项目报价", off2d:"面向已购手套的客户：采集项目搭建、操作员流程、数据格式化与交付支持，服务于你的训练管线。此为收费服务，与硬件价分开计。", off3t:"未来", off3h:"数据集", off3p:"开发中", off3d:"高质量触觉演示数据稀缺且有价值。我们正走向面向模型团队的授权触觉数据集。欢迎在演示电话讨论早期数据合作；目前尚无数据集在售。", offNote2:"定制是未来的可选项，目前不提供。只售标准尺寸与几何。交付时间在演示电话确认——首批库存 2026 年 11 月底到多伦多。1 年有限质保。", openH:"在帮到你的地方开放，在保护产品的地方封闭。", openLead:"我们的建议——也是我们的计划——是混合式：开放集成层，让你的团队与社区不必等我们就能在 SensePoint 上构建；传感核心保持封闭，让质量与标定有人负责。", open1k:"开放", open1h:"SDK、协议与示例", open1p:"串口协议、16 × 16 数据格式、CSV 结构与集成示例都有文档、可直接读——没有黑盒。这是小团队赢得生态迭代又不送走产品的方式。", open2k:"封闭", open2h:"传感设计与标定", open2p:"传感器结构、固件核心与出厂标定保持专有。这保护数据质量、质保与未来的数据集业务——也是下方公开版数据表保留核心细节的原因。", dlH:"下载", dlNote:"公开资料", dl1k:"公开版数据表", dl1h:"SensePoint — 公开版数据表", dl1p:"可放心分享： headline 规格、系统概览、套装内容、价格下限与联系方式。有意保留：传感器结构、标定方法、固件与完整内部规格书。", dlBtn2:"下载公开版数据表 (.txt)", dl2k:"完整规格书", dl2h:"演示时提供", dl2p:"完整规格书只在演示期间/之后提供给合格买家，不公开发布。下方预约演示，并告诉我们你需要评估什么。", dl2b:"预约演示获取完整规格",
      st1:"传感点 / 每只手套", st2:"力分辨率", st3:"采样率",
      gapH:"摄像头看得见抓握，看不见力。", gapNote:"问题所在",
      gapLead:'机器人学习靠的是视频和关节角度。但操作成败发生在接触面上——每根手指用了多大力、载荷落在哪里、物体什么时候开始打滑。<strong>这些摄像头都拍不到。</strong>SensePoint 补上的正是这个通道，而且和演示本身同步。',
      gapC2h:"能复现的演示 — Touch2Robot（2026）",
      gapC2p:'让演示者实时看到机器人手的接触位置后，真机复现完成率从 <strong>37.9% 提升到 72.1%</strong>，每条可用演示只要 <strong>18.2 秒，而不是 58.6 秒</strong>。',
      fn1s:"真机复现完成率",
      mapH:"162 个点，按手分布",
      mapLead:'每根手指有 <strong>12 个压力点 + 1 个弯折传感器</strong>，掌心有 <strong>97 个</strong>。点选区域——或者跑一次抓握模拟——看抓握如何点亮整个阵列。',
      lgP:"压力点", lgB:"弯折传感器", lgC:"接触（模拟）",
      roPtsL:"总点数", roPressL:"压力", roBendL:"弯折",
      simBtn:"▶ 模拟一次抓握", simBtnStop:"■ 停止模拟", simIdle:"模拟 · 示意信号，非真实数据",
      mapN1k:"数据格式", mapN1p:"压力以 16 × 16 点阵输出，并行 IMU 四元数，串口协议开放——可直接读取，没有黑盒。",
      mapN2k:"为折腾而生", mapN2p:"通过 Z 折、揉搓与 3 MPa 下 20 万次冲击测试。面料自动回弹，上场前不需要校准仪式。",
      specSecH:"规格与系统", specH:"完整规格", specNote:"每只手套 · 左右手款",
      sgSense:"传感", sgData:"数据与采样", sgPhys:"物理", sgElec:"电源与环境",
      s1:"传感点", s2:"分布", s2v:"五指各 12 压力 + 1 弯折 · 掌心 97", s3:"单点最大量程", s4:"力分辨率", s5:"空间分辨率",
      s6:"重复性 / 一致性", s7:"响应时间", s8:"IMU", s8v:"TDK ICM-42688 · 三轴陀螺 + 三轴加速度 · 四元数",
      s9:"采样率", s9v:"100 Hz · 可定制至 600 Hz", s10:"点阵格式", s10v:"16 × 16 · 单点 8-bit", s11:"波特率", s12:"导出", s12v:"原始数据流 · CSV",
      s13:"传感器尺寸", s14:"传感区域", s15:"厚度", s16:"重量", s17:"最小折叠半径", s18:"耐久", s18v:"3 MPa 冲击 20 万次 · Z 折评级",
      s19:"防护等级", s20:"材质", s20v:"黑色透气面料 · 亲肤",
      s21:"电池", s22:"续航（蓝牙）", s23:"待机", s23v:"约 1 周 · 静置 1 分钟自动休眠", s24:"工作电压 / 电流",
      s25:"工作温度", s26:"质保", s26v:"1 年有限质保",
      sysH:"系统与软件",
      f1h:"手套", f1p:"压力 + 弯折 + IMU，在手上完成采样", f2h:"蓝牙 / USB", f2p:"无线做自由演示，有线跑长时采集",
      f3h:"采集软件", f3p:"实时 2D / 3D 压力图，录制与回放", f4h:"CSV / 原始流", f4p:"开放串口协议，8-bit 点阵帧",
      f5h:"你的训练管线", f5p:"与视频、动捕同步，训练，部署",
      kitK:"套装内容", kitC1:"组件", kitC2:"重量",
      kit1:"织物触觉手套（左或右）", kit2:"采集板（蓝牙主控）", kit3:"电池", kit4:"蓝牙接收器", kit5:"USB 拓展器", kit6:"串口数据线，2 m",
      swK:"采集软件",
      sw1:"<b>实时压力图</b> — 全阵列 2D、3D 与点阵三种视图",
      sw2:"<b>录制、存储、回放</b> — 采集后逐帧复盘每一次抓握",
      sw3:"<b>CSV 导出</b> — 原始数据一步导出，直接进你的训练栈",
      sw4:"<b>分区分析</b> — 框选区域、追踪压力中心、可替换成你的机器人 3D 模型",
      sw5:"<b>中英文界面</b> — Windows 8+ 与 macOS",
      sw6:"<b>与动捕手套互补</b> — SensePoint 补上动捕手套（Manus 类）测不到的接触通道",
      beyondH:"数采之外",
      appsLine:"同一只手套也用于遥操作、灵巧手研发验证、康复、人体工学与装配质检、假肢研究和手术培训。",
      senseOnly:"<strong>一条诚实的边界：</strong>SensePoint 只测力，不推手。想要 VR 力反馈，你需要另一种重得多的设备——电话里我们也会这样直说。",
      faqH:"常见问题",
      q1:"这只手套有力反馈吗？", a1:"没有——SensePoint 只传感：接触压力、手指弯折、手部姿态。没有执行器，才有 35.4 克和不到 2.33 mm 的厚度。",
      q2:"我能自己读原始数据吗？", a2:"可以。串口协议开放：压力以 16 × 16 点阵到达（单点 8-bit），IMU 四元数并行输出，采集软件也能导出 CSV。需要特定格式或同步信号，写在询价里即可。",
      q3:"蓝牙还是有线，怎么选？", a3:"两者都是 100 Hz。蓝牙适合自由、自然的演示（单次充电约 3.75 小时，待机约 1 周）；USB 串口由上位机供电，适合全天候采集站和固定 rig。多数数采项目采集用蓝牙、台架用 USB。",
      q4:"和动捕手套怎么配合？", a4:"两者测的是不同的东西，通常组合使用：动捕手套（Manus 类）跟踪手指姿态，SensePoint 测接触。Touch2Robot 的设备正是这个组合。已有动捕的话，SensePoint 是补上的通道，不是替代。",
      q5:"能订定制尺寸或机器人手版本吗？", a5:"目前不能。定制是未来的可选项——今天 SensePoint 只售标准尺寸与几何，这样我们才能把质量与交付支持好。演示电话里告诉我们你需要的几何，我们会记入路线图。", q8:"什么时候能拿到？从哪里发货？", a8:"首批库存 2026 年 11 月底到多伦多，从加拿大发货。你的数量对应的确切交期在演示电话确认——我们不承诺守不住的日期。", q9:"数据服务是什么？能买数据集吗？", a9:"数据服务是已购客户的收费附加项：采集项目搭建、格式化与交付支持，按项目报价。授权触觉数据集在开发中，尚未在售——早期合作请在演示电话讨论。",
      q6:"校准和耐久怎么样？", a6:"面料通过 Z 折与揉搓测试，3 MPa 下 20 万次冲击评级，回弹后不需要校准仪式。每只手套出厂前逐个传感点做有效性检测（响应与溢出阈值），再做五指力学线性测试。",
      q7:"价格怎么定？", a7:"硬件每只 US $3,000 起。一对、多套以及任何数据服务，都会在简短演示电话后给出带明细的报价——让数字对应你的管线，而不是一张通用价目表。不会有销售电话伏击。",
      ctH:"预约演示", ctK:"北美 · 销售与支持",
      ctP:"SensePoint 在北美由创始人本人对接——定规格、测数据链路的人，直接支持你的部署。",
      ctLoc:"加拿大多伦多 · 东部时间",
      ctNick:'主要联系 · <a href="mailto:nick@sensepoint.ca"><b>nick@sensepoint.ca</b></a>',
      ctInfo:'一般咨询 · <a href="mailto:info@sensepoint.ca"><b>info@sensepoint.ca</b></a>',
      ctMail:"可以直接发邮件到上面任一地址，也可以用右侧表单生成演示预约单，它会在你的邮件应用里打开、收件人已填好，点发送即可。", ctLegal:"由 15921759 Canada Inc. 运营 · 加拿大多伦多", mailBtn:"把这封发给 SensePoint →",
      fmName:"你的姓名 *", fmCompany:"公司 / 实验室", fmEmail:"工作邮箱 *", fmUse:"主要用途", fmQty:"数量",
      fmMsg:"你在采集什么？时间线如何？", fmBtn:"生成我的演示预约单 →",
      u1:"AI 数据采集", u2:"遥操作", u3:"灵巧手研发", u4:"康复 / 人体工学", u5:"其他",
      n1:"单只（左或右）", n2:"一对", n3:"3–10 只", n4:"10 只以上 / 项目",
      sumK:"你的演示预约单 · 用邮件发送，或复制 / 下载", copyBtn:"复制预约单", dlBtn:"下载 .txt",
      ft1:"为具身智能而生的柔性触觉传感", ft2:"15921759 Canada Inc. · 加拿大多伦多",
      copied:"已复制 ✓", copyFail:"复制失败 · 请手动选中文本复制",
      regions:{
        all:{label:"整手", sub:"区域 · 整只手", title:"完整的接触面", desc:"157 个压力点和 5 个弯折传感器作为一个阵列读取：接触在哪里、用了多大力、抓握中如何移动。", pts:"162", press:"157", bend:"5"},
        thumb:{label:"拇指", sub:"区域 · 拇指", title:"对掌的锚点", desc:"几乎每次精密抓握的反作用力都由拇指承担。12 个点能看出抓握是真的对掌，还是只在镜头里像。", pts:"13", press:"12", bend:"1"},
        index:{label:"食指", sub:"区域 · 食指", title:"精密操作的主力", desc:"多数操作任务的第一次接触。12 个点追踪指尖载荷与物体在手内调整时的滚动。", pts:"13", press:"12", bend:"1"},
        middle:{label:"中指", sub:"区域 · 中指", title:"力量的承担者", desc:"承担力量型抓握中最大份额的载荷。它的阵列能区分稳定的全手抓握和只有指尖在使劲。", pts:"13", press:"12", bend:"1"},
        ring:{label:"无名指", sub:"区域 · 无名指", title:"稳定器", desc:"默默稳定旋转类任务——正是灵巧操作研究最关心、视频最容易漏掉的接触转换。", pts:"13", press:"12", bend:"1"},
        pinky:{label:"小指", sub:"区域 · 小指", title:"边缘的守卫", desc:"封住抓握的尺侧边缘，捕捉物体掉落前最早出现的滑移信号。", pts:"13", press:"12", bend:"1"},
        palm:{label:"掌心", sub:"区域 · 掌心", title:"载荷落下的地方", desc:"97 个点是全阵列最密的区域，描出载荷分布与压力中心，看物体如何沉进手里。", pts:"97", press:"97", bend:"0"}
      }
    }
  };

  function applyLang(lang){
    LANG = lang;
    document.documentElement.lang = (lang === "zh") ? "zh-CN" : "en";
    var dict = T[lang];
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function(el){
      var k = el.getAttribute("data-i18n-html");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    var langEnEl = document.getElementById("langEn");
    var langZhEl = document.getElementById("langZh");
    if (langEnEl) langEnEl.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    if (langZhEl) langZhEl.setAttribute("aria-pressed", lang === "zh" ? "true" : "false");
    if (document.getElementById("regionBtns")){ buildRegionBtns(); setRegion(currentRegion, true); }
    var simBtnEl = document.getElementById("simBtn");
    if (!simOn && simBtnEl) simBtnEl.textContent = dict.simBtn;
  }
  var langEnBtn = document.getElementById("langEn");
  if (langEnBtn) langEnBtn.addEventListener("click", function(){ applyLang("en"); });
  var langZhBtn = document.getElementById("langZh");
  if (langZhBtn) langZhBtn.addEventListener("click", function(){ applyLang("zh"); });

  /* ============ sensor map ============ */
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("handSvg");
  var dots = [];
  var bends = [];

  function mk(tag, attrs, parent){
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(el);
    return el;
  }
  if (svg) {
  /* hand silhouette — palm up, thumb on the left */
  var HAND_PATH = "M148 478 L146 356 C144 330 128 318 112 300 C88 274 62 252 52 234 C46 221 51 207 63 203 C77 198 97 213 111 232 C123 249 129 253 133 245 L135 132 C136 109 165 109 166 132 L168 238 C169 249 177 249 179 238 L181 102 C182 75 211 75 212 102 L214 238 C215 249 223 249 225 238 L219 118 C220 93 247 93 248 118 L250 242 C251 252 259 252 261 242 L255 152 C256 128 281 128 282 152 L285 300 C289 362 285 424 283 478 Z";

  var defs = mk("defs", {});
  var grad = mk("linearGradient", {id:"fabric", x1:"0", y1:"0", x2:"1", y2:"1"}, defs);
  mk("stop", {offset:"0", "stop-color":"#2b2d31"}, grad);
  mk("stop", {offset:".55", "stop-color":"#191a1e"}, grad);
  mk("stop", {offset:"1", "stop-color":"#0f1013"}, grad);
  var scanG = mk("linearGradient", {id:"scanGrad", x1:"0", y1:"0", x2:"0", y2:"1"}, defs);
  mk("stop", {offset:"0", "stop-color":"#00bcf2", "stop-opacity":"0"}, scanG);
  mk("stop", {offset:".72", "stop-color":"#00bcf2", "stop-opacity":".16"}, scanG);
  mk("stop", {offset:"1", "stop-color":"#00bcf2", "stop-opacity":".5"}, scanG);
  var clip = mk("clipPath", {id:"handClip"}, defs);
  mk("path", {d:HAND_PATH}, clip);

  mk("path", {d:HAND_PATH, "class":"hand-shadow", transform:"translate(4 8)"});
  mk("path", {d:HAND_PATH, "class":"hand-body", fill:"url(#fabric)"});
  mk("path", {d:HAND_PATH, "class":"hand-stitch", transform:"translate(200 280) scale(.962) translate(-200 -280)"});

  /* wrist acquisition module */
  mk("rect", {x:174, y:428, width:56, height:36, rx:7, "class":"wrist-mod"});
  mk("line", {x1:186, y1:428, x2:186, y2:464, "class":"wrist-line"});
  mk("line", {x1:218, y1:428, x2:218, y2:464, "class":"wrist-line"});
  mk("circle", {cx:202, cy:446, r:3.2, fill:"#00bcf2"});

  var bendLayer = mk("g", {"clip-path":"url(#handClip)"});
  var dotLayer = mk("g", {"clip-path":"url(#handClip)"});

  /* zone colours — identity core palette, one core colour per finger:
     thumb Green 355, index Red 185, middle Process Cyan, ring Blue 660,
     pinky Purple 258 */
  var ZONE = {thumb:"#009e49", index:"#e81123", middle:"#00bcf2", ring:"#4668c5", pinky:"#9b4f96"};

  /* one sensing point, the way it actually appears on the glove: a tiny
     pale white dot on black fabric — flat, faint, nothing raised */
  function makeDot(x, y, region){
    var c = mk("circle", {cx:x.toFixed(1), cy:y.toFixed(1), r:2.6, "class":"pt"}, dotLayer);
    dots.push({el:c, x:x, y:y, region:region});
  }
  var rings = [];
  var skel = null;
  var scanBand = null;

  /* finger axes: base (ax, ay) to tip (bx, by); half-width w */
  var FINGERS = {
    thumb:  {ax:126, ay:294, bx:70,  by:224, w:13},
    index:  {ax:150, ay:236, bx:150, by:120, w:12},
    middle: {ax:196, ay:236, bx:196, by:94,  w:12},
    ring:   {ax:233, ay:236, bx:233, by:112, w:11},
    pinky:  {ax:268, ay:236, bx:268, by:144, w:10}
  };
  Object.keys(FINGERS).forEach(function(name){
    var f = FINGERS[name];
    var dx = f.bx - f.ax, dy = f.by - f.ay;
    var len = Math.sqrt(dx * dx + dy * dy);
    var ux = dx / len, uy = dy / len, px = -uy, py = ux;
    /* bend sensor — the solid zone-colour block at the finger base,
       exactly as drawn on the spec sheet's mapping diagram */
    var bcx = f.ax + dx * 0.05, bcy = f.ay + dy * 0.05;
    var ang = Math.atan2(dy, dx) * 180 / Math.PI;
    var b = mk("rect", {x:(-f.w * 0.88).toFixed(1), y:-4.5, width:(f.w * 1.76).toFixed(1), height:9, rx:3, "class":"bend", fill:ZONE[name],
      transform:"translate(" + bcx.toFixed(1) + " " + bcy.toFixed(1) + ") rotate(" + ang.toFixed(1) + ")"}, bendLayer);
    bends.push({el:b, region:name});
    /* 12 pressure points per finger — 3 columns x 4 rows of tiny white
       dots running the length of the finger, per the dimension drawing */
    [0.24, 0.46, 0.68, 0.90].forEach(function(ct){
      var cx = f.ax + dx * ct, cy = f.ay + dy * ct;
      var side = f.w * 0.44;
      [-1, 0, 1].forEach(function(o){
        makeDot(cx + px * side * o, cy + py * side * o, name);
      });
    });
  });

  /* palm — 97 points in 6 curved arcs that follow the palm's shape,
     as drawn on the dimension sheet — not a rectangular grid.
     Arc counts 13 + 15 + 16 + 17 + 18 + 18 = 97 */
  var ARCS = [
    {y:270, half:44, n:13},
    {y:288, half:52, n:15},
    {y:306, half:57, n:16},
    {y:324, half:60, n:17},
    {y:342, half:61, n:18},
    {y:360, half:58, n:18}
  ];
  ARCS.forEach(function(a){
    for (var i = 0; i < a.n; i++){
      var u = a.n === 1 ? 0 : -1 + 2 * i / (a.n - 1);
      var x = 206 + u * a.half;
      var y = a.y + 6 * (1 - u * u);
      makeDot(x, y, "palm");
    }
  });

  /* AI overlay: scan sweep, tracking frame, pose skeleton, pulse rings */
  var scanLayer = mk("g", {"clip-path":"url(#handClip)"});
  scanBand = mk("rect", {x:30, y:52, width:280, height:42, fill:"url(#scanGrad)", "class":"scan-band"}, scanLayer);
  var aiG = mk("g", {});
  (function(){
    var x0 = 30, y0 = 54, x1 = 312, y1 = 482, c = 24;
    function corner(x, y, sx, sy){
      mk("path", {d:"M" + (x + sx * c) + " " + y + " L" + x + " " + y + " L" + x + " " + (y + sy * c), "class":"ai-frame"}, aiG);
    }
    corner(x0, y0, 1, 1); corner(x1, y0, -1, 1); corner(x0, y1, 1, -1); corner(x1, y1, -1, -1);
    var t1 = mk("text", {x:x0 + 2, y:y0 - 8, "class":"ai-tag"}, aiG);
    t1.textContent = "AI tracking · 162 points";
    var t2 = mk("text", {x:x1 - 2, y:y0 - 8, "class":"ai-tag", "text-anchor":"end"}, aiG);
    t2.textContent = "100 Hz";
  })();
  skel = mk("g", {opacity:0, style:"transition:opacity .5s"});
  (function(){
    var P = [[202,430],[205,352],[150,262],[196,256],[238,258],[272,268],
      [150,196],[150,150],[150,116],[196,186],[196,128],[196,90],[233,190],[233,136],[233,108],
      [268,198],[268,152],[268,140],[128,290],[96,258],[68,220]];
    var B = [[0,1],[1,2],[1,3],[1,4],[1,5],[2,6],[6,7],[7,8],[3,9],[9,10],[10,11],
      [4,12],[12,13],[13,14],[5,15],[15,16],[16,17],[0,18],[18,19],[19,20]];
    B.forEach(function(pr){
      mk("line", {x1:P[pr[0]][0], y1:P[pr[0]][1], x2:P[pr[1]][0], y2:P[pr[1]][1], "class":"ai-line"}, skel);
    });
    P.forEach(function(p){ mk("circle", {cx:p[0], cy:p[1], r:3, "class":"ai-node"}, skel); });
  })();
  [[150,108],[196,82],[233,100],[268,132],[64,214],[205,338]].forEach(function(p){
    rings.push(mk("circle", {cx:p[0], cy:p[1], r:7, "class":"pulse-ring"}, aiG));
  });

  }

  var currentRegion = "all";
  var regionBtnsEl = document.getElementById("regionBtns");
  var ORDER = ["all","thumb","index","middle","ring","pinky","palm"];
  function buildRegionBtns(){
    regionBtnsEl.innerHTML = "";
    ORDER.forEach(function(r){
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = T[LANG].regions[r].label;
      b.setAttribute("aria-pressed", r === currentRegion ? "true" : "false");
      b.addEventListener("click", function(){ setRegion(r); });
      regionBtnsEl.appendChild(b);
    });
  }
  function setRegion(r, skipBtns){
    currentRegion = r;
    var info = T[LANG].regions[r];
    document.getElementById("roSub").textContent = info.sub;
    document.getElementById("roTitle").textContent = info.title;
    document.getElementById("roDesc").textContent = info.desc;
    document.getElementById("roPts").textContent = info.pts;
    document.getElementById("roPress").textContent = info.press;
    document.getElementById("roBend").textContent = info.bend;
    dots.forEach(function(d){
      if (r === "all"){ d.el.style.opacity = "1"; d.el.style.fill = ""; }
      else if (d.region === r){ d.el.style.opacity = "1"; d.el.style.fill = (r === "palm") ? "#fcd116" : ZONE[r]; }
      else { d.el.style.opacity = "0.14"; d.el.style.fill = ""; }
    });
    bends.forEach(function(b){ b.el.style.opacity = (r === "all" || b.region === r) ? "1" : "0.14"; });
    if (!skipBtns) buildRegionBtns();
    else {
      Array.prototype.forEach.call(regionBtnsEl.children, function(b, i){
        b.setAttribute("aria-pressed", ORDER[i] === r ? "true" : "false");
      });
    }
  }

  /* ============ grip simulation ============ */
  var simOn = false, simRAF = null, simT0 = 0, ringTimer = null;
  var CENTERS = [
    {x:150, y:112, s:22}, {x:196, y:88, s:22}, {x:233, y:106, s:22}, {x:268, y:138, s:19},
    {x:66, y:218, s:24}, {x:208, y:330, s:70}, {x:158, y:330, s:34}, {x:258, y:336, s:34}
  ];
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mixColor(t){
    // the capture software's pressure scale, in identity core colours:
    // Blue 660 -> Process Cyan -> Green 355 -> Yellow 116 -> Orange 144 -> Red 185
    var STOPS = [[70,104,197],[0,188,242],[0,158,73],[252,209,22],[255,140,0],[232,17,35]];
    var POS = [0, 0.25, 0.45, 0.65, 0.82, 1];
    function lerp(a,b,u){ return Math.round(a + (b - a) * u); }
    var i = 0;
    while (i < POS.length - 2 && t > POS[i + 1]) i++;
    var u = (t - POS[i]) / (POS[i + 1] - POS[i]);
    var a = STOPS[i], b = STOPS[i + 1];
    return "rgb(" + lerp(a[0],b[0],u) + "," + lerp(a[1],b[1],u) + "," + lerp(a[2],b[2],u) + ")";
  }
  function simFrame(ts){
    if (!simOn) return;
    var t = ((ts - simT0) % 3400) / 3400;
    var env = t < 0.3 ? t / 0.3 : (t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3);
    var peak = 0;
    dots.forEach(function(d){
      var best = 0;
      for (var i = 0; i < CENTERS.length; i++){
        var c = CENTERS[i];
        var dx = d.x - c.x, dy = d.y - c.y;
        var v = Math.exp(-(dx*dx + dy*dy) / (2 * c.s * c.s));
        if (v > best) best = v;
      }
      var val = Math.min(1, best * env * 1.15);
      if (val > peak) peak = val;
      d.el.style.fill = mixColor(val);
      d.el.setAttribute("r", (2.6 + 3.6 * val).toFixed(2));
    });
    document.getElementById("simStatus").textContent =
      (LANG === "zh" ? "模拟运行中 · 已追踪抓握 · 峰值 " : "Live · Grip tracked · Peak ") + (peak * 11.42).toFixed(1) + " N/cm² · 100 Hz";
    simRAF = requestAnimationFrame(simFrame);
  }
  function triggerRings(){
    rings.forEach(function(r, i){
      setTimeout(function(){
        r.classList.remove("go");
        setTimeout(function(){ r.classList.add("go"); }, 40);
      }, i * 130);
    });
  }
  function aiOn(){
    if (scanBand) scanBand.classList.add("go");
    if (skel) skel.setAttribute("opacity", "0.9");
    triggerRings();
  }
  function aiOff(){
    if (scanBand) scanBand.classList.remove("go");
    if (skel) skel.setAttribute("opacity", "0");
    rings.forEach(function(r){ r.classList.remove("go"); });
    if (ringTimer){ clearInterval(ringTimer); ringTimer = null; }
  }
  var simBtnEl2 = document.getElementById("simBtn");
  if (simBtnEl2) { simBtnEl2.addEventListener("click", function(){
    var dict = T[LANG];
    if (simOn){
      simOn = false;
      cancelAnimationFrame(simRAF);
      aiOff();
      dots.forEach(function(d){ d.el.setAttribute("r", 2.6); });
      setRegion(currentRegion, true);
      this.textContent = dict.simBtn;
      document.getElementById("simStatus").textContent = dict.simIdle;
    } else {
      simOn = true;
      simT0 = performance.now();
      this.textContent = dict.simBtnStop;
      aiOn();
      if (reduced){
        simFrame(simT0 + 1200);
        simOn = false;
        this.textContent = dict.simBtn;
        document.getElementById("simStatus").textContent = dict.simIdle + (LANG === "zh" ? " · 静态帧" : " · Static frame");
        return;
      }
      ringTimer = setInterval(triggerRings, 1500);
      simRAF = requestAnimationFrame(simFrame);
    }
  });
  }

  /* ============ RFQ form ============ */
  var lastSummary = "";
  var rfqFormEl = document.getElementById("rfqForm");
  if (rfqFormEl) { rfqFormEl.addEventListener("submit", function(e){
    e.preventDefault();
    var g = function(id){ return document.getElementById(id).value.trim(); };
    var lines = [
      "SensePoint — Demo Request / 演示预约",
      "sensepoint.ca",
      "— — —",
      "Name: " + g("fName"),
      "Company: " + (g("fCompany") || "—"),
      "Email: " + g("fEmail"),
      "Use case: " + document.getElementById("fUse").value,
      "Quantity: " + document.getElementById("fQty").value,
      "Message: " + (g("fMsg") || "—")
    ];
    lastSummary = lines.join("\n");
    document.getElementById("summaryText").textContent = lastSummary;
    document.getElementById("mailBtn").href = "mailto:nick@sensepoint.ca?subject=" + encodeURIComponent("SensePoint demo request — " + (g("fCompany") || g("fName"))) + "&body=" + encodeURIComponent(lastSummary);
    document.getElementById("summaryBox").classList.add("show");
    document.getElementById("copyStatus").textContent = "";
    document.getElementById("summaryBox").scrollIntoView({behavior: reduced ? "auto" : "smooth", block: "nearest"});
  });
  }
  var copyBtnEl = document.getElementById("copyBtn");
  if (copyBtnEl) { copyBtnEl.addEventListener("click", function(){
    var st = document.getElementById("copyStatus");
    function done(ok){ st.textContent = ok ? T[LANG].copied : T[LANG].copyFail; }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastSummary).then(function(){ done(true); }, function(){ done(false); });
    } else { done(false); }
  });
  }
  var dlBtnEl = document.getElementById("dlBtn");
  if (dlBtnEl) { dlBtnEl.addEventListener("click", function(){
    var blob = new Blob([lastSummary], {type:"text/plain;charset=utf-8"});
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "sensepoint-quote-request.txt";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
  });
  }

  var dlBtn2 = document.getElementById("dlSheetBtn");
  if (dlBtn2) dlBtn2.addEventListener("click", function(){
    var txt = ["SensePoint — Public Datasheet","sensepoint.ca · 15921759 Canada Inc., Toronto, Canada","","WHAT IT IS","Flexible fabric tactile glove that turns human touch into training data for physical AI.","","HEADLINE SPECS (public)","- 162 sensing points per glove (157 pressure + 5 bend)","- Force resolution: 0.01 N · Max range per point: 350 N","- Streaming: 100 Hz (Bluetooth or USB) · Array: 16 x 16, 8-bit per point","- Thickness: <=2.33 mm · Glove weight: 35.4 g","- IMU: 3-axis gyro + accelerometer, quaternion output","- Battery: 3.7 V 300 mAh · ~3.75 h Bluetooth runtime · ~1 week standby","- Export: raw stream + CSV · Capture software: Windows / macOS, EN / ZH","","IN THE KIT","Glove (L or R), acquisition board, battery, Bluetooth receiver, USB hub, 2 m serial cable.","","PRICING","Hardware from US $3,000+ per glove. Data services are a paid add-on for owners, quoted per program. Customisation is not offered at this time.","","WITHHELD FROM THIS PUBLIC SHEET","Sensor construction, calibration method, firmware core and the full internal spec book are shared with qualified buyers on a demo call only.","","BOOK A DEMO","nick@sensepoint.ca · info@sensepoint.ca · sensepoint.ca"].join("\n");
    var blob = new Blob([txt], {type:"text/plain;charset=utf-8"});
    var url = URL.createObjectURL(blob); var a = document.createElement("a");
    a.href = url; a.download = "SensePoint-Public-Datasheet.txt"; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
  });

  if (document.getElementById("regionBtns")){ buildRegionBtns(); setRegion("all", true); }
})();
