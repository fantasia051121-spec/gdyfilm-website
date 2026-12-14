/** 服务承诺（SLA）与样品测试协议的 7 语种文案。
 * 只复用站点已公开承诺的时段与时效，不新增未经确认的数字或客户/认证声明。 */

export type SlaDict = {
  title: string;
  intro: string;
  rows: [string, string][];
  protocolTitle: string;
  protocolDesc: string;
  download: string;
  note: string;
};

export const SLA_I18N: Record<string, SlaDict> = {
  en: {
    title: "Service commitments",
    intro: "What you can hold us to when evaluating a film — in writing, before any bulk order.",
    rows: [
      ["Enquiry response", "Weekdays 09:00–18:00 (GMT+8), by form or WhatsApp"],
      ["Sample dispatch", "Within 24 hours once the model and application are confirmed"],
      ["Delivery scope", "5–7 days to major Southeast Asian ports for standard stock models; custom grades and customs clearance are quoted separately"],
      ["Batch follow-up", "Record application time, storage conditions and surface state after peel; we trace by batch and work through deviations with you"],
    ],
    protocolTitle: "Sample test protocol",
    protocolDesc: "Use the same record sheet for our samples and any other supplier's, so the comparison is made under identical conditions. Fill in your own substrate, dwell and peel results — the template contains no pre-filled data.",
    download: "Download the blank test record (CSV)",
    note: "Commitments apply to published standard models and the regions stated above. Confirm lead time and conditions in writing before placing an order.",
  },
  zh: {
    title: "服务承诺",
    intro: "批量订购之前，可以白纸黑字要求我们兑现的几件事。",
    rows: [
      ["询盘响应", "工作日 09:00–18:00（GMT+8），表单或 WhatsApp 均可"],
      ["样品寄出", "型号与应用场景确认后 24 小时内寄出"],
      ["交付范围", "常备标准型号 5–7 天到东南亚主要港口；定制规格与清关时间另计"],
      ["批次跟进", "记录贴膜时间、存放条件、撕膜后表面状态，按批次追溯并共同处理偏差"],
    ],
    protocolTitle: "样品测试协议",
    protocolDesc: "对我们和任何其他供应商的样品使用同一张记录表，保证对比条件一致。请填写您自己的基材、存放时长与剥离结果；模板不含预填数据。",
    download: "下载空白测试记录模板（CSV）",
    note: "以上承诺适用于已公开的标准型号与上述区域，下单前请以书面形式确认交期与条件。",
  },
  vi: {
    title: "Cam kết dịch vụ",
    intro: "Những điều bạn có thể yêu cầu chúng tôi thực hiện, bằng văn bản, trước khi đặt hàng số lượng lớn.",
    rows: [
      ["Phản hồi yêu cầu", "Ngày làm việc 09:00–18:00 (GMT+8), qua biểu mẫu hoặc WhatsApp"],
      ["Gửi mẫu", "Trong vòng 24 giờ sau khi xác nhận mã và ứng dụng"],
      ["Phạm vi giao hàng", "5–7 ngày đến các cảng chính Đông Nam Á với mã tiêu chuẩn có sẵn; mã đặt riêng và thông quan báo giá riêng"],
      ["Theo dõi lô hàng", "Ghi lại thời gian dán, điều kiện lưu kho và trạng thái bề mặt sau khi bóc; truy vết theo lô và cùng xử lý sai lệch"],
    ],
    protocolTitle: "Quy trình thử mẫu",
    protocolDesc: "Dùng chung một biểu ghi chép cho mẫu của chúng tôi và của bất kỳ nhà cung cấp nào khác để so sánh trong cùng điều kiện. Điền vật liệu, thời gian lưu và kết quả bóc của bạn — biểu mẫu không có dữ liệu điền sẵn.",
    download: "Tải biểu ghi chép thử nghiệm trống (CSV)",
    note: "Cam kết áp dụng cho mã tiêu chuẩn đã công bố và các khu vực nêu trên. Hãy xác nhận thời gian và điều kiện bằng văn bản trước khi đặt hàng.",
  },
  th: {
    title: "ข้อผูกมัดด้านบริการ",
    intro: "สิ่งที่คุณสามารถเรียกร้องจากเราเป็นลายลักษณ์อักษร ก่อนสั่งซื้อจำนวนมาก",
    rows: [
      ["การตอบกลับ", "วันทำการ 09:00–18:00 (GMT+8) ผ่านแบบฟอร์มหรือ WhatsApp"],
      ["จัดส่งตัวอย่าง", "ภายใน 24 ชั่วโมงหลังยืนยันรุ่นและการใช้งาน"],
      ["ขอบเขตการส่งมอบ", "5–7 วันถึงท่าเรือหลักในเอเชียตะวันออกเฉียงใต้สำหรับรุ่นมาตรฐาน รุ่นสั่งทำและพิธีการศุลกากรเสนอราคาแยก"],
      ["ติดตามล็อต", "บันทึกเวลาแปะ สภาพจัดเก็บ และสภาพผิวหลังลอก ตรวจสอบย้อนกลับตามล็อตและร่วมแก้ไขความคลาดเคลื่อน"],
    ],
    protocolTitle: "แนวทางทดสอบตัวอย่าง",
    protocolDesc: "ใช้แบบบันทึกเดียวกันกับตัวอย่างของเราและของผู้ผลิตรายอื่น เพื่อให้เปรียบเทียบภายใต้เงื่อนไขเดียวกัน กรอกข้อมูลวัสดุ ระยะเวลา และผลการลอกของคุณเอง แบบฟอร์มไม่มีข้อมูลที่กรอกไว้ล่วงหน้า",
    download: "ดาวน์โหลดแบบบันทึกว่าง (CSV)",
    note: "ข้อผูกมัดใช้กับรุ่นมาตรฐานที่เผยแพร่และพื้นที่ที่ระบุข้างต้น ควรยืนยันระยะเวลาและเงื่อนไขเป็นลายลักษณ์อักษรก่อนสั่งซื้อ",
  },
  id: {
    title: "Komitmen layanan",
    intro: "Hal yang dapat Anda tagih secara tertulis sebelum pesanan massal.",
    rows: [
      ["Respons pertanyaan", "Hari kerja 09:00–18:00 (GMT+8), melalui formulir atau WhatsApp"],
      ["Pengiriman sampel", "Dalam 24 jam setelah model dan aplikasi dikonfirmasi"],
      ["Cakupan pengiriman", "5–7 hari ke pelabuhan utama Asia Tenggara untuk model standar; grade khusus dan bea cukai ditawarkan terpisah"],
      ["Tindak lanjut batch", "Catat waktu aplikasi, kondisi penyimpanan dan keadaan permukaan setelah dilepas; telusuri per batch dan tangani penyimpangan bersama"],
    ],
    protocolTitle: "Protokol uji sampel",
    protocolDesc: "Gunakan lembar catatan yang sama untuk sampel kami dan pemasok lain agar perbandingan dilakukan pada kondisi identik. Isi sendiri material, lama simpan dan hasil lepas — templat tidak berisi data isian.",
    download: "Unduh lembar catatan kosong (CSV)",
    note: "Komitmen berlaku untuk model standar yang dipublikasikan dan wilayah tersebut. Konfirmasi waktu dan syarat secara tertulis sebelum memesan.",
  },
  ms: {
    title: "Komitmen perkhidmatan",
    intro: "Perkara yang boleh anda tuntut secara bertulis sebelum pesanan pukal.",
    rows: [
      ["Respons pertanyaan", "Hari bekerja 09:00–18:00 (GMT+8), melalui borang atau WhatsApp"],
      ["Penghantaran sampel", "Dalam 24 jam selepas model dan aplikasi disahkan"],
      ["Skop penghantaran", "5–7 hari ke pelabuhan utama Asia Tenggara bagi model standard sedia ada; gred khas dan pelepasan kastam disebut harga berasingan"],
      ["Susulan kelompok", "Rekod masa lekat, keadaan simpanan dan keadaan permukaan selepas tanggal; jejak mengikut kelompok dan tangani sisihan bersama"],
    ],
    protocolTitle: "Protokol ujian sampel",
    protocolDesc: "Gunakan borang rekod yang sama untuk sampel kami dan mana-mana pembekal lain supaya perbandingan dibuat dalam keadaan sama. Isi sendiri bahan, tempoh simpan dan keputusan tanggal — templat tiada data praisi.",
    download: "Muat turun borang rekod kosong (CSV)",
    note: "Komitmen terpakai pada model standard yang diterbitkan dan wilayah di atas. Sahkan masa dan syarat secara bertulis sebelum membuat pesanan.",
  },
  ar: {
    title: "التزامات الخدمة",
    intro: "ما يمكن أن تطلبه منا كتابياً قبل أي طلب بالجملة.",
    rows: [
      ["الرد على الاستفسارات", "أيام العمل 09:00–18:00 (GMT+8)، عبر النموذج أو واتساب"],
      ["إرسال العينة", "خلال 24 ساعة بعد تأكيد الطراز والتطبيق"],
      ["نطاق التسليم", "5–7 أيام إلى الموانئ الرئيسية في جنوب شرق آسيا للطرازات القياسية؛ الدرجات المخصصة والتخليص الجمركي تسعّر منفصلة"],
      ["متابعة الدفعة", "سجّل وقت اللصق وظروف التخزين وحالة السطح بعد الانفصال؛ نتتبع حسب الدفعة ونعالج الانحرافات معك"],
    ],
    protocolTitle: "بروتوكول اختبار العينة",
    protocolDesc: "استخدم نفس ورقة التسجيل لعيناتنا ولأي مورد آخر حتى تتم المقارنة في ظروف متطابقة. املأ بيانات مادتك ومدة البقاء ونتائج الانفصال بنفسك — القالب لا يحتوي بيانات مسبقة.",
    download: "تنزيل ورقة تسجيل فارغة (CSV)",
    note: "تسري الالتزامات على الطرازات القياسية المنشورة والمناطق المذكورة. تأكد من المدة والشروط كتابياً قبل الطلب.",
  },
};

export function slaDict(locale: string): SlaDict {
  return SLA_I18N[locale] || SLA_I18N.en;
}
