import Image from "next/image";
import { siteConfig, gallery, reviews, services, marqueeItems } from "@/data/config";
import FadeIn from "@/components/FadeIn";
import GalleryItem from "@/components/GalleryImage";

/* ─── Icons ─────────────────────────────────────────────────── */

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
);

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

const ClockIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const StarIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);


const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ─── Helpers ───────────────────────────────────────────────── */

/** Wraps & in font-sans so Playfair's ornate ampersand doesn't render */
function N({ v }: { v: string }) {
  if (!v.includes(" & ")) return <>{v}</>;
  const [a, b] = v.split(" & ");
  return <>{a}<span className="font-sans font-light"> &amp; </span>{b}</>;
}

const Divider = () => (
  <div className="flex items-center gap-4">
    <span className="h-px flex-1 bg-[#E5DDD6]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#C9908E]" />
    <span className="h-px flex-1 bg-[#E5DDD6]" />
  </div>
);

/* ─── Page ──────────────────────────────────────────────────── */

export default function Home() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <main className="min-h-screen overflow-hidden">

      {/* ══════════ NAVBAR ════════════════════════════════════ */}
      <header className="fixed top-0 inset-x-0 z-50
                         bg-[#FAF8F5]/80 backdrop-blur-xl
                         border-b border-[#E5DDD6]/50">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 h-[58px]
                        flex items-center justify-between">
          <a href="/" className="cursor-pointer">
            <span className="font-serif text-[20px] font-semibold tracking-[0.14em] text-[#2E2520]">
              ART LİFE
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.16em] uppercase text-[#6B5E55]">
            <a href="#hizmetler" className="hover:text-[#2E2520] transition-colors duration-200 cursor-pointer">Hizmetler</a>
            <a href="#galeri"    className="hover:text-[#2E2520] transition-colors duration-200 cursor-pointer">Galeri</a>
            <a href="#iletisim"  className="hover:text-[#2E2520] transition-colors duration-200 cursor-pointer">İletişim</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer"
               className="hidden sm:flex items-center gap-1.5 text-[#25D366] border border-[#25D366]/40
                          hover:bg-[#25D366] hover:text-white hover:border-[#25D366]
                          text-[12px] tracking-wide font-sans font-medium px-3.5 py-1.5
                          transition-colors duration-300 cursor-pointer">
              <WhatsAppIcon className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <a href={siteConfig.phoneHref}
               className="flex items-center gap-1.5 bg-[#2E2520] hover:bg-[#C9908E] text-white
                          text-[12px] tracking-wide font-sans font-medium px-4 py-1.5
                          transition-colors duration-300 cursor-pointer">
              <PhoneIcon className="w-3.5 h-3.5" />
              Randevu
            </a>
          </div>
        </div>
      </header>

      {/* ══════════ HERO ══════════════════════════════════════ */}
      <section className="relative min-h-[100svh] pt-[58px]">

        {/* Full-bleed background image — visible on all sizes */}
        <Image
          src={siteConfig.heroImage}
          alt="ART LİFE Kadın Kuaför — Konyaaltı Antalya"
          fill priority
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Mobile: dark gradient bottom-up */}
        <div className="absolute inset-0 md:hidden
                        bg-gradient-to-t from-[#1C1410]/90 via-[#1C1410]/45 to-[#1C1410]/10" />

        {/* Desktop: cream gradient left-to-right — fades image into cream */}
        <div className="absolute inset-0 hidden md:block
                        bg-gradient-to-r from-[#FAF8F5]/97 via-[#FAF8F5]/75 to-transparent" />

        {/* Text content */}
        <div className="relative z-10 min-h-[calc(100svh-58px)] flex flex-col
                        justify-end md:justify-center
                        px-5 sm:px-8 md:pl-16 lg:pl-20 xl:pl-28
                        pb-10 pt-24 md:pb-0 md:pt-0
                        md:max-w-[58%] lg:max-w-[52%]">

          <FadeIn>
            <div className="inline-flex items-center gap-3 mb-5 md:mb-7">
              <span className="h-px w-10 bg-[#C9908E]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C9908E] font-sans">
                Konyaaltı · Antalya
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <h1 className="font-serif font-semibold leading-[1.03] tracking-[-0.02em]
                           text-white md:text-[#2E2520]"
                style={{ fontSize: "clamp(44px, 6.5vw, 96px)" }}>
              Güzelliğin<br />
              <em className="not-italic font-normal text-[#C9908E]">En Samimi</em><br />
              Hali.
            </h1>
          </FadeIn>

          <FadeIn delay={200}>
            <p className="mt-5 md:mt-6 font-sans leading-relaxed max-w-[360px]
                          text-white/70 md:text-[#6B5E55] text-[15px]">
              {siteConfig.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="mt-7 md:mt-8 flex flex-wrap gap-3">
              <a href={siteConfig.phoneHref}
                 className="inline-flex items-center gap-2 font-sans font-semibold text-sm tracking-wide
                            px-6 py-3.5 transition-colors duration-300 cursor-pointer
                            bg-white text-[#2E2520] hover:bg-[#C9908E] hover:text-white
                            md:bg-[#2E2520] md:text-white md:hover:bg-[#C9908E]">
                <PhoneIcon className="w-4 h-4" />
                Randevu Al
              </a>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white
                            font-sans font-semibold text-sm tracking-wide
                            px-6 py-3.5 transition-colors duration-300 cursor-pointer">
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={420}>
            <div className="mt-8 md:mt-10 flex items-center gap-2.5">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <StarIcon key={i} className="w-3.5 h-3.5 text-[#C9908E]" />)}
              </div>
              <span className="text-[10px] tracking-[0.22em] font-sans uppercase
                               text-white/55 md:text-[#6B5E55]">
                5.0 — Google Yorumları
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ STATS STRIP (replaces marquee) ════════════ */}
      <div className="bg-white border-y border-[#E5DDD6]">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-3 divide-x divide-[#E5DDD6]">
            {siteConfig.stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center py-7 md:py-9 px-2 md:px-8">
                <span className="font-serif text-[28px] md:text-[42px] lg:text-[52px]
                                 font-medium text-[#2E2520] leading-none">
                  {s.value}
                </span>
                <span className="mt-1.5 text-[9px] md:text-[10px] tracking-[0.2em] uppercase
                                 text-[#C9908E] font-sans text-center leading-snug">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════ MANIFESTO ═════════════════════════════════ */}
      <section className="py-24 md:py-36 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <FadeIn>
            <p className="font-serif font-medium text-[#2E2520] leading-tight"
               style={{ fontSize: "clamp(28px, 4.5vw, 58px)" }}>
              İyi bir kuaför saçınızı değiştirir.{" "}
              <em className="font-normal italic text-[#C9908E]">
                Harika bir kuaför kendinize bakış açınızı.
              </em>
            </p>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="mt-8 flex justify-center">
              <span className="h-px w-16 bg-[#C9908E]" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════════════════════════════ */}
      <section id="hizmetler" className="py-20 md:py-28 bg-[#FAF8F5]">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8">

          <FadeIn>
            <div className="mb-12 md:mb-16">
              <Divider />
              <p className="mt-5 text-[10px] tracking-[0.28em] uppercase text-[#C9908E] font-sans text-center">
                Hizmetler
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-x-16 lg:gap-x-24">
            {services.map((svc, i) => (
              <FadeIn key={svc.no} delay={i * 70}>
                <div className="service-item group flex items-baseline gap-5
                                py-5 border-b border-[#E5DDD6] cursor-default">
                  <span className="w-6 text-[10px] tracking-[0.18em] text-[#C9908E] font-sans
                                   group-hover:text-[#B07A78] transition-colors duration-300 flex-shrink-0">
                    {svc.no}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="font-serif text-xl md:text-[22px] text-[#2E2520]">
                      <N v={svc.name} />
                    </span>
                    <p className="mt-0.5 text-[13px] text-[#6B5E55] font-sans">{svc.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ GALLERY ═══════════════════════════════════ */}
      <section id="galeri" className="py-20 md:py-28 bg-white">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8">

          <FadeIn>
            <div className="flex items-end justify-between mb-12 md:mb-16">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#C9908E] font-sans mb-2">
                  Galeri
                </p>
                <h2 className="font-serif font-medium text-[#2E2520] leading-tight"
                    style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
                  Ellerimizden<br />
                  <em className="font-normal italic text-[#C9908E]">çıkan işler.</em>
                </h2>
              </div>
              <span className="hidden sm:block text-[10px] tracking-[0.22em] uppercase
                               text-[#6B5E55] font-sans pb-1 self-end">
                {gallery.length} çalışma
              </span>
            </div>
          </FadeIn>

          <div className="gallery-grid">
            {gallery.map((item, i) => (
              <FadeIn key={item.id} delay={i * 60}>
                <GalleryItem
                  src={item.src}
                  alt={item.alt}
                  label={item.label}
                  index={i}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ REVIEWS ═══════════════════════════════════ */}
      <section className="py-20 md:py-32 bg-[#FAF8F5] overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8">

          <FadeIn>
            <div className="mb-12 md:mb-16">
              <Divider />
              <p className="mt-5 text-[10px] tracking-[0.28em] uppercase text-[#C9908E] font-sans text-center">
                5.0 · Google Yorumları
              </p>
            </div>
          </FadeIn>

          {/* Featured quote */}
          <FadeIn>
            <div className="relative text-center max-w-3xl mx-auto mb-14">
              <div aria-hidden
                   className="font-serif select-none pointer-events-none absolute
                              -top-8 left-1/2 -translate-x-1/2
                              text-[160px] md:text-[200px] leading-none text-[#F0DFDD]">
                &#8220;
              </div>
              <blockquote className="relative z-10 font-serif font-medium text-[#2E2520] leading-snug px-4"
                          style={{ fontSize: "clamp(22px, 3vw, 38px)" }}>
                &ldquo;{reviews[0].text}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#C9908E]" />
                <span className="text-[12px] text-[#6B5E55] font-sans tracking-widest">
                  {reviews[0].author}
                </span>
                <span className="h-px w-8 bg-[#C9908E]" />
              </div>
              <div className="mt-3 flex justify-center gap-0.5">
                {[1,2,3,4,5].map(i => <StarIcon key={i} className="w-3.5 h-3.5 text-[#C9908E]" />)}
              </div>
            </div>
          </FadeIn>

          {/* Two secondary reviews */}
          <div className="grid md:grid-cols-2 gap-px bg-[#E5DDD6] border border-[#E5DDD6]">
            {reviews.slice(1).map((r, i) => (
              <FadeIn key={r.id} delay={i * 120}>
                <div className="bg-[#FAF8F5] p-8 md:p-10 lg:p-12">
                  <p className="font-sans text-[15px] text-[#4A3F38] leading-[1.8] mb-6">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(j => <StarIcon key={j} className="w-3 h-3 text-[#C9908E]" />)}
                    </div>
                    <span className="text-[11px] tracking-widest text-[#6B5E55] font-sans uppercase">
                      {r.author}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA BANNER ════════════════════════════════ */}
      <section className="bg-[#C9908E]">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 py-16 md:py-20
                        flex flex-col md:flex-row items-center justify-between gap-8">
          <FadeIn>
            <h2 className="font-serif font-medium text-white leading-tight text-center md:text-left"
                style={{ fontSize: "clamp(28px, 3.5vw, 46px)" }}>
              Sizi tanımak için<br />
              <em className="not-italic font-normal text-white/70">sabırsızlanıyoruz.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href={siteConfig.phoneHref}
                 className="inline-flex items-center gap-2.5 bg-white hover:bg-[#FAF8F5]
                            text-[#2E2520] font-sans font-bold text-sm tracking-wide
                            px-8 py-4 transition-colors duration-300 cursor-pointer">
                <PhoneIcon className="w-4 h-4" />
                {siteConfig.phone}
              </a>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d]
                            text-white font-sans font-bold text-sm tracking-wide
                            px-8 py-4 transition-colors duration-300 cursor-pointer">
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ CONTACT + MAP ═════════════════════════════ */}
      <section id="iletisim" className="py-20 md:py-28 bg-white">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8">

          <FadeIn>
            <div className="mb-12 md:mb-16">
              <Divider />
              <p className="mt-5 text-[10px] tracking-[0.28em] uppercase text-[#C9908E] font-sans text-center">
                İletişim
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-5 gap-10 md:gap-16 items-start">

            {/* Info */}
            <FadeIn className="md:col-span-2">
              <div className="space-y-8">

                <div className="flex gap-4">
                  <MapPinIcon className="w-5 h-5 text-[#C9908E] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#C9908E] font-sans">Adres</span>
                    <p className="text-[14px] text-[#4A3F38] font-sans leading-relaxed mt-1">{siteConfig.address}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <PhoneIcon className="w-5 h-5 text-[#C9908E] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#C9908E] font-sans">Telefon</span>
                    <a href={siteConfig.phoneHref}
                       className="font-serif text-2xl text-[#2E2520] hover:text-[#C9908E]
                                  transition-colors duration-200 cursor-pointer mt-1 block">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ClockIcon className="w-5 h-5 text-[#C9908E] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#C9908E] font-sans">Çalışma Saatleri</span>
                    <div className="mt-2 space-y-1.5">
                      {siteConfig.hours.map((h, i) => (
                        <div key={i} className="flex justify-between gap-6 text-[13px] font-sans">
                          <span className="text-[#4A3F38]">{h.days}</span>
                          <span className={h.time === "Kapalı" ? "text-[#C9908E] font-medium" : "text-[#2E2520] font-medium"}>
                            {h.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

<div className="flex gap-3 flex-wrap pt-1">
                  <a href={siteConfig.phoneHref}
                     className="inline-flex items-center gap-2 bg-[#2E2520] hover:bg-[#C9908E]
                                text-white font-sans font-semibold text-sm px-6 py-3
                                transition-colors duration-300 cursor-pointer">
                    <PhoneIcon className="w-4 h-4" /> Ara
                  </a>
                  <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d]
                                text-white font-sans font-semibold text-sm px-6 py-3
                                transition-colors duration-300 cursor-pointer">
                    <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Map */}
            <FadeIn delay={150} className="md:col-span-3">
              <div className="overflow-hidden border border-[#E5DDD6] min-h-[380px] h-full">
                <iframe
                  src={siteConfig.mapEmbed}
                  width="100%" height="460"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ART LİFE Kadın Kuaför konumu"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ════════════════════════════════════ */}
      <footer className="bg-[#2E2520]">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
            <div>
              <p className="font-serif text-[22px] font-semibold text-white tracking-[0.12em]">
                ART LİFE
              </p>
              <p className="mt-1 text-[10px] tracking-[0.24em] uppercase text-white/35 font-sans">
                Kadın Kuaför · Konyaaltı, Antalya
              </p>
            </div>
            <div className="flex items-center gap-5 text-[12px] text-white/35 font-sans tracking-wide">
              <a href={siteConfig.phoneHref}
                 className="hover:text-white/75 transition-colors duration-200 cursor-pointer">
                {siteConfig.phone}
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/8 text-center">
            <p className="text-[10px] text-white/20 font-sans tracking-widest">
              &copy; {new Date().getFullYear()} ART LİFE — Kadın Kuaför. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </footer>

      {/* ══════════ FLOATING WHATSAPP ═════════════════════════ */}
      <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer"
         aria-label="WhatsApp ile randevu al"
         className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5
                    bg-[#25D366] hover:bg-[#1ebe5d] text-white
                    shadow-xl shadow-black/20
                    px-4 py-3 transition-all duration-300 cursor-pointer group">
        <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
        <span className="text-[12px] font-sans font-bold tracking-wide
                         max-w-0 overflow-hidden whitespace-nowrap
                         group-hover:max-w-[100px] transition-all duration-400">
          Randevu Al
        </span>
      </a>

    </main>
  );
}
