// 技术文档中心的轻量 UI 字典（独立于 messages，避免改动 7 个 i18n 文件）。
export interface DocsDict {
  navLabel: string;
  title: string;
  subtitle: string;
  empty: string;
  readMore: string;
  publishedOn: string;
  back: string;
  related: string;
  types: Record<string, string>;
  groupTitles: Record<string, string>;
  specNote: string;
  qualityCta: string;
  sampleCta: string;
  selectorCta: string;
  updated: string;
}

type D = Omit<DocsDict, "types" | "groupTitles"> & { types: string[] };

const list: Record<string, D> = {
  en: {
    navLabel: "Tech Docs",
    title: "Technical Documentation & Solutions",
    subtitle: "Test methods, specification references, application solutions and whitepapers — written for engineers and sourcing teams.",
    empty: "No documents published yet.",
    readMore: "Read document",
    publishedOn: "Published",
    back: "All documents",
    related: "Related documents",
    types: ["Technical Guide", "Application Solution", "Case Study", "Whitepaper"],
    specNote: "Specifications shown here are taken from the published model catalog. Confirm test conditions in writing before volume orders.",
    qualityCta: "Quality & test protocol",
    sampleCta: "Request samples",
    selectorCta: "Open 60-second selector",
    updated: "Updated",
  },
  zh: {
    navLabel: "技术文档",
    title: "技术文档与解决方案",
    subtitle: "测试方法、参数依据、应用方案与技术白皮书，面向工程师与采购团队。",
    empty: "暂无已发布文档。",
    readMore: "阅读文档",
    publishedOn: "发布于",
    back: "全部文档",
    related: "相关文档",
    types: ["技术指南", "应用方案", "案例研究", "技术白皮书"],
    specNote: "文中参数取自已公开的产品型号目录；批量订购前请以书面形式确认测试条件。",
    qualityCta: "品质与测试协议",
    sampleCta: "申请样品",
    selectorCta: "打开 60 秒选型器",
    updated: "更新于",
  },
  vi: {
    navLabel: "Tài liệu kỹ thuật",
    title: "Tài liệu kỹ thuật & Giải pháp",
    subtitle: "Phương pháp thử nghiệm, thông số kỹ thuật, giải pháp ứng dụng và sách trắng dành cho kỹ sư và bộ phận thu mua.",
    empty: "Chưa có tài liệu nào được công bố.",
    readMore: "Đọc tài liệu",
    publishedOn: "Xuất bản",
    back: "Tất cả tài liệu",
    related: "Tài liệu liên quan",
    types: ["Hướng dẫn kỹ thuật", "Giải pháp ứng dụng", "Nghiên cứu trường hợp", "Sách trắng"],
    specNote: "Thông số lấy từ danh mục model đã công bố; xác nhận điều kiện thử nghiệm bằng văn bản trước khi đặt hàng số lượng lớn.",
    qualityCta: "Chất lượng & quy trình thử nghiệm",
    sampleCta: "Yêu cầu mẫu",
    selectorCta: "Mở công cụ chọn màng 60 giây",
    updated: "Cập nhật",
  },
  th: {
    navLabel: "เอกสารเทคนิค",
    title: "เอกสารเทคนิค & โซลูชัน",
    subtitle: "วิธีทดสอบ ข้อมูลจำเพาะ โซลูชันการใช้งาน และเอกสารไวท์เปเปอร์ สำหรับวิศวกรและทีมจัดซื้อ",
    empty: "ยังไม่มีเอกสารที่เผยแพร่",
    readMore: "อ่านเอกสาร",
    publishedOn: "เผยแพร่เมื่อ",
    back: "เอกสารทั้งหมด",
    related: "เอกสารที่เกี่ยวข้อง",
    types: ["คู่มือเทคนิค", "โซลูชันการใช้งาน", "กรณีศึกษา", "ไวท์เปเปอร์"],
    specNote: "ข้อมูลจำเพาะอ้างอิงจากแคตตาล็อกที่เผยแพร่ ควรยืนยันเงื่อนไขการทดสอบเป็นลายลักษณ์อักษรก่อนสั่งซื้อจำนวนมาก",
    qualityCta: "คุณภาพและวิธีทดสอบ",
    sampleCta: "ขอตัวอย่าง",
    selectorCta: "เปิดเครื่องมือเลือกฟิล์ม 60 วินาที",
    updated: "อัปเดต",
  },
  id: {
    navLabel: "Dokumen Teknis",
    title: "Dokumentasi Teknis & Solusi",
    subtitle: "Metode pengujian, referensi spesifikasi, solusi aplikasi, dan whitepaper untuk insinyur serta tim purchasing.",
    empty: "Belum ada dokumen yang diterbitkan.",
    readMore: "Baca dokumen",
    publishedOn: "Diterbitkan",
    back: "Semua dokumen",
    related: "Dokumen terkait",
    types: ["Panduan Teknis", "Solusi Aplikasi", "Studi Kasus", "Whitepaper"],
    specNote: "Spesifikasi mengacu pada katalog model yang dipublikasikan; konfirmasikan kondisi pengujian secara tertulis sebelum pesanan volume.",
    qualityCta: "Mutu & protokol pengujian",
    sampleCta: "Minta sampel",
    selectorCta: "Buka pemilih 60 detik",
    updated: "Diperbarui",
  },
  ms: {
    navLabel: "Dokumen Teknikal",
    title: "Dokumentasi Teknikal & Penyelesaian",
    subtitle: "Kaedah ujian, rujukan spesifikasi, penyelesaian aplikasi dan kertas putih untuk jurutera serta pasukan perolehan.",
    empty: "Tiada dokumen diterbitkan lagi.",
    readMore: "Baca dokumen",
    publishedOn: "Diterbitkan",
    back: "Semua dokumen",
    related: "Dokumen berkaitan",
    types: ["Panduan Teknikal", "Penyelesaian Aplikasi", "Kajian Kes", "Kertas Putih"],
    specNote: "Spesifikasi daripada katalog model yang diterbitkan; sahkan syarat ujian secara bertulis sebelum pesanan pukal.",
    qualityCta: "Kualiti & protokol ujian",
    sampleCta: "Mohon sampel",
    selectorCta: "Buka pemilih 60 saat",
    updated: "Dikemaskini",
  },
  ar: {
    navLabel: "الوثائق التقنية",
    title: "الوثائق التقنية والحلول",
    subtitle: "طرق الاختبار ومراجع المواصفات وحلول التطبيقات والأوراق البيضاء للمهندسين وفرق المشتريات.",
    empty: "لم تُنشر وثائق بعد.",
    readMore: "اقرأ الوثيقة",
    publishedOn: "نُشرت في",
    back: "كل الوثائق",
    related: "وثائق ذات صلة",
    types: ["دليل تقني", "حل تطبيقي", "دراسة حالة", "ورقة بيضاء"],
    specNote: "المواصفات مأخوذة من كتالوج الطرازات المنشور؛ يُرجى تأكيد شروط الاختبار كتابةً قبل الطلبات الكبيرة.",
    qualityCta: "الجودة وبروتوكول الاختبار",
    sampleCta: "طلب عينات",
    selectorCta: "افتح أداة الاختيار في 60 ثانية",
    updated: "آخر تحديث",
  },
};

const KEYS = ["guide", "solution", "case", "whitepaper"];
const GROUP_TITLES: Record<string, Record<string, string>> = {
  en: { guide: "Technical Guides", solution: "Application Solutions", case: "Case Studies", whitepaper: "Whitepapers" },
  zh: { guide: "技术指南", solution: "应用方案", case: "案例研究", whitepaper: "技术白皮书" },
  vi: { guide: "Hướng dẫn kỹ thuật", solution: "Giải pháp ứng dụng", case: "Nghiên cứu trường hợp", whitepaper: "Sách trắng" },
  th: { guide: "คู่มือเทคนิค", solution: "โซลูชันการใช้งาน", case: "กรณีศึกษา", whitepaper: "ไวท์เปเปอร์" },
  id: { guide: "Panduan Teknis", solution: "Solusi Aplikasi", case: "Studi Kasus", whitepaper: "Whitepaper" },
  ms: { guide: "Panduan Teknikal", solution: "Penyelesaian Aplikasi", case: "Kajian Kes", whitepaper: "Kertas Putih" },
  ar: { guide: "الأدلة التقنية", solution: "الحلول التطبيقية", case: "دراسات الحالة", whitepaper: "الأوراق البيضاء" },
};

export function docsDict(locale: string): DocsDict {
  const d = list[locale] || list.en;
  const types: Record<string, string> = {};
  KEYS.forEach((k, i) => (types[k] = d.types[i]));
  return { ...d, types, groupTitles: GROUP_TITLES[locale] || GROUP_TITLES.en };
}

export function docTypeLabel(locale: string, type: string) {
  return docsDict(locale).types[type] || type;
}
