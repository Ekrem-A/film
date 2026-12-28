// Admin panelindeki "Ayarlar" ekranı bu varsayılanların yerine geçer.
export const DEFAULT_SETTINGS = {
  site_name: "Cam Filmi Atölyesi",
  tagline: "Profesyonel mimari cam filmi uygulaması",
  phone: "",
  whatsapp: "",
  email: "",
  address: "İstanbul",
  working_hours: "Pazartesi - Cumartesi 09:00 - 18:00",
  instagram: "",
  service_areas: "",
  min_order_price: "",
  vat_rate: "20",
};

export type SettingKey = keyof typeof DEFAULT_SETTINGS;
export type SiteSettings = Record<SettingKey, string>;

export const SETTING_FIELDS: { key: SettingKey; label: string; help?: string }[] = [
  { key: "site_name", label: "İşletme adı" },
  { key: "tagline", label: "Kısa tanıtım" },
  { key: "phone", label: "Telefon", help: "Örn. 0532 000 00 00. Boşsa arama butonları gizlenir." },
  { key: "whatsapp", label: "WhatsApp numarası", help: "Boşsa WhatsApp butonları gizlenir." },
  { key: "email", label: "E-posta" },
  { key: "address", label: "Adres" },
  { key: "working_hours", label: "Çalışma saatleri" },
  { key: "instagram", label: "Instagram adresi", help: "https:// ile başlayan tam adres" },
  { key: "service_areas", label: "Hizmet bölgeleri", help: "Virgülle ayırın. Örn. Kadıköy, Ataşehir" },
  { key: "min_order_price", label: "Minimum iş bedeli (TL, KDV hariç)", help: "Hesaplayıcıda kullanılır." },
  { key: "vat_rate", label: "KDV oranı (%)" },
];

export const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/services", label: "Hizmetler" },
  { href: "/portfolio", label: "Çalışmalar" },
  { href: "/calculator", label: "Hesaplayıcı" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "Hakkımızda" },
  { href: "/contact", label: "İletişim" },
];

export const FAQ_ITEMS = [
  {
    question: "Cam filmi uygulaması ne kadar sürer?",
    answer:
      "Süre cam sayısına ve ölçülere bağlıdır. Ev uygulamalarının çoğu aynı gün tamamlanır; büyük cephe projeleri birkaç gün sürebilir.",
  },
  {
    question: "Film camın iç yüzeyine mi, dış yüzeyine mi uygulanır?",
    answer:
      "Çoğunlukla iç yüzeye uygulanır. Isı etkisini artırmak veya iç yüzeye erişim olmadığında dış cepheye uygun özel filmler kullanılır.",
  },
  {
    question: "Aynalı film gece de mahremiyet sağlar mı?",
    answer:
      "Hayır. Gece içeride ışık açıkken dışarıdan içerisi görülebilir. Gece mahremiyeti için buzlu film veya perde gerekir.",
  },
  {
    question: "Cam filmi sökülebilir mi?",
    answer:
      "Evet. Film, cama zarar vermeden sökülebilir ve yenisiyle değiştirilebilir. Söküm işlemini uygulamacıya yaptırmanızı öneririz.",
  },
  {
    question: "Uygulamadan sonra camda kabarcık görünmesi normal mi?",
    answer:
      "İlk günlerde küçük su kabarcıkları ve hafif bulanıklık olabilir. Film kurudukça kaybolur. Kaybolmazsa bizimle iletişime geçin.",
  },
  {
    question: "Fiyat nasıl belirlenir?",
    answer:
      "Film türü, toplam cam alanı, rulo kesim firesi ve uygulama yerinin erişim koşulları fiyatı belirler. Hesaplayıcı ile ön fikir edinebilirsiniz.",
  },
];
