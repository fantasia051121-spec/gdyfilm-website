// GEO 关键词主题页的 7 语种 UI 字典与共享正文段。
// 与 selector-i18n.ts / docs-i18n.ts 同构：不进 messages/*.json，避免改动既有翻译文件。
import type { Locale } from "@/i18n/routing";

export interface TopicsFaq { q: string; a: string }
export interface TopicsDict {
  navLabel: string;
  hubTitle: string;
  hubSubtitle: string;
  hubNote: string;
  termIndex: string;
  termIndexNote: string;
  rawCol: string;
  normCol: string;
  langCol: string;
  related: string;
  tools: string;
  back: string;
  group: string;
  termsUnit: string;
  intent: string;
  faqTitle: string;
  /** 段 1 模板：{name} 为组名、{lead} 为主关键词，均由 geo-topics.json 按语种提供 */
  introTpl: string;
  /** 段 2：站点公开事实，所有主题页共用，保持口径一致 */
  body2: string;
  /** 段 3：工具与验证内链，所有主题页共用 */
  body3: string;
  faq: TopicsFaq[];
  linkLabels: Record<string, string>;
}

const LINK_KEYS = ["/products", "/selector", "/docs", "/quality", "/free-sample", "/cases", "/about", "/contact", "/services"];

function dict(
  base: Omit<TopicsDict, "linkLabels"> & { linkLabels: string[] }
): TopicsDict {
  return { ...base, linkLabels: Object.fromEntries(LINK_KEYS.map((k, i) => [k, base.linkLabels[i]])) };
}

const en = dict({
  navLabel: "Topics",
  hubTitle: "Protective Film Topics & Terminology Index",
  hubSubtitle: "Twelve topic pages that map the terms buyers and engineers actually search for to documented model data, selection tools and test protocols.",
  hubNote: "These are terminology indexes, not keyword stuffing: each term is grouped once and points to a page with real specification data. Rankings depend on algorithms, links, region and fluctuation; no position is guaranteed.",
  termIndex: "Terms covered on this page",
  termIndexNote: "The hashtag column keeps the original spelling; the normalized column gives the readable phrase used in metadata and anchor text.",
  rawCol: "Original hashtag", normCol: "Normalized phrase", langCol: "Language",
  related: "Related topics", tools: "Continue to", back: "All topics",
  group: "Group", termsUnit: "terms", intent: "Search intent", faqTitle: "Questions buyers ask",
  introTpl: "**{name}** groups the terms buyers and engineers actually use, including {lead}. ",
  body2: "Every term on this page connects to the same published data layer: [72 documented models](/products) across 6 series, each with substrate, thickness, peel force and application fields, plus a [technical documentation center](/docs) that explains how to read those numbers. Where a test condition matters, the [quality page](/quality) provides a blank sample test record so both sides fill in the same columns.",
  body3: "To turn a term into a shortlist, the [60-second selector](/selector) asks for substrate, surface finish, downstream process, dwell time and peel force, then returns the top three matching models with the dimensions that matched. Before a volume specification is fixed, [request free samples](/free-sample) and run the agreed test protocol on your own line.",
  faq: [
    { q: "Are these product claims or search terms?", a: "They are industry search terms and category labels. Model-specific figures live on the individual specification pages, not in the term index." },
    { q: "Where can I check the technical data behind a term?", a: "Start from the 72 model pages and the technical documentation center; the quality page provides a blank sample test record for verification on your own substrate." },
    { q: "Do you guarantee a Google position for these terms?", a: "No. Ranking depends on algorithms, external links, region and search fluctuation. We make the data indexable and checkable; we do not promise a position." },
  ],
  linkLabels: ["Model catalog", "60-second selector", "Technical documentation", "Quality & test protocol", "Free samples", "Industry cases", "About GDY", "Contact", "Services"],
});

const zh = dict({
  navLabel: "主题索引",
  hubTitle: "保护膜主题与术语索引",
  hubSubtitle: "把采购与工程师实际使用的检索词，映射到已公开的型号数据、选型工具与测试协议的 12 个主题页。",
  hubNote: "这里是术语索引，不是关键词堆砌：每个词只归入一组，并指向带有真实参数数据的页面。排名受算法、外链、地域与搜索波动影响，不承诺任何名次。",
  termIndex: "本页覆盖的术语",
  termIndexNote: "原始列保留原拼写；规范列给出用于元数据与锚文本的可读词组。",
  rawCol: "原始标签", normCol: "规范词组", langCol: "语种",
  related: "相关主题", tools: "继续查看", back: "全部主题",
  group: "分组", termsUnit: "个词", intent: "检索意图", faqTitle: "采购常问",
  introTpl: "**{name}** 汇集采购与工程师实际使用的检索词，包括 {lead}。",
  body2: "本页每个词都指向同一套已公开的数据层：6 大系列共 [72 个型号](/products)，逐型号列出适用基材、厚度、剥离力与应用字段；[技术文档中心](/docs)说明如何读懂这些数值。涉及测试条件时，[品质页](/quality)提供空白样品测试记录表，让双方填写同一套字段。",
  body3: "要把一个词变成候选清单，[60 秒选型器](/selector)按基材、表面状态、下游工艺、存放时长与剥离力提问，返回 Top3 型号与命中维度。锁定批量规格前，请[申请免费样品](/free-sample)，在自有产线上按约定协议验证。",
  faq: [
    { q: "这些是产品宣称还是检索词？", a: "是行业检索词与品类标签。具体型号数值放在各型号参数页，不写在术语索引里。" },
    { q: "到哪里核对某个词背后的技术数据？", a: "从 72 个型号页与技术文档中心开始；品质页提供空白样品测试记录表，便于在自有基材上核验。" },
    { q: "能保证这些词在谷歌的排名吗？", a: "不能。排名受算法、外链、地域与搜索波动影响。我们做的是让数据可索引、可核验，不承诺名次。" },
  ],
  linkLabels: ["型号目录", "60 秒选型器", "技术文档中心", "品质与测试协议", "免费样品", "行业案例", "关于光大远", "联系我们", "服务"],
});

const vi = dict({
  navLabel: "Chủ đề",
  hubTitle: "Chủ đề & chỉ mục thuật ngữ màng bảo vệ",
  hubSubtitle: "Mười hai trang chủ đề ánh xạ từ khóa mà người mua và kỹ sư thực sự tìm kiếm tới dữ liệu model, công cụ chọn màng và quy trình thử nghiệm đã công bố.",
  hubNote: "Đây là chỉ mục thuật ngữ, không phải nhồi từ khóa: mỗi từ chỉ thuộc một nhóm và trỏ tới trang có dữ liệu thông số thật. Thứ hạng phụ thuộc thuật toán, liên kết ngoài, khu vực và biến động tìm kiếm; không cam kết vị trí.",
  termIndex: "Thuật ngữ trên trang này",
  termIndexNote: "Cột gốc giữ nguyên cách viết hashtag; cột chuẩn đưa ra cụm từ dễ đọc dùng cho siêu dữ liệu và văn bản liên kết.",
  rawCol: "Hashtag gốc", normCol: "Cụm từ chuẩn", langCol: "Ngôn ngữ",
  related: "Chủ đề liên quan", tools: "Tiếp tục xem", back: "Tất cả chủ đề",
  group: "Nhóm", termsUnit: "từ", intent: "Ý định tìm kiếm", faqTitle: "Câu hỏi thường gặp",
  introTpl: "**{name}** tập hợp các từ mà người mua và kỹ sư thực sự dùng, gồm {lead}. ",
  body2: "Mỗi từ trên trang này đều dẫn tới cùng một lớp dữ liệu đã công bố: [72 model](/products) trong 6 dòng sản phẩm, mỗi model có vật liệu nền, độ dày, lực bóc và ứng dụng, cùng [trung tâm tài liệu kỹ thuật](/docs) giải thích cách đọc các con số. Khi điều kiện thử nghiệm quan trọng, [trang chất lượng](/quality) cung cấp bản ghi thử mẫu trống để hai bên điền cùng một bộ cột.",
  body3: "Để biến một từ thành danh sách ngắn, [công cụ chọn màng 60 giây](/selector) hỏi vật liệu nền, độ bóng bề mặt, quy trình tiếp theo, thời gian lưu và lực bóc, rồi trả ba model phù hợp nhất kèm tiêu chí trùng khớp. Trước khi chốt thông số cho đơn lớn, hãy [yêu cầu mẫu miễn phí](/free-sample) và chạy giao thức đã thống nhất trên dây chuyền của bạn.",
  faq: [
    { q: "Đây là tuyên bố sản phẩm hay từ khóa tìm kiếm?", a: "Là từ khóa ngành và nhãn phân loại. Số liệu riêng của từng model nằm ở trang thông số, không nằm trong chỉ mục thuật ngữ." },
    { q: "Kiểm tra dữ liệu kỹ thuật sau một từ khóa ở đâu?", a: "Bắt đầu từ 72 trang model và trung tâm tài liệu kỹ thuật; trang chất lượng có bản ghi thử mẫu trống để kiểm chứng trên vật liệu nền của bạn." },
    { q: "Có cam kết thứ hạng Google cho các từ này không?", a: "Không. Thứ hạng phụ thuộc thuật toán, liên kết ngoài, khu vực và biến động tìm kiếm. Chúng tôi làm dữ liệu có thể lập chỉ mục và kiểm chứng, không hứa vị trí." },
  ],
  linkLabels: ["Danh mục model", "Chọn màng 60 giây", "Tài liệu kỹ thuật", "Chất lượng & thử nghiệm", "Mẫu miễn phí", "Ứng dụng ngành", "Về GDY", "Liên hệ", "Dịch vụ"],
});

const th = dict({
  navLabel: "หัวข้อ",
  hubTitle: "หัวข้อ & ดัชนีคำศัพท์ฟิล์มกันรอย",
  hubSubtitle: "หน้าหัวข้อ 12 หน้าที่จับคู่คำค้นของผู้ซื้อและวิศวกรกับข้อมูลรุ่น เครื่องมือเลือกฟิล์ม และวิธีทดสอบที่เผยแพร่แล้ว",
  hubNote: "นี่คือดัชนีคำศัพท์ ไม่ใช่การยัดคำค้น แต่ละคำอยู่กลุ่มเดียวและชี้ไปยังหน้าที่มีข้อมูลจำเพาะจริง อันดับขึ้นกับอัลกอริทึม ลิงก์ภายนอก ภูมิภาค และความผันผวนของการค้นหา จึงไม่รับรองตำแหน่งใด",
  termIndex: "คำศัพท์ในหน้านี้",
  termIndexNote: "คอลัมน์ต้นฉบับคงรูปแบบ hashtag ไว้ คอลัมน์ปรับให้เป็นวลีอ่านง่ายสำหรับข้อมูลเมตาและข้อความลิงก์",
  rawCol: "แฮชแท็กต้นฉบับ", normCol: "วลีที่ปรับแล้ว", langCol: "ภาษา",
  related: "หัวข้อที่เกี่ยวข้อง", tools: "ดูต่อ", back: "หัวข้อทั้งหมด",
  group: "กลุ่ม", termsUnit: "คำ", intent: "จุดประสงค์ค้นหา", faqTitle: "คำถามที่ผู้ซื้อมักถาม",
  introTpl: "**{name}** รวมคำที่ผู้ซื้อและวิศวกรใช้จริง รวมถึง {lead} ",
  body2: "ทุกคำในหน้านี้เชื่อมกับชุดข้อมูลที่เผยแพร่ชุดเดียวกันคือ [72 รุ่นที่บันทึกไว้](/products) ใน 6 ซีรีส์ แต่ละรุ่นระบุวัสดุรองรับ ความหนา แรงลอก และการใช้งาน พร้อม[ศูนย์เอกสารเทคนิค](/docs)ที่อธิบายวิธีอ่านตัวเลข เมื่อเงื่อนไขการทดสอบมีผล [หน้าคุณภาพ](/quality)มีแบบบันทึกทดสอบตัวอย่างแบบว่างให้สองฝ่ายกรอกคอลัมน์เดียวกัน",
  body3: "หากต้องการเปลี่ยนคำค้นเป็นรายชื่อรุ่น [เครื่องมือเลือกฟิล์ม 60 วินาที](/selector)จะถามวัสดุรองรับ สภาพผิว กระบวนการถัดไป ระยะเวลาแปะ และแรงลอก แล้วคืนสามรุ่นที่ตรงที่สุดพร้อมมิติที่ตรงกัน ก่อนล็อกข้อมูลจำเพาะสำหรับล็อตผลิต ให้[ขอตัวอย่างฟรี](/free-sample)แล้วทดสอบตามข้อตกลงในสายผลิตจริง",
  faq: [
    { q: "เหล่านี้เป็นคำกล่าวอ้างสินค้าหรือคำค้น?", a: "เป็นคำค้นของอุตสาหกรรมและชื่อหมวดหมู่ ตัวเลขเฉพาะรุ่นอยู่ในหน้าข้อมูลจำเพาะ ไม่ได้อยู่ในดัชนีคำศัพท์" },
    { q: "ตรวจสอบข้อมูลเทคนิคของคำค้นได้ที่ไหน?", a: "เริ่มจากหน้ารุ่นทั้ง 72 หน้าและศูนย์เอกสารเทคนิค หน้าคุณภาพมีแบบบันทึกทดสอบตัวอย่างแบบว่างสำหรับตรวจบนวัสดุจริงของคุณ" },
    { q: "รับรองอันดับในกูเกิลสำหรับคำเหล่านี้หรือไม่?", a: "ไม่รับรอง อันดับขึ้นกับอัลกอริทึม ลิงก์ภายนอก ภูมิภาค และความผันผวน เราทำให้ข้อมูลถูกจัดทำดัชนีและตรวจสอบได้ ไม่สัญญาตำแหน่ง" },
  ],
  linkLabels: ["แคตตาล็อกรุ่น", "เลือกฟิล์ม 60 วินาที", "เอกสารเทคนิค", "คุณภาพ & การทดสอบ", "ตัวอย่างฟรี", "กรณีใช้งาน", "เกี่ยวกับ GDY", "ติดต่อ", "บริการ"],
});

const id = dict({
  navLabel: "Topik",
  hubTitle: "Topik & Indeks Istilah Film Pelindung",
  hubSubtitle: "Dua belas halaman topik memetakan istilah yang benar-benar dicari pembeli dan insinyur ke data model, alat pemilihan, dan protokol uji yang dipublikasikan.",
  hubNote: "Ini indeks istilah, bukan penjejalan kata kunci: setiap istilah masuk satu kelompok dan menunjuk ke halaman dengan data spesifikasi nyata. Peringkat bergantung pada algoritma, tautan eksternal, wilayah, dan fluktuasi pencarian; tidak ada posisi yang dijanjikan.",
  termIndex: "Istilah pada halaman ini",
  termIndexNote: "Kolom asli mempertahankan ejaan hashtag; kolom normal memberi frasa mudah dibaca untuk metadata dan teks tautan.",
  rawCol: "Hashtag asli", normCol: "Frasa normal", langCol: "Bahasa",
  related: "Topik terkait", tools: "Lanjut ke", back: "Semua topik",
  group: "Kelompok", termsUnit: "istilah", intent: "Maksud pencarian", faqTitle: "Pertanyaan pembeli",
  introTpl: "**{name}** menghimpun istilah yang benar-benar dipakai pembeli dan insinyur, termasuk {lead}. ",
  body2: "Setiap istilah di halaman ini terhubung ke lapisan data terbitan yang sama: [72 model terdokumentasi](/products) dalam 6 seri, masing-masing memuat substrat, ketebalan, daya kupas, dan aplikasi, serta [pusat dokumentasi teknis](/docs) yang menjelaskan cara membaca angka-angka itu. Saat kondisi uji berpengaruh, [halaman mutu](/quality) menyediakan catatan uji sampel kosong agar kedua pihak mengisi kolom yang sama.",
  body3: "Untuk mengubah istilah menjadi daftar pendek, [pemilih 60 detik](/selector) menanyakan substrat, finishing permukaan, proses lanjutan, waktu rekat, dan daya kupas, lalu menampilkan tiga model teratas beserta dimensi yang cocok. Sebelum spesifikasi volume ditetapkan, [minta sampel gratis](/free-sample) dan jalankan protokol yang disepakati di lini Anda.",
  faq: [
    { q: "Apakah ini klaim produk atau istilah pencarian?", a: "Ini istilah pencarian industri dan label kategori. Angka spesifik per model ada di halaman spesifikasi, bukan di indeks istilah." },
    { q: "Di mana memeriksa data teknis di balik sebuah istilah?", a: "Mulai dari 72 halaman model dan pusat dokumentasi teknis; halaman mutu menyediakan catatan uji sampel kosong untuk verifikasi pada substrat Anda." },
    { q: "Apakah posisi Google untuk istilah ini dijamin?", a: "Tidak. Peringkat bergantung pada algoritma, tautan eksternal, wilayah, dan fluktuasi. Kami membuat data dapat diindeks dan diverifikasi, bukan menjanjikan posisi." },
  ],
  linkLabels: ["Katalog model", "Pemilih 60 detik", "Dokumentasi teknis", "Mutu & protokol uji", "Sampel gratis", "Kasus industri", "Tentang GDY", "Kontak", "Layanan"],
});

const ms = dict({
  navLabel: "Topik",
  hubTitle: "Topik & Indeks Istilah Filem Pelindung",
  hubSubtitle: "Dua belas halaman topik memetakan istilah yang benar-benar dicari pembeli dan jurutera kepada data model, alat pemilihan dan protokol ujian yang diterbitkan.",
  hubNote: "Ini indeks istilah, bukan pemadatan kata kunci: setiap istilah masuk satu kumpulan dan menunjuk ke halaman dengan data spesifikasi sebenar. Kedudukan bergantung pada algoritma, pautan luar, wilayah dan turun naik carian; tiada kedudukan dijanjikan.",
  termIndex: "Istilah pada halaman ini",
  termIndexNote: "Lajur asal mengekalkan ejaan hashtag; lajur normal memberi frasa mudah dibaca untuk metadata dan teks pautan.",
  rawCol: "Hashtag asal", normCol: "Frasa normal", langCol: "Bahasa",
  related: "Topik berkaitan", tools: "Teruskan ke", back: "Semua topik",
  group: "Kumpulan", termsUnit: "istilah", intent: "Maksud carian", faqTitle: "Soalan pembeli",
  introTpl: "**{name}** menghimpun istilah yang benar-benar digunakan pembeli dan jurutera, termasuk {lead}. ",
  body2: "Setiap istilah di halaman ini bersambung dengan lapisan data terbitan yang sama: [72 model berdokumen](/products) dalam 6 siri, setiap satunya dengan substrat, ketebalan, daya kupas dan aplikasi, serta [pusat dokumentasi teknikal](/docs) yang menerangkan cara membaca angka tersebut. Apabila syarat ujian penting, [halaman kualiti](/quality) menyediakan rekod ujian sampel kosong supaya kedua-dua pihak mengisi lajur yang sama.",
  body3: "Untuk menukar istilah kepada senarai pendek, [pemilih 60 saat](/selector) menanya substrat, kemasan permukaan, proses seterusnya, tempoh lekatan dan daya kupas, lalu memulangkan tiga model teratas berserta dimensi yang sepadan. Sebelum spesifikasi pukal ditetapkan, [mohon sampel percuma](/free-sample) dan jalankan protokol yang dipersetujui di barisan anda.",
  faq: [
    { q: "Adakah ini dakwaan produk atau istilah carian?", a: "Ia istilah carian industri dan label kategori. Angka khusus model ada di halaman spesifikasi, bukan dalam indeks istilah." },
    { q: "Di mana boleh semak data teknikal di sebalik sesuatu istilah?", a: "Mulakan dengan 72 halaman model dan pusat dokumentasi teknikal; halaman kualiti ada rekod ujian sampel kosong untuk pengesahan pada substrat anda." },
    { q: "Adakah kedudukan Google untuk istilah ini dijamin?", a: "Tidak. Kedudukan bergantung pada algoritma, pautan luar, wilayah dan turun naik carian. Kami menjadikan data boleh diindeks dan disemak, bukan menjanjikan kedudukan." },
  ],
  linkLabels: ["Katalog model", "Pemilih 60 saat", "Dokumentasi teknikal", "Kualiti & protokol uji", "Sampel percuma", "Kes industri", "Tentang GDY", "Hubungi", "Perkhidmatan"],
});

const ar = dict({
  navLabel: "المواضيع",
  hubTitle: "مواضيع أفلام الحماية وفهرس المصطلحات",
  hubSubtitle: "اثنتا عشرة صفحة موضوع تربط المصطلحات التي يبحث عنها المشترون والمهندسون فعلاً ببيانات الطرازات وأدوات الاختيار وبروتوكولات الاختبار المنشورة.",
  hubNote: "هذا فهرس مصطلحات لا حشو لكلمات مفتاحية: كل مصطلح في مجموعة واحدة ويشير إلى صفحة فيها بيانات مواصفات حقيقية. يعتمد الترتيب على الخوارزميات والروابط الخارجية والمنطقة وتقلبات البحث، ولا نعد بأي موضع.",
  termIndex: "المصطلحات في هذه الصفحة",
  termIndexNote: "يحتفظ العمود الأصلي بصيغة الوسم، ويعطي العمود المعياري عبارة مقروءة تُستخدم في البيانات الوصفية ونص الروابط.",
  rawCol: "الوسم الأصلي", normCol: "العبارة المعيارية", langCol: "اللغة",
  related: "مواضيع ذات صلة", tools: "تابع إلى", back: "كل المواضيع",
  group: "المجموعة", termsUnit: "مصطلحاً", intent: "نية البحث", faqTitle: "أسئلة المشترين",
  introTpl: "**{name}** يجمع المصطلحات التي يستخدمها المشترون والمهندسون فعلاً، ومنها {lead}. ",
  body2: "يرتبط كل مصطلح في هذه الصفحة بطبقة البيانات المنشورة نفسها: [72 طرازاً موثقاً](/products) في 6 سلاسل، لكل منها الركيزة والسُمك وقوة التقشير والتطبيق، إضافة إلى [مركز الوثائق التقنية](/docs) الذي يشرح قراءة هذه الأرقام. وعندما تكون شروط الاختبار مؤثرة، توفر [صفحة الجودة](/quality) سجل اختبار عينات فارغاً ليملأ الطرفان الحقول نفسها.",
  body3: "لتحويل المصطلح إلى قائمة مختصرة، تسأل [أداة الاختيار في 60 ثانية](/selector) عن الركيزة وتشطيب السطح والعملية اللاحقة ومدة الالتصاق وقوة التقشير، ثم تعرض أفضل ثلاثة طرازات مع الأبعاد التي تطابقت. قبل تثبيت مواصفة الطلبية الكبيرة، [اطلب عينات مجانية](/free-sample) وشغّل البروتوكول المتفق عليه على خطك.",
  faq: [
    { q: "هل هذه ادعاءات منتج أم مصطلحات بحث؟", a: "هي مصطلحات بحث صناعية وتسميات فئات. الأرقام الخاصة بكل طراز موجودة في صفحات المواصفات لا في فهرس المصطلحات." },
    { q: "أين أتحقق من البيانات التقنية وراء مصطلح ما؟", a: "ابدأ من صفحات الطرازات الـ72 ومركز الوثائق التقنية؛ وتوفر صفحة الجودة سجل اختبار عينات فارغاً للتحقق على ركيزتك." },
    { q: "هل تضمنون موضعاً في جوجل لهذه المصطلحات؟", a: "لا. يعتمد الترتيب على الخوارزميات والروابط الخارجية والمنطقة وتقلبات البحث. نجعل البيانات قابلة للفهرسة والتحقق، ولا نعد بموضع." },
  ],
  linkLabels: ["كتالوج الطرازات", "أداة الاختيار في 60 ثانية", "الوثائق التقنية", "الجودة وبروتوكول الاختبار", "عينات مجانية", "حالات صناعية", "عن GDY", "اتصل بنا", "الخدمات"],
});

const MAP: Record<Locale, TopicsDict> = { en, zh, vi, th, id, ms, ar };

export function topicsDict(locale: string): TopicsDict {
  return MAP[locale as Locale] ?? en;
}
