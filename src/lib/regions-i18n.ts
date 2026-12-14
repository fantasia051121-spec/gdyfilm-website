// 区域 GEO 落地页的 7 语种 UI 字典与共享正文段。
// 与 topics-i18n.ts 同构；linkLabels 复用主题页字典，避免两处锚文本口径不一致。
import type { Locale } from "@/i18n/routing";

export interface RegionsFaq { q: string; a: string }
export interface RegionsDict {
  navLabel: string;
  hubTitle: string;
  hubSubtitle: string;
  hubNote: string;
  audienceTitle: string;
  termIndex: string;
  termIndexNote: string;
  rawCol: string;
  normCol: string;
  derivedCol: string;
  tools: string;
  back: string;
  country: string;
  edition: string;
  faqTitle: string;
  introTpl: string;
  body2: string;
  body3: string;
  napTitle: string;
  napNote: string;
  faq: RegionsFaq[];
  audienceLabels: Record<string, string>;
}

const AUD_KEYS = ["distributor", "dieCutting", "appliancePanel", "electronics", "aluminum", "converter", "importer"];

function dict(base: Omit<RegionsDict, "audienceLabels"> & { audienceLabels: string[] }): RegionsDict {
  return { ...base, audienceLabels: Object.fromEntries(AUD_KEYS.map((k, i) => [k, base.audienceLabels[i]])) };
}

const en = dict({
  navLabel: "Regions", hubTitle: "Regional Sourcing & Protective Film Supply",
  hubSubtitle: "Five regional pages that map local buyer terms to the documented model catalog, the seven-language editions and one consistent set of company contact details.",
  hubNote: "These pages describe service coverage, not local entities. No local office, warehouse, agent name or region-specific phone number is claimed. Name, address and phone (NAP) come from a single source and stay identical across every language version. Rankings are not guaranteed.",
  audienceTitle: "Buyer types in this region", termIndex: "Regional keyword map",
  termIndexNote: "Terms marked derived are combinations of an existing keyword root with the region name; they describe search intent, not additional capacity or entities.",
  rawCol: "Term / root", normCol: "Readable phrase", derivedCol: "Derived",
  tools: "Continue to", back: "All regions", country: "Country / area", edition: "Language edition",
  faqTitle: "Questions about regional coverage",
  introTpl: "**{name}** is served by the {edition} edition and the regional terms around {lead}. ",
  body2: "Every regional page reads from the same published data layer: [72 documented models](/products) across 6 series with substrate, thickness, peel force and application fields, a [technical documentation center](/docs) and a blank sample test record on the [quality page](/quality). Regional keyword mapping lives in the [topics index](/topics), so one term has one landing page.",
  body3: "The [60-second selector](/selector) turns a local requirement into a shortlist by substrate, finish, process, dwell time and peel force; [free samples](/free-sample) and the [contact page](/contact) carry the same published company contact details as every other language version. Before a volume order, delivery windows and custom terms are confirmed in writing.",
  napTitle: "Company contact details", napNote: "Identical across all seven language versions; sourced from one company data file, not repeated per region.",
  faq: [
    { q: "Do you have a local office or warehouse in this region?", a: "No local entity is claimed on these pages. Coverage describes which language edition, catalog and contact channel serve buyers in the region." },
    { q: "Why is the contact information the same on every regional page?", a: "NAP consistency is part of entity trust signals. A single source file feeds all language versions so the company name, address and phone never diverge." },
    { q: "Are regional keyword positions guaranteed?", a: "No. Position depends on algorithms, external links, region and search fluctuation. Pages are built to be indexable and verifiable, not to promise a rank." },
  ],
  audienceLabels: ["Industrial protective film distributors", "Electronic die-cutting houses", "Home appliance panel suppliers", "Consumer electronics & components", "Aluminium profiles & facade fabricators", "Converters & laminators", "Importers & trading companies"],
});

const zh = dict({
  navLabel: "区域", hubTitle: "区域采购与保护膜供应",
  hubSubtitle: "5 个区域页把本地买家的检索词，映射到已公开的型号目录、7 个语种版本与同一套公司联系信息。",
  hubNote: "这些页面描述的是服务覆盖，不是本地实体：不宣称本地办公室、仓库、代理名称或区域专属电话。名称、地址与电话（NAP）来自单一数据源，在 7 个语种版本中完全一致。排名不作保证。",
  audienceTitle: "本区域目标客群", termIndex: "区域关键词映射",
  termIndexNote: "标注「派生」的词是已有词根与区域名的组合，只用于描述检索意图，不代表新增产能或实体。",
  rawCol: "词／词根", normCol: "可读词组", derivedCol: "派生",
  tools: "继续查看", back: "全部区域", country: "国家／地区", edition: "语种版本",
  faqTitle: "关于区域覆盖的常见疑问",
  introTpl: "**{name}** 由{edition}语种版本及围绕 {lead} 的区域检索词承接。",
  body2: "每个区域页读取同一套已公开的数据层：6 大系列 [72 个型号](/products)，逐型号含适用基材、厚度、剥离力与应用字段；[技术文档中心](/docs)与[品质页](/quality)上的空白样品测试记录表。区域关键词映射归入[主题索引](/topics)，一个词只对应一个落地页。",
  body3: "[60 秒选型器](/selector)按基材、表面、工艺、存放时长与剥离力把本地需求缩成候选清单；[免费样品](/free-sample)与[联系页](/contact)使用与其它语种版本完全相同的公开公司联系信息。批量订单前，时效与定制条件以书面确认。",
  napTitle: "公司联系信息", napNote: "7 个语种版本完全一致，由单一公司数据文件读取，不按区域重复填写。",
  faq: [
    { q: "你们在该区域有本地办公室或仓库吗？", a: "这些页面不宣称任何本地实体。覆盖含义是哪个语种版本、哪套目录与哪个联系渠道服务该区域买家。" },
    { q: "为什么每个区域页的联系信息都一样？", a: "NAP 一致性属于实体信任信号。单一数据源供给所有语种版本，公司名、地址与电话不会互相矛盾。" },
    { q: "能保证区域关键词的排名吗？", a: "不能。位次受算法、外链、地域与搜索波动影响。页面做到可索引、可核验，不承诺名次。" },
  ],
  audienceLabels: ["工业保护膜经销商", "电子模切厂", "家电面板配套厂", "消费电子与元器件", "铝型材与幕墙加工", "分切与覆膜加工商", "进口商与贸易公司"],
});

const vi = dict({
  navLabel: "Khu vực", hubTitle: "Thu mua khu vực & cung ứng màng bảo vệ",
  hubSubtitle: "Năm trang khu vực ánh xạ từ khóa của người mua địa phương tới danh mục model đã công bố, bảy phiên bản ngôn ngữ và một bộ thông tin liên hệ thống nhất.",
  hubNote: "Các trang này mô tả phạm vi phục vụ, không phải thực thể địa phương; không nêu văn phòng, kho, tên đại lý hay số điện thoại riêng theo khu vực. Tên, địa chỉ và điện thoại (NAP) từ một nguồn duy nhất, đồng nhất trên mọi ngôn ngữ. Không cam kết thứ hạng.",
  audienceTitle: "Nhóm khách hàng trong khu vực", termIndex: "Bản đồ từ khóa khu vực",
  termIndexNote: "Từ được đánh dấu phái sinh là kết hợp gốc từ khóa có sẵn với tên khu vực, chỉ mô tả ý định tìm kiếm, không phải công suất hay thực thể mới.",
  rawCol: "Từ / gốc", normCol: "Cụm từ dễ đọc", derivedCol: "Phái sinh",
  tools: "Tiếp tục xem", back: "Tất cả khu vực", country: "Quốc gia / khu vực", edition: "Phiên bản ngôn ngữ",
  faqTitle: "Câu hỏi về phạm vi khu vực",
  introTpl: "**{name}** được phục vụ bởi phiên bản {edition} và các từ khóa khu vực quanh {lead}. ",
  body2: "Mỗi trang khu vực đọc cùng một lớp dữ liệu đã công bố: [72 model](/products) trong 6 dòng sản phẩm với vật liệu nền, độ dày, lực bóc và ứng dụng, [trung tâm tài liệu kỹ thuật](/docs) và bản ghi thử mẫu trống trên [trang chất lượng](/quality). Bản đồ từ khóa khu vực nằm trong [chỉ mục chủ đề](/topics) để một từ chỉ có một trang đích.",
  body3: "[Công cụ chọn màng 60 giây](/selector) thu hẹp yêu cầu địa phương theo vật liệu nền, bề mặt, quy trình, thời gian lưu và lực bóc; [mẫu miễn phí](/free-sample) và [trang liên hệ](/contact) dùng cùng thông tin liên hệ đã công bố như mọi phiên bản ngôn ngữ khác. Khung giao hàng và điều kiện tùy chỉnh được xác nhận bằng văn bản trước đơn lớn.",
  napTitle: "Thông tin liên hệ công ty", napNote: "Đồng nhất trên bảy phiên bản ngôn ngữ, đọc từ một tệp dữ liệu công ty duy nhất, không điền lặp theo khu vực.",
  faq: [
    { q: "Có văn phòng hoặc kho địa phương tại khu vực này không?", a: "Các trang này không nêu thực thể địa phương. Phạm vi phục vụ nói lên phiên bản ngôn ngữ, danh mục và kênh liên hệ nào phục vụ người mua trong khu vực." },
    { q: "Vì sao thông tin liên hệ giống nhau trên mọi trang khu vực?", a: "Đồng nhất NAP là một tín hiệu tin cậy của thực thể tổ chức. Một nguồn duy nhất cấp cho mọi ngôn ngữ để tên, địa chỉ và điện thoại không bao giờ lệch nhau." },
    { q: "Có cam kết thứ hạng từ khóa khu vực không?", a: "Không. Thứ hạng phụ thuộc thuật toán, liên kết ngoài, khu vực và biến động tìm kiếm. Trang được xây để lập chỉ mục và kiểm chứng, không hứa vị trí." },
  ],
  audienceLabels: ["Nhà phân phối màng bảo vệ công nghiệp", "Xưởng bế khuôn điện tử", "Nhà cung cấp tấm thiết bị gia dụng", "Điện tử tiêu dùng & linh kiện", "Gia công nhôm định hình & mặt dựng", "Đơn vị cán màng & bế cuộn", "Nhà nhập khẩu & công ty thương mại"],
});

const th = dict({
  navLabel: "ภูมิภาค", hubTitle: "การจัดซื้อรายภูมิภาค & การจัดหาฟิล์มกันรอย",
  hubSubtitle: "หน้าภูมิภาค 5 หน้าจับคู่คำค้นของผู้ซื้อในพื้นที่กับแคตตาล็อกที่เผยแพร่ ทั้งเจ็ดภาษา และข้อมูลติดต่อชุดเดียวกัน",
  hubNote: "หน้าเหล่านี้อธิบายขอบเขตการให้บริการ ไม่ใช่นิติบุคคลในพื้นที่ ไม่กล่าวอ้างสำนักงาน คลังสินค้า ชื่อตัวแทน หรือหมายเลขโทรศัพท์เฉพาะภูมิภาค ชื่อ ที่อยู่ และโทรศัพท์ (NAP) มาจากแหล่งเดียวและเหมือนกันทุกภาษา ไม่รับรองอันดับ",
  audienceTitle: "กลุ่มผู้ซื้อในภูมิภาคนี้", termIndex: "แผนที่คำหลักรายภูมิภาค",
  termIndexNote: "คำที่ระบุว่าดัดแปลงเกิดจากการรวมรากคำที่มีอยู่กับชื่อภูมิภาค เพื่ออธิบายจุดประสงค์การค้นหา ไม่ใช่กำลังผลิตหรือนิติบุคคลใหม่",
  rawCol: "คำ / รากคำ", normCol: "วลีอ่านง่าย", derivedCol: "ดัดแปลง",
  tools: "ดูต่อ", back: "ทุกภูมิภาค", country: "ประเทศ / พื้นที่", edition: "ฉบับภาษา",
  faqTitle: "คำถามเรื่องขอบเขตภูมิภาค",
  introTpl: "**{name}** รองรับด้วยฉบับภาษา {edition} และคำค้นภูมิภาครอบ {lead} ",
  body2: "ทุกหน้าภูมิภาคอ่านข้อมูลชุดเดียวกันที่เผยแพร่แล้ว คือ [72 รุ่น](/products) ใน 6 ซีรีส์พร้อมวัสดุรองรับ ความหนา แรงลอก และการใช้งาน [ศูนย์เอกสารเทคนิค](/docs) และแบบบันทึกทดสอบตัวอย่างบน[หน้าคุณภาพ](/quality) แผนที่คำหลักภูมิภาคอยู่ใน[ดัชนีหัวข้อ](/topics) จึงหนึ่งคำมีหนึ่งหน้าปลายทาง",
  body3: "[เครื่องมือเลือกฟิล์ม 60 วินาที](/selector)ย่อความต้องการในพื้นที่ตามวัสดุรองรับ ผิว กระบวนการ ระยะเวลาแปะ และแรงลอก [ตัวอย่างฟรี](/free-sample)และ[หน้าติดต่อ](/contact)ใช้ข้อมูลติดต่อที่เผยแพร่ชุดเดียวกับภาษาอื่นทุกภาษา ก่อนสั่งซื้อจำนวนมาก กรอบส่งมอบและเงื่อนไขสั่งทำยืนยันเป็นลายลักษณ์อักษร",
  napTitle: "ข้อมูลติดต่อบริษัท", napNote: "เหมือนกันทั้งเจ็ดภาษา อ่านจากไฟล์ข้อมูลบริษัทไฟล์เดียว ไม่ได้กรอกซ้ำตามภูมิภาค",
  faq: [
    { q: "มีสำนักงานหรือคลังสินค้าในภูมิภาคนี้หรือไม่?", a: "หน้าเหล่านี้ไม่กล่าวอ้างนิติบุคคลในพื้นที่ ขอบเขตบริการหมายถึงฉบับภาษา แคตตาล็อก และช่องทางติดต่อที่รองรับผู้ซื้อในภูมิภาค" },
    { q: "ทำไมข้อมูลติดต่อจึงเหมือนกันทุกหน้าภูมิภาค?", a: "ความสอดคล้องของ NAP เป็นสัญญาณความน่าเชื่อถือของเอนทิตี แหล่งข้อมูลเดียวจ่ายให้ทุกภาษา จึงไม่เกิดชื่อ ที่อยู่ หรือโทรศัพท์ที่ขัดกัน" },
    { q: "รับรองอันดับคำหลักรายภูมิภาคหรือไม่?", a: "ไม่รับรอง อันดับขึ้นกับอัลกอริทึม ลิงก์ภายนอก ภูมิภาค และความผันผวน หน้าถูกสร้างให้จัดทำดัชนีและตรวจสอบได้ ไม่ได้สัญญาตำแหน่ง" },
  ],
  audienceLabels: ["ผู้จัดจำหน่ายฟิล์มกันรอยอุตสาหกรรม", "โรงงานไดคัทอิเล็กทรอนิกส์", "ผู้ผลิตแผงเครื่องใช้ไฟฟ้า", "เครื่องใช้ไฟฟ้าและชิ้นส่วนอิเล็กทรอนิกส์", "ผู้แปรรูปอลูมิเนียมโปรไฟล์และผนังอาคาร", "ผู้แปรรูปม้วนและเคลือบ", "ผู้นำเข้าและบริษัทการค้า"],
});

const id = dict({
  navLabel: "Wilayah", hubTitle: "Pengadaan Regional & Pasokan Film Pelindung",
  hubSubtitle: "Lima halaman wilayah memetakan istilah pembeli lokal ke katalog model terdokumentasi, tujuh edisi bahasa, dan satu set informasi kontak yang konsisten.",
  hubNote: "Halaman ini menjelaskan cakupan layanan, bukan entitas lokal; tidak mengklaim kantor, gudang, nama agen, atau nomor telepon khusus wilayah. Nama, alamat, dan telepon (NAP) berasal dari satu sumber dan identik di semua versi bahasa. Peringkat tidak dijanjikan.",
  audienceTitle: "Jenis pembeli di wilayah ini", termIndex: "Peta kata kunci regional",
  termIndexNote: "Istilah bertanda turunan adalah gabungan akar kata yang ada dengan nama wilayah; menggambarkan maksud pencarian, bukan kapasitas atau entitas baru.",
  rawCol: "Istilah / akar", normCol: "Frasa mudah dibaca", derivedCol: "Turunan",
  tools: "Lanjut ke", back: "Semua wilayah", country: "Negara / kawasan", edition: "Edisi bahasa",
  faqTitle: "Pertanyaan tentang cakupan wilayah",
  introTpl: "**{name}** dilayani oleh edisi {edition} dan istilah regional di sekitar {lead}. ",
  body2: "Setiap halaman wilayah membaca lapisan data terbitan yang sama: [72 model terdokumentasi](/products) dalam 6 seri dengan substrat, ketebalan, daya kupas, dan aplikasi, [pusat dokumentasi teknis](/docs), serta catatan uji sampel kosong di [halaman mutu](/quality). Pemetaan kata kunci regional ada di [indeks topik](/topics) sehingga satu istilah punya satu halaman tujuan.",
  body3: "[Pemilih 60 detik](/selector) menyaring kebutuhan lokal menurut substrat, finishing, proses, waktu rekat, dan daya kupas; [sampel gratis](/free-sample) dan [halaman kontak](/contact) memakai informasi kontak terbitan yang sama dengan versi bahasa lain. Sebelum pesanan volume, jendela pengiriman dan syarat kustom dikonfirmasi tertulis.",
  napTitle: "Informasi kontak perusahaan", napNote: "Identik di ketujuh edisi bahasa, dibaca dari satu berkas data perusahaan, tidak diisi ulang per wilayah.",
  faq: [
    { q: "Apakah ada kantor atau gudang lokal di wilayah ini?", a: "Halaman ini tidak mengklaim entitas lokal. Cakupan menjelaskan edisi bahasa, katalog, dan kanal kontak mana yang melayani pembeli di wilayah tersebut." },
    { q: "Mengapa informasi kontak sama di setiap halaman wilayah?", a: "Konsistensi NAP adalah sinyal kepercayaan entitas. Satu sumber memberi data ke semua bahasa agar nama, alamat, dan telepon tidak pernah bertentangan." },
    { q: "Apakah posisi kata kunci regional dijamin?", a: "Tidak. Posisi bergantung pada algoritma, tautan eksternal, wilayah, dan fluktuasi. Halaman dibuat agar dapat diindeks dan diverifikasi, bukan menjanjikan peringkat." },
  ],
  audienceLabels: ["Distributor film pelindung industri", "Rumah die cutting elektronik", "Pemasok panel peralatan rumah tangga", "Elektronik konsumen & komponen", "Fabrikator profil aluminium & fasad", "Konverter & laminator", "Importir & perusahaan dagang"],
});

const ms = dict({
  navLabel: "Rantau", hubTitle: "Perolehan Rantau & Bekalan Filem Pelindung",
  hubSubtitle: "Lima halaman rantau memetakan istilah pembeli tempatan kepada katalog model berdokumen, tujuh edisi bahasa dan satu set maklumat hubungan yang konsisten.",
  hubNote: "Halaman ini menerangkan liputan perkhidmatan, bukan entiti tempatan; tiada dakwaan pejabat, gudang, nama ejen atau nombor telefon khusus rantau. Nama, alamat dan telefon (NAP) daripada satu sumber dan sama bagi setiap versi bahasa. Kedudukan tidak dijanjikan.",
  audienceTitle: "Jenis pembeli di rantau ini", termIndex: "Peta kata kunci rantau",
  termIndexNote: "Istilah bertanda terbitan ialah gabungan akar kata sedia ada dengan nama rantau; ia menggambarkan maksud carian, bukan kapasiti atau entiti baharu.",
  rawCol: "Istilah / akar", normCol: "Frasa mudah dibaca", derivedCol: "Terbitan",
  tools: "Teruskan ke", back: "Semua rantau", country: "Negara / kawasan", edition: "Edisi bahasa",
  faqTitle: "Soalan tentang liputan rantau",
  introTpl: "**{name}** dilayani oleh edisi {edition} dan istilah rantau sekitar {lead}. ",
  body2: "Setiap halaman rantau membaca lapisan data terbitan sama: [72 model berdokumen](/products) dalam 6 siri dengan substrat, ketebalan, daya kupas dan aplikasi, [pusat dokumentasi teknikal](/docs), serta rekod ujian sampel kosong di [halaman kualiti](/quality). Pemetaan kata kunci rantau berada dalam [indeks topik](/topics) supaya satu istilah mempunyai satu halaman tujuan.",
  body3: "[Pemilih 60 saat](/selector) menapis keperluan tempatan mengikut substrat, kemasan, proses, tempoh lekatan dan daya kupas; [sampel percuma](/free-sample) dan [halaman hubungi](/contact) menggunakan maklumat hubungan terbitan sama seperti versi bahasa lain. Sebelum pesanan pukal, tetingkap penghantaran dan syarat tersuai disahkan bertulis.",
  napTitle: "Maklumat hubungan syarikat", napNote: "Sama bagi ketujuh-tujuh edisi bahasa, dibaca daripada satu fail data syarikat, tidak diisi semula mengikut rantau.",
  faq: [
    { q: "Adakah pejabat atau gudang tempatan di rantau ini?", a: "Halaman ini tidak mendakwa entiti tempatan. Liputan menerangkan edisi bahasa, katalog dan saluran hubungan yang melayani pembeli di rantau itu." },
    { q: "Mengapa maklumat hubungan sama pada setiap halaman rantau?", a: "Konsistensi NAP ialah isyarat kepercayaan entiti. Satu sumber membekalkan semua bahasa supaya nama, alamat dan telefon tidak bercanggah." },
    { q: "Adakah kedudukan kata kunci rantau dijamin?", a: "Tidak. Kedudukan bergantung pada algoritma, pautan luar, rantau dan turun naik carian. Halaman dibina supaya boleh diindeks dan disemak, bukan menjanjikan kedudukan." },
  ],
  audienceLabels: ["Pengedar filem pelindung industri", "Rumah die cutting elektronik", "Pembekal panel perkakas rumah", "Elektronik pengguna & komponen", "Fabrikator profil aluminium & fasad", "Penukar & pelapis gulungan", "Pengimport & syarikat perdagangan"],
});

const ar = dict({
  navLabel: "المناطق", hubTitle: "التوريد الإقليمي وأفلام الحماية",
  hubSubtitle: "خمس صفحات إقليمية تربط مصطلحات المشترين المحليين بكتالوج الطرازات الموثق والإصدارات السبع اللغوية ومجموعة واحدة متسقة من بيانات الاتصال.",
  hubNote: "تصف هذه الصفحات نطاق الخدمة لا كيانات محلية؛ ولا يُدعى وجود مكتب أو مستودع أو اسم وكيل أو رقم هاتف خاص بالمنطقة. الاسم والعنوان والهاتف (NAP) من مصدر واحد ومتطابقة في كل النسخ اللغوية. لا نعد بترتيب بحثي.",
  audienceTitle: "أنواع المشترين في هذه المنطقة", termIndex: "خريطة الكلمات المفتاحية الإقليمية",
  termIndexNote: "المصطلحات الموسومة بالمشتقة هي تركيب بين جذر كلمة موجود واسم المنطقة؛ تصف نية البحث لا طاقة إنتاجية أو كياناً جديداً.",
  rawCol: "المصطلح / الجذر", normCol: "العبارة المقروءة", derivedCol: "مشتقة",
  tools: "تابع إلى", back: "كل المناطق", country: "البلد / المنطقة", edition: "الإصدار اللغوي",
  faqTitle: "أسئلة حول التغطية الإقليمية",
  introTpl: "**{name}** يخدمه الإصدار {edition} والمصطلحات الإقليمية حول {lead}. ",
  body2: "تقرأ كل صفحة إقليمية طبقة البيانات المنشورة نفسها: [72 طرازاً موثقاً](/products) في 6 سلاسل مع الركيزة والسُمك وقوة التقشير والتطبيق، و[مركز الوثائق التقنية](/docs)، وسجل اختبار العينات الفارغ في [صفحة الجودة](/quality). وتوجد خريطة الكلمات الإقليمية في [فهرس المواضيع](/topics) بحيث يكون لكل مصطلح صفحة وجهة واحدة.",
  body3: "تحوّل [أداة الاختيار في 60 ثانية](/selector) المتطلب المحلي إلى قائمة مختصرة حسب الركيزة والتشطيب والعملية ومدة الالتصاق وقوة التقشير؛ وتستخدم [العينات المجانية](/free-sample) و[صفحة الاتصال](/contact) بيانات الاتصال المنشورة نفسها الموجودة في سائر النسخ اللغوية. قبل الطلبية الكبيرة تُؤكَّد نوافذ التسليم والشروط المخصصة كتابةً.",
  napTitle: "بيانات اتصال الشركة", napNote: "متطابقة في الإصدارات اللغوية السبعة، تُقرأ من ملف بيانات شركة واحد، ولا تُكرَّر لكل منطقة.",
  faq: [
    { q: "هل لديكم مكتب أو مستودع محلي في هذه المنطقة؟", a: "لا تُدّعي هذه الصفحات أي كيان محلي. التغطية تعني أي إصدار لغوي وأي كتالوج وأي قناة اتصال تخدم المشترين في المنطقة." },
    { q: "لماذا بيانات الاتصال متطابقة في كل الصفحات الإقليمية؟", a: "اتساق NAP إشارة ثقة للكيان. مصدر واحد يغذي كل اللغات كي لا يختلف الاسم أو العنوان أو الهاتف." },
    { q: "هل تُضمن مراتب الكلمات الإقليمية؟", a: "لا. يعتمد الترتيب على الخوارزميات والروابط الخارجية والمنطقة وتقلبات البحث. الصفحات مبنية لتكون قابلة للفهرسة والتحقق، لا لوعد بمرتبة." },
  ],
  audienceLabels: ["موزعو أفلام الحماية الصناعية", "ورش القص بالقالب الإلكترونية", "موردو ألواح الأجهزة المنزلية", "الإلكترونيات الاستهلاكية والمكونات", "مصنّعو مقاطع الألومنيوم والواجهات", "شركات التحويل والتصفيح", "المستوردون والشركات التجارية"],
});

const MAP: Record<Locale, RegionsDict> = { en, zh, vi, th, id, ms, ar };
export function regionsDict(locale: string): RegionsDict { return MAP[locale as Locale] ?? en; }
