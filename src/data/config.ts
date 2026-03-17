const U = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=85`;

export const siteConfig = {
  name: "ART LİFE",
  nameFull: "ART LİFE & Kadın Kuaför",
  tagline: "Güzelliğin\nEn Samimi\nHali.",
  subtitle:
    "Konyaaltı'nda Merve & Mehmet'in ustalığıyla saç, renk ve bakım — her randevuda kendinizi yeniden keşfedin.",
  phone: "0530 171 17 50",
  phoneHref: "tel:+905301711750",
  address: "Toroslar Cd. Şükran Hanım Apt. D:14/2, Toros / Konyaaltı, Antalya",
  hours: [
    { days: "Pzt, Çar – Paz", time: "09:00 – 20:00" },
    { days: "Salı", time: "Kapalı" },
  ],
  whatsapp:
    "https://wa.me/905301711750?text=Merhaba%2C%20randevu%20almak%20istiyorum.",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.261951436758!2d30.6452229!3d36.8840812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c391cc9799c045%3A0x2929ce5671b88f2b!2zQVJUIEzEsEZFICYgS2FkxLFuIEt1YWbDtnI!5e0!3m2!1str!2str!4v1773783507375!5m2!1str!2str",
  geo: { latitude: "36.8840812", longitude: "30.6452229" },

  /* Hero image */
  heroImage: U("1560066984-138dadb4c035", 1400, 1800),

  stats: [
    { value: "5.0", label: "Google Puanı" },
    { value: "2", label: "Uzman Stilist" },
    { value: "100+", label: "Mutlu Müşteri" },
  ],
} as const;

export const marqueeItems = [
  "Saç Boyama",
  "Ombre & Balayage",
  "Fön & Şekillendirme",
  "Manikür",
  "Pedikür",
  "Saç Bakım",
  "Keratin",
  "Gelin Saçı",
];

export const gallery = [
  /* item 1 — tall, spans 2 rows on desktop */
  {
    id: 1,
    src: U("1522337360788-8b13dee7a37e", 700, 1000),
    alt: "Kusursuz saç tasarımı — ART LİFE Konyaaltı",
    label: "Renk Tasarımı",
  },
  /* items 2-5 — single cells */
  {
    id: 2,
    src: U("1519699047748-de8e457a634e", 700, 520),
    alt: "Profesyonel fön ve şekillendirme",
    label: "Fön & Stil",
  },
  {
    id: 3,
    src: U("1604654894610-df63bc536371", 700, 520),
    alt: "Manikür ve tırnak bakımı",
    label: "Manikür",
  },
  {
    id: 4,
    src: U("1562322140-8baeececf3df", 700, 520),
    alt: "Ombre ve balayage tekniği",
    label: "Ombre & Balayage",
  },
  {
    id: 5,
    src: U("1595476108010-b4d1f102b1b1", 700, 520),
    alt: "Saç bakım ve keratin",
    label: "Saç Bakım",
  },
  /* item 6 — wide, spans all 3 cols on desktop */
  {
    id: 6,
    src: U("1521590832167-7bcbfaa6381f", 1600, 700),
    alt: "ART LİFE güzellik salonu atmosferi",
    label: "Salon",
  },
] as const;

export const reviews = [
  {
    id: 1,
    text: "Güler yüz, sohbet ve hizmet kalitesi gerçekten çok güzel. Memnun kalıp ayrılacağınız tek adres. Merve & Mehmet teşekkür ederim.",
    author: "Zeynep A.",
    rating: 5,
  },
  {
    id: 2,
    text: "Daha içeri girer girmez kendinizi rahat ve güvende hissediyorsunuz. Uzun zamandır bu kadar memnun ayrıldığım bir yer olmamıştı.",
    author: "Dilek T.",
    rating: 5,
  },
  {
    id: 3,
    text: "Her şeyi vaat etmek yerine gerçeği söyleyen dürüst bir usta. Saçlarımın bu kadar güzel olacağını tahmin etmemiştim.",
    author: "Kader K.",
    rating: 5,
  },
] as const;

export const services = [
  { no: "01", name: "Saç Boyama", desc: "Kişiye özel renk analizi ve uygulama" },
  { no: "02", name: "Ombre & Balayage", desc: "Modern geçiş teknikleri, doğal sonuçlar" },
  { no: "03", name: "Fön & Şekillendirme", desc: "Günlük fön, düzleştirme ve özel stil" },
  { no: "04", name: "Saç Bakım", desc: "Keratin, botoks ve onarım maskeleri" },
  { no: "05", name: "Manikür & Pedikür", desc: "El ve ayak bakımı, kalıcı oje" },
  { no: "06", name: "Gelin Saçı", desc: "Düğün ve özel anlar için tasarım" },
] as const;
