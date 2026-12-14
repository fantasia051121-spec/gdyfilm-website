/** 60 秒选型器的 7 语种文案与步骤定义。
 * 独立字典而非改 messages/*.json：新增能力一次上线，不动既有翻译文件与每日发文链路。
 * 匹配只基于英文参数文本（products.json 的英文版），展示用本地化名称，保证 7 语种结果一致。 */

export type SelectorOption = { value: string; keywords: string[] };
export type SelectorStep = { key: string; weight: number; options: SelectorOption[] };

export const SELECTOR_STEPS: SelectorStep[] = [
  {
    key: "substrate",
    weight: 3,
    options: [
      { value: "steel", keywords: ["stainless", "steel", "coil", "galvanized", "metal sheet"] },
      { value: "aluminum", keywords: ["aluminum", "aluminium", "profile", "aluminium profile"] },
      { value: "glass", keywords: ["glass", "cover glass", "panel", "window"] },
      { value: "plastic", keywords: ["plastic", "acrylic", "pmma", "abs", "pc ", "polycarbonate"] },
      { value: "electronics", keywords: ["electronics", "screen", "touch", "ito", "light guide", "display", "lcd", "optical"] },
      { value: "building", keywords: ["building", "construction", "tile", "furniture", "board", "stone"] },
    ],
  },
  {
    key: "surface",
    weight: 2,
    options: [
      { value: "mirror", keywords: ["mirror", "high gloss", "glossy", "polished"] },
      { value: "brushed", keywords: ["brushed", "matte", "frosted", "textured"] },
      { value: "coated", keywords: ["coated", "painted", "printed", "color", "colour", "lacquer"] },
      { value: "smooth", keywords: ["smooth", "flat", "plain", "transparent"] },
    ],
  },
  {
    key: "process",
    weight: 3,
    options: [
      { value: "transport", keywords: ["transport", "storage", "warehouse", "packing", "packaging", "shipping"] },
      { value: "bending", keywords: ["bending", "stamping", "forming", "deep draw", "press", "fabrication"] },
      { value: "laser", keywords: ["laser", "cutting", "cut-to-length", "slitting"] },
      { value: "heat", keywords: ["high temperature", "heat", "thermal", "process", "curing", "baking"] },
      { value: "outdoor", keywords: ["outdoor", "uv", "weather", "humidity", "salt spray", "anti-uv"] },
    ],
  },
  {
    key: "dwell",
    weight: 1.5,
    options: [
      { value: "short", keywords: ["short term", "temporary", "quick"] },
      { value: "medium", keywords: ["month", "storage", "shelf", "dwell"] },
      { value: "long", keywords: ["long term", "6 month", "12 month", "humid", "high humidity", "ageing"] },
    ],
  },
  {
    key: "tack",
    weight: 1,
    options: [
      { value: "low", keywords: ["low tack", "low adhesion", "easy peel", "light"] },
      { value: "medium", keywords: ["medium tack", "medium adhesion", "medium", "general"] },
      { value: "high", keywords: ["high tack", "high adhesion", "strong", "heavy"] },
    ],
  },
];

export const SELECTOR_LOCALES = ["zh", "en", "vi", "th", "id", "ms", "ar"] as const;

type Dict = {
  metaTitle: string;
  metaDesc: string;
  navLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  stepLabels: string[];
  stepTitles: string[];
  stepHints: string[];
  options: string[][];
  next: string;
  back: string;
  resultTitle: string;
  resultIntro: string;
  matchOn: string;
  viewProduct: string;
  requestSample: string;
  disclaimer: string;
  reset: string;
  noMatch: string;
  stepOf: string;
};

export const SELECTOR_I18N: Record<string, Dict> = {
  en: {
    metaTitle: "Find My Film in 60s | GDY Protective Film Selector",
    metaDesc: "Answer five questions about substrate, surface, process, dwell time and tack to get 2-3 matching protective film models, then request free samples.",
    navLabel: "Film Selector",
    badge: "60-SECOND SELECTOR",
    title: "Find the right film in 60 seconds",
    subtitle: "Five questions about your substrate, surface, process, storage and peel window. We match them against the published parameters of 72 active models.",
    stepLabels: ["Substrate", "Surface", "Process", "Dwell", "Tack"],
    stepTitles: ["What are you protecting?", "What is the surface finish?", "What will the film go through?", "How long will it stay on?", "Which peel window do you want?"],
    stepHints: ["Pick the base material closest to your part.", "Surface energy changes the adhesive choice.", "Processing decides thickness and heat resistance.", "Dwell time drives adhesion growth.", "Lower tack lifts, higher tack risks residue."],
    options: [
      ["Stainless steel / coil", "Aluminium / profiles", "Glass / panels", "Plastic / acrylic", "Electronics / displays", "Building materials"],
      ["Mirror / high gloss", "Brushed / matte", "Coated / painted / printed", "Smooth / transparent"],
      ["Transport & storage", "Bending / stamping", "Laser / cutting", "High-temperature process", "Outdoor / UV / humidity"],
      ["Under 1 month", "1–6 months", "6+ months or hot & humid"],
      ["Low tack (easy peel)", "Medium tack", "High tack"],
    ],
    next: "Next", back: "Back",
    resultTitle: "Your matched models",
    resultIntro: "Ranked by how often each model's published applications and parameters match your answers.",
    matchOn: "Matched on", viewProduct: "View model", requestSample: "Request free sample",
    disclaimer: "Matching uses published model parameters and typical applications, not a lab test on your part. Always validate on the real substrate with a free sample before a bulk order.",
    reset: "Start again", noMatch: "No model is a close fit — send us your application and we will recommend one.",
    stepOf: "Step {n} of 5",
  },
  zh: {
    metaTitle: "60 秒选膜 | 光大远保护膜选型器",
    metaDesc: "回答基材、表面、工艺、存放时长与剥离力五个问题，从 72 个在产型号中匹配 2–3 个候选，并直接申请免费样品。",
    navLabel: "60 秒选膜",
    badge: "60 秒选型",
    title: "60 秒找到合适的保护膜",
    subtitle: "五个问题：基材、表面状态、加工工艺、存放时长、剥离力窗口。我们按 72 个在产型号已公开的参数与典型应用做匹配。",
    stepLabels: ["基材", "表面", "工艺", "存放", "粘力"],
    stepTitles: ["要保护的是什么材料？", "表面是什么状态？", "膜要经历哪些工序？", "贴膜后存放多久？", "希望怎样的剥离力？"],
    stepHints: ["选最接近的被贴基材。", "表面能不同，胶系选择也不同。", "加工方式决定厚度与耐温要求。", "存放时间会影响粘力增长。", "粘力太低会翘边，太高易残胶。"],
    options: [
      ["不锈钢 / 钢卷", "铝材 / 铝型材", "玻璃 / 面板", "塑胶 / 亚克力", "电子 / 显示屏", "建材 / 板材"],
      ["镜面 / 高光", "拉丝 / 磨砂", "喷涂 / 彩涂 / 印刷", "光面 / 透明"],
      ["运输与仓储", "冲压 / 折弯", "激光 / 切割", "高温制程", "户外 / 紫外 / 湿热"],
      ["1 个月以内", "1–6 个月", "6 个月以上或高温高湿"],
      ["低粘（易撕）", "中粘", "高粘"],
    ],
    next: "下一步", back: "上一步",
    resultTitle: "匹配到的型号",
    resultIntro: "按各型号已公开的应用与参数命中程度排序。",
    matchOn: "命中维度", viewProduct: "查看型号", requestSample: "申请免费样品",
    disclaimer: "匹配依据为已公开的型号参数与典型应用，不是对您工件的实测。批量订购前请务必用免费样品在实际基材上验证。",
    reset: "重新选择", noMatch: "没有接近的型号——把您的应用发给我们，我们帮您推荐。",
    stepOf: "第 {n} / 5 步",
  },
  vi: {
    metaTitle: "Chọn màng trong 60 giây | GDY",
    metaDesc: "Trả lời 5 câu về vật liệu nền, bề mặt, quy trình, thời gian lưu kho và lực bóc để nhận 2–3 mã màng bảo vệ phù hợp, sau đó yêu cầu mẫu miễn phí.",
    navLabel: "Chọn màng 60s",
    badge: "CHỌN TRONG 60 GIÂY",
    title: "Tìm đúng màng bảo vệ trong 60 giây",
    subtitle: "Năm câu hỏi về vật liệu nền, bề mặt, quy trình, thời gian dán và lực bóc, đối chiếu với thông số đã công bố của 72 mã đang sản xuất.",
    stepLabels: ["Vật liệu", "Bề mặt", "Quy trình", "Lưu kho", "Lực bóc"],
    stepTitles: ["Bạn cần bảo vệ vật liệu gì?", "Bề mặt ở trạng thái nào?", "Màng phải qua những công đoạn nào?", "Dán trong bao lâu?", "Mong muốn lực bóc nào?"],
    stepHints: ["Chọn vật liệu nền gần nhất.", "Năng lượng bề mặt quyết định loại keo.", "Gia công quyết định độ dày và chịu nhiệt.", "Thời gian lưu kho làm tăng độ bám.", "Keo nhẹ dễ bong, keo mạnh dễ để lại cặn."],
    options: [
      ["Inox / thép cuộn", "Nhôm / thanh nhôm", "Kính / tấm panel", "Nhựa / acrylic", "Điện tử / màn hình", "Vật liệu xây dựng"],
      ["Gương / bóng cao", "Xước mờ / mờ", "Sơn phủ / in ấn", "Phẳng / trong suốt"],
      ["Vận chuyển & lưu kho", "Uốn / dập", "Laser / cắt", "Quy trình nhiệt độ cao", "Ngoài trời / UV / ẩm"],
      ["Dưới 1 tháng", "1–6 tháng", "Trên 6 tháng hoặc nóng ẩm"],
      ["Keo nhẹ (dễ bóc)", "Keo trung bình", "Keo mạnh"],
    ],
    next: "Tiếp", back: "Quay lại",
    resultTitle: "Các mã phù hợp",
    resultIntro: "Xếp hạng theo mức độ trùng với ứng dụng và thông số đã công bố của từng mã.",
    matchOn: "Trùng ở", viewProduct: "Xem mã", requestSample: "Yêu cầu mẫu miễn phí",
    disclaimer: "Kết quả dựa trên thông số và ứng dụng điển hình đã công bố, không phải thử nghiệm trên sản phẩm của bạn. Hãy kiểm chứng bằng mẫu miễn phí trên vật liệu thật trước khi đặt số lượng lớn.",
    reset: "Chọn lại", noMatch: "Không có mã nào sát — gửi ứng dụng cho chúng tôi để được tư vấn.",
    stepOf: "Bước {n} / 5",
  },
  th: {
    metaTitle: "เลือกฟิล์มใน 60 วินาที | GDY",
    metaDesc: "ตอบ 5 คำถามเกี่ยวกับวัสดุ พื้นผิว กระบวนการ ระยะเวลา และแรงลอก เพื่อรับรุ่นฟิล์มที่ตรงกัน 2–3 รุ่น พร้อมขอตัวอย่างฟรี",
    navLabel: "เลือกฟิล์ม 60 วิ",
    badge: "เลือกใน 60 วินาที",
    title: "หาฟิล์มที่เหมาะใน 60 วินาที",
    subtitle: "ห้าคำถามเกี่ยวกับวัสดุรองรับ สภาพผิว กระบวนการ ระยะเวลาแปะ และช่วงแรงลอก เทียบกับพารามิเตอร์ที่เผยแพร่ของ 72 รุ่น",
    stepLabels: ["วัสดุ", "พื้นผิว", "กระบวนการ", "ระยะเวลา", "แรงลอก"],
    stepTitles: ["ต้องปกป้องวัสดุอะไร?", "สภาพผิวเป็นแบบไหน?", "ฟิล์มต้องผ่านกระบวนการอะไร?", "แปะทิ้งไว้นานแค่ไหน?", "ต้องการช่วงแรงลอกแบบใด?"],
    stepHints: ["เลือกวัสดุที่ใกล้เคียงที่สุด", "พลังงานผิวมีผลต่อชนิดกาว", "กระบวนการกำหนดความหนาและทนความร้อน", "ระยะเวลาทำให้แรงยึดติดเพิ่มขึ้น", "กาวอ่อนลอกง่าย กาวแรงเสี่ยงคราบกาว"],
    options: [
      ["สแตนเลส / คอยล์", "อลูมิเนียม / โปรไฟล์", "กระจก / แผง", "พลาสติก / อะคริลิก", "อิเล็กทรอนิกส์ / จอ", "วัสดุก่อสร้าง"],
      ["เงากระจก / เงาสูง", "ขัดลาย / ด้าน", "เคลือบสี / พิมพ์", "เรียบ / ใส"],
      ["ขนส่งและจัดเก็บ", "ดัด / ปั๊มขึ้นรูป", "เลเซอร์ / ตัด", "กระบวนการอุณหภูมิสูง", "กลางแจ้ง / UV / ชื้น"],
      ["น้อยกว่า 1 เดือน", "1–6 เดือน", "เกิน 6 เดือนหรือร้อนชื้น"],
      ["กาวอ่อน (ลอกง่าย)", "กาวปานกลาง", "กาวแรง"],
    ],
    next: "ถัดไป", back: "ย้อนกลับ",
    resultTitle: "รุ่นที่ตรงกับคุณ",
    resultIntro: "เรียงตามความตรงกับการใช้งานและพารามิเตอร์ที่เผยแพร่ของแต่ละรุ่น",
    matchOn: "ตรงกับ", viewProduct: "ดูรุ่น", requestSample: "ขอตัวอย่างฟรี",
    disclaimer: "ผลลัพธ์อิงพารามิเตอร์และการใช้งานทั่วไปที่เผยแพร่ ไม่ใช่การทดสอบบนชิ้นงานของคุณ ควรตรวจสอบด้วยตัวอย่างฟรีบนวัสดุจริงก่อนสั่งจำนวนมาก",
    reset: "เริ่มใหม่", noMatch: "ไม่มีรุ่นที่ใกล้เคียง — ส่งข้อมูลการใช้งานมาให้เราช่วยแนะนำ",
    stepOf: "ขั้นตอนที่ {n} / 5",
  },
  id: {
    metaTitle: "Pilih Film dalam 60 Detik | GDY",
    metaDesc: "Jawab 5 pertanyaan tentang material, permukaan, proses, lama penyimpanan dan daya lepas untuk mendapat 2–3 model film pelindung, lalu minta sampel gratis.",
    navLabel: "Pilih Film 60d",
    badge: "PILIH DALAM 60 DETIK",
    title: "Temukan film yang tepat dalam 60 detik",
    subtitle: "Lima pertanyaan tentang material, permukaan, proses, lama tempel dan jendela daya lepas, dicocokkan dengan parameter 72 model aktif.",
    stepLabels: ["Material", "Permukaan", "Proses", "Penyimpanan", "Daya lepas"],
    stepTitles: ["Material apa yang dilindungi?", "Bagaimana kondisi permukaannya?", "Proses apa yang akan dilalui?", "Berapa lama film menempel?", "Jendela daya lepas mana yang diinginkan?"],
    stepHints: ["Pilih material yang paling mendekati.", "Energi permukaan menentukan jenis perekat.", "Proses menentukan ketebalan dan tahan panas.", "Lama simpan menaikkan daya rekat.", "Daya lepas rendah mudah terangkat, tinggi berisiko residu."],
    options: [
      ["Stainless / koil baja", "Aluminium / profil", "Kaca / panel", "Plastik / akrilik", "Elektronik / layar", "Material bangunan"],
      ["Cermin / gloss tinggi", "Brushed / doff", "Dilapisi / dicetak", "Rata / transparan"],
      ["Transport & penyimpanan", "Tekuk / stamping", "Laser / potong", "Proses suhu tinggi", "Outdoor / UV / lembap"],
      ["Kurang dari 1 bulan", "1–6 bulan", "Lebih 6 bulan atau panas lembap"],
      ["Daya lepas rendah", "Daya lepas sedang", "Daya lepas tinggi"],
    ],
    next: "Lanjut", back: "Kembali",
    resultTitle: "Model yang cocok",
    resultIntro: "Diurutkan berdasarkan kesesuaian aplikasi dan parameter yang dipublikasikan.",
    matchOn: "Cocok pada", viewProduct: "Lihat model", requestSample: "Minta sampel gratis",
    disclaimer: "Pencocokan memakai parameter dan aplikasi tipikal yang dipublikasikan, bukan uji pada benda kerja Anda. Selalu validasi dengan sampel gratis pada material nyata sebelum pesanan massal.",
    reset: "Ulangi", noMatch: "Tidak ada model yang mendekati — kirim aplikasi Anda dan kami akan merekomendasikan.",
    stepOf: "Langkah {n} / 5",
  },
  ms: {
    metaTitle: "Cari Filem dalam 60 Saat | GDY",
    metaDesc: "Jawab 5 soalan tentang bahan, permukaan, proses, tempoh simpanan dan daya tanggal untuk mendapat 2–3 model filem pelindung, kemudian mohon sampel percuma.",
    navLabel: "Pilih Filem 60s",
    badge: "PILIH DALAM 60 SAAT",
    title: "Cari filem yang tepat dalam 60 saat",
    subtitle: "Lima soalan tentang bahan, permukaan, proses, tempoh lekat dan julat daya tanggal, dipadankan dengan parameter 72 model aktif.",
    stepLabels: ["Bahan", "Permukaan", "Proses", "Simpanan", "Daya tanggal"],
    stepTitles: ["Apa bahan yang perlu dilindungi?", "Apakah keadaan permukaannya?", "Apakah proses yang akan dilalui?", "Berapa lama filem kekal?", "Julat daya tanggal apa yang dikehendaki?"],
    stepHints: ["Pilih bahan paling hampir.", "Tenaga permukaan menentukan jenis pelekat.", "Proses menentukan ketebalan dan tahan haba.", "Tempoh simpan menaikkan daya lekat.", "Daya rendah mudah terangkat, tinggi berisiko sisa gam."],
    options: [
      ["Keluli tahan karat / gegelung", "Aluminium / profil", "Kaca / panel", "Plastik / akrilik", "Elektronik / skrin", "Bahan binaan"],
      ["Cermin / berkilat tinggi", "Berus / pudar", "Bersalut / bercetak", "Rata / jernih"],
      ["Pengangkutan & simpanan", "Lentur / tekan", "Laser / potong", "Proses suhu tinggi", "Luar / UV / lembap"],
      ["Kurang 1 bulan", "1–6 bulan", "Lebih 6 bulan atau panas lembap"],
      ["Daya rendah (mudah tanggal)", "Daya sederhana", "Daya tinggi"],
    ],
    next: "Seterusnya", back: "Kembali",
    resultTitle: "Model yang sepadan",
    resultIntro: "Disusun mengikut padanan aplikasi dan parameter yang diterbitkan.",
    matchOn: "Sepadan pada", viewProduct: "Lihat model", requestSample: "Mohon sampel percuma",
    disclaimer: "Padanan berasaskan parameter dan aplikasi tipikal yang diterbitkan, bukan ujian ke atas produk anda. Sahkan dengan sampel percuma pada bahan sebenar sebelum pesanan pukal.",
    reset: "Mula semula", noMatch: "Tiada model hampir — hantar aplikasi anda untuk cadangan.",
    stepOf: "Langkah {n} / 5",
  },
  ar: {
    metaTitle: "اختر الفيلم في 60 ثانية | GDY",
    metaDesc: "أجب عن خمسة أسئلة عن المادة والسطح والعملية ومدة البقاء وقوة الانفصال للحصول على 2–3 طرازات مناسبة، ثم اطلب عينة مجانية.",
    navLabel: "اختيار الفيلم",
    badge: "اختيار خلال 60 ثانية",
    title: "اعثر على الفيلم المناسب في 60 ثانية",
    subtitle: "خمسة أسئلة عن المادة والسطح والعملية ومدة التخزين ونافذة قوة الانفصال، تتم مطابقتها مع معلمات 72 طرازاً قيد الإنتاج.",
    stepLabels: ["المادة", "السطح", "العملية", "المدة", "الالتصاق"],
    stepTitles: ["ما المادة المراد حمايتها؟", "ما حالة السطح؟", "ما العمليات التي يمر بها الفيلم؟", "كم يبقى الفيلم ملتصقاً؟", "أي نافذة انفصال تريدها؟"],
    stepHints: ["اختر أقرب مادة أساسية.", "طاقة السطح تحدد نوع اللاصق.", "التصنيع يحدد السماكة ومقاومة الحرارة.", "مدة البقاء تزيد قوة الالتصاق.", "الالتصاق الضعيف يرفع الحواف والقوي يترك بقايا."],
    options: [
      ["ستانلس ستيل / لفائف", "ألمنيوم / مقاطع", "زجاج / ألواح", "بلاستيك / أكريليك", "إلكترونيات / شاشات", "مواد بناء"],
      ["مرآة / لمعان عالٍ", "ممشط / مطفي", "مطلي / مطبوع", "أملس / شفاف"],
      ["النقل والتخزين", "الثني / الختم", "ليزر / قص", "عملية حرارية عالية", "خارجي / UV / رطوبة"],
      ["أقل من شهر", "1–6 أشهر", "أكثر من 6 أشهر أو حرارة ورطوبة"],
      ["التصاق منخفض", "التصاق متوسط", "التصاق عالٍ"],
    ],
    next: "التالي", back: "رجوع",
    resultTitle: "الطرازات المطابقة",
    resultIntro: "مرتبة حسب توافق التطبيقات والمعلمات المنشورة لكل طراز.",
    matchOn: "تطابق في", viewProduct: "عرض الطراز", requestSample: "اطلب عينة مجانية",
    disclaimer: "المطابقة تعتمد على المعلمات والتطبيقات النموذجية المنشورة، وليست اختباراً على قطعتك. تحقق دائماً بعينة مجانية على المادة الحقيقية قبل الطلب بالجملة.",
    reset: "ابدأ مجدداً", noMatch: "لا يوجد طراز قريب — أرسل تطبيقك وسنوصي بالمناسب.",
    stepOf: "الخطوة {n} من 5",
  },
};

export function selectorDict(locale: string) {
  return SELECTOR_I18N[locale] || SELECTOR_I18N.en;
}
