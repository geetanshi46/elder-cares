import heroImage1 from "@/assets/heroImage1.webp";
import heroImage2 from "@/assets/heroImage2.webp";
import heroImage3 from "@/assets/heroImage3.webp";
import heroImage4 from "@/assets/heroImage4.webp";
import heroImage5 from "@/assets/heroImage5.webp";

import aboutImage from "@/assets/aboutImage.webp";

import {
  ArrowUpRight,
  HeartHandshake,
  FileText,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const heroSlides = [
  {
    src: heroImage5,
    alt: "Nightingales Medical Trust — compassionate elder care",
  },
  {
    src: heroImage1,
    alt: "Nightingales Medical Trust — elder care",
  },
  {
    src: heroImage2,
    alt: "Nightingales Medical Trust — elder care",
  },
  {
    src: heroImage3,
    alt: "Nightingales Medical Trust — elder care",
  },
  {
    src: heroImage4,
    alt: "Nightingales Medical Trust — elder care",
  },
];

/* Styles for the Social Stock Exchange announcement.
   Animations run only once the section has been scrolled into view. */
const sseStyles = `
  .sse-stage {
    background: #FFF8ED;
  }
  .sse-ghost {
    color: transparent;
    -webkit-text-stroke: 2px rgba(237, 100, 57, 0.18);
  }
  .sse-letter {
    transform-origin: top center;
    box-shadow: 9px 9px 0 #ED6439, 0 16px 34px rgba(31, 42, 48, 0.12);
  }
  @media (min-width: 1024px) {
    .sse-letter { transform-origin: left center; }
  }
  .sse-airmail {
    background: repeating-linear-gradient(135deg, #ED6439 0 18px, #FFFDFA 18px 26px, #1F2A30 26px 44px, #FFFDFA 44px 52px);
  }
  .sse-mark {
    background: linear-gradient(transparent 62%, #FBD0B8 62%);
  }
  .sse-dots {
    background: radial-gradient(circle, #ED6439 3.5px, transparent 4px) 0 0 / 12px 12px repeat-x;
  }
  .sse-flap-shut { transform-origin: 170px 100px; transform: scaleY(0); }
  .sse-flap-open { transform-origin: 170px 100px; }
  .sse-orbit { transform-origin: 170px 150px; }

  .sse-ribbon::after,
  .sse-button::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: -180px;
    width: 90px;
    background: rgba(255, 255, 255, 0.4);
    transform: skewX(-20deg);
    pointer-events: none;
  }

  .sse-wait .sse-envelope,
  .sse-play .sse-envelope { animation: sse-float 7s ease-in-out 2.4s infinite; }
  .sse-wait .sse-flap-shut,
  .sse-play .sse-flap-shut { animation: sse-shut 0.4s ease-in 0.3s both; }
  .sse-wait .sse-flap-open,
  .sse-play .sse-flap-open { animation: sse-open 0.4s ease-out 0.7s both; }
  .sse-wait .sse-note,
  .sse-play .sse-note { animation: sse-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 1s both; }
  .sse-wait .sse-letter,
  .sse-play .sse-letter { animation: sse-unfold 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.5s both; }
  .sse-wait .sse-dots,
  .sse-play .sse-dots { animation: sse-count 1.8s steps(36) 1.6s both; }
  .sse-wait .sse-orbit,
  .sse-play .sse-orbit { animation: sse-spin 40s linear infinite; }
  .sse-wait .sse-bit,
  .sse-play .sse-bit { animation: sse-float 4s ease-in-out infinite; }
  .sse-wait .sse-bit-2,
  .sse-play .sse-bit-2 { animation-delay: 1.2s; }
  .sse-wait .sse-bit-3,
  .sse-play .sse-bit-3 { animation-delay: 2.1s; }
  .sse-wait .sse-ribbon::after,
  .sse-play .sse-ribbon::after { animation: sse-sweep 5s ease-in-out 1.8s infinite; }
  .sse-wait .sse-button::after,
  .sse-play .sse-button::after { animation: sse-sweep 6s ease-in-out 2.2s infinite; }

  .sse-wait *,
  .sse-wait *::after { animation-play-state: paused !important; }

  @keyframes sse-shut { from { transform: scaleY(1); } to { transform: scaleY(0); } }
  @keyframes sse-open { from { transform: scaleY(0); } to { transform: scaleY(1); } }
  @keyframes sse-rise { from { transform: translateY(90px); } to { transform: none; } }
  @keyframes sse-unfold {
    from { opacity: 0; transform: perspective(1200px) rotateY(-35deg); }
    to { opacity: 1; transform: none; }
  }
  @keyframes sse-count { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
  @keyframes sse-float { 50% { transform: translateY(-7px); } }
  @keyframes sse-spin { to { transform: rotate(360deg); } }
  @keyframes sse-sweep { 0% { left: -180px; } 30%, 100% { left: 115%; } }

  @media (prefers-reduced-motion: reduce) {
    .sse-stage *,
    .sse-stage *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  // "idle" is what the server renders: everything visible, nothing moving.
  const [ssePhase, setSsePhase] = useState<"idle" | "wait" | "play">("idle");
  const sseRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const node = sseRef.current;
    if (!node || !("IntersectionObserver" in window)) return;

    setSsePhase("wait");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSsePhase("play");
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="top" className="w-full bg-background">

     {/* =========================================================
    HERO BANNER
    ========================================================= */}
<div
  className="
    relative
    w-full
    overflow-hidden
    bg-[#d98b68]

    /* MOBILE */
    min-h-[520px]

    /* TABLET */
    sm:min-h-[500px]

    /* DESKTOP — ORIGINAL HEIGHTS */
    md:h-[510px]
    md:min-h-0
    lg:h-[520px]
    xl:h-[560px]
  "
>

  {/* =========================================================
      BACKGROUND PHOTO SLIDER
      ========================================================= */}
  {heroSlides.map((slide, index) => (
    <div
      key={slide.src}
      className={`
        absolute
        inset-0
        overflow-hidden
        transition-opacity
        duration-700

        ${
          index === activeSlide
            ? "z-[1] opacity-100"
            : "z-0 opacity-0"
        }
      `}
    >
      <img
        src={slide.src}
        alt={slide.alt}
        width={2076}
        height={758}
        className="
          absolute
          left-0
          top-0
          h-full
          w-full

          /* MOBILE — show the complete photo without cropping */
          object-contain
          object-center

          /* TABLET */
          sm:object-contain
          sm:object-center

          /* DESKTOP — keep original behaviour */
          md:object-contain
          md:object-center

          transition-transform
          duration-700
        "
      />
    </div>
  ))}

  {/* =========================================================
      BOTTOM DARK GRADIENT
      ========================================================= */}
  {/* <div
    className="
      pointer-events-none
      absolute
      inset-x-0
      bottom-0
      z-[2]
      h-3/4
      bg-gradient-to-t
      from-black/45
      via-black/10
      to-transparent
    "
  /> */}

  {/* =========================================================
      PREVIOUS ARROW
      ========================================================= */}
  <button
    type="button"
    aria-label="Previous slide"
    onClick={() =>
      setActiveSlide(
        (current) =>
          (current - 1 + heroSlides.length) % heroSlides.length
      )
    }
    className="
      absolute
      left-3
      top-1/2
      z-30
      flex
      h-9
      w-9
      -translate-y-1/2
      items-center
      justify-center
      rounded-full
      border
      border-white/40
      bg-black/25
      text-2xl
      leading-none
      text-white
      backdrop-blur-sm
      transition-all
      duration-300
      hover:bg-black/50

      sm:left-6
      sm:h-10
      sm:w-10
    "
  >
    ‹
  </button>

  {/* =========================================================
      NEXT ARROW
      ========================================================= */}
  <button
    type="button"
    aria-label="Next slide"
    onClick={() =>
      setActiveSlide(
        (current) => (current + 1) % heroSlides.length
      )
    }
    className="
      absolute
      right-3
      top-1/2
      z-30
      flex
      h-9
      w-9
      -translate-y-1/2
      items-center
      justify-center
      rounded-full
      border
      border-white/40
      bg-black/25
      text-2xl
      leading-none
      text-white
      backdrop-blur-sm
      transition-all
      duration-300
      hover:bg-black/50

      sm:right-6
      sm:h-10
      sm:w-10
    "
  >
    ›
  </button>

  {/* =========================================================
      SLIDE DOTS
      ========================================================= */}
  <div
    className="
      absolute
      bottom-4
      left-1/2
      z-30
      flex
      -translate-x-1/2
      items-center
      gap-2

      sm:bottom-5
    "
  >
    {heroSlides.map((_, index) => (
      <button
        key={index}
        type="button"
        aria-label={`Go to slide ${index + 1}`}
        aria-current={index === activeSlide ? "true" : undefined}
        onClick={() => setActiveSlide(index)}
        className={`
          h-2.5
          rounded-full
          transition-all
          duration-300

          ${
            index === activeSlide
              ? "w-7 bg-white"
              : "w-2.5 bg-white/55 hover:bg-white/85"
          }
        `}
      />
    ))}
  </div>

  {/* =========================================================
      HERO HIGHLIGHTS
      ========================================================= */}
  <div
    className="
      absolute
      inset-x-0
      top-4
      z-20
      flex
      flex-col
      gap-3
      px-4

      sm:top-7
      sm:px-8

      md:flex-row
      md:items-start
      md:justify-between
      md:gap-4
      md:px-10

      lg:top-10
      lg:px-16

      xl:top-12
      xl:px-20
    "
  >

    {/* =========================================================
        LEFT — 25+ YEARS OF SERVICE
        ========================================================= */}
    <div
      className="
        flex
        w-fit
        self-end
        items-center
        gap-2.5
        rounded-2xl
        border
        border-white/30
        bg-white/90
        px-3
        py-2.5
        shadow-[0_12px_30px_rgba(0,0,0,0.18)]
        backdrop-blur-md

        sm:gap-3
        sm:px-5
        sm:py-3.5

        md:ml-auto
      "
    >
      <span
        className="
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-[#ED6439]
          text-[11px]
          font-extrabold
          text-white

          sm:h-10
          sm:w-10
          sm:text-sm
        "
      >
        28+
      </span>

      <div>
        <p
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-[#ED6439]

            sm:text-[11px]
            sm:tracking-[0.14em]
          "
        >
          Years of
        </p>

        <p
          className="
            text-[13px]
            font-extrabold
            leading-tight
            text-[#24333B]

            sm:text-[15px]
          "
        >
          Service
        </p>
      </div>
    </div>

    {/* =========================================================
        RIGHT — 24 HOUR HELPLINE
        ========================================================= */}
    {/* <div
      className="
        flex
        w-fit
        items-center
        gap-2.5
        self-end
        rounded-2xl
        border
        border-white/30
        bg-white/90
        px-3
        py-2.5
        text-right
        shadow-[0_12px_30px_rgba(0,0,0,0.18)]
        backdrop-blur-md

        sm:gap-3
        sm:px-5
        sm:py-3.5

        md:self-auto
      "
    >
      <div>
        <p
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-[#ED6439]

            sm:text-[11px]
            sm:tracking-[0.14em]
          "
        >
          24 Hour Helpline
        </p>

        <a
          href="tel:08042426565"
          className="
            block
            text-[13px]
            font-extrabold
            leading-tight
            text-[#24333B]
            underline-offset-2
            transition-colors
            hover:text-[#ED6439]

            sm:text-[15px]
          "
          aria-label="Call 24 Hour Helpline at 080 42426565"
        >
          080 42426565
        </a>
      </div>

      <span
        className="
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-[#ED6439]
          text-[11px]
          font-extrabold
          text-white

          sm:h-10
          sm:w-10
          sm:text-sm
        "
      >
        24
      </span>
    </div> */}
  </div>

  {/* =========================================================
      BANNER TEXT
      ========================================================= */}
  <div
    className="
      absolute
      inset-x-0
      bottom-0
      z-20
      px-4
      pb-9

      sm:px-8
      sm:pb-11

      md:px-10
      md:pb-12

      lg:px-16
      lg:pb-14
    "
  >

    {/* =========================================================
        SUBTLE READABILITY OVERLAY
        ========================================================= */}
    <div
      className="
        pointer-events-none
        absolute
        inset-x-0
        bottom-0
        -z-10
        h-[190px]
        bg-gradient-to-t
        from-[#17232B]/55
        via-[#17232B]/25
        to-transparent

        sm:h-[220px]
        md:h-[250px]
        lg:h-[290px]
      "
    />

    <div
      className="
        flex
        max-w-5xl
        items-start
        gap-3

        sm:gap-5
      "
    >

      <span
        className="
          mt-1
          h-[82px]
          w-[3px]
          shrink-0
          rounded-full
          bg-[#ED6439]

          sm:h-[105px]
          sm:w-1

          lg:h-[118px]
        "
      />

      <p
        className="
          max-w-4xl
          font-display
          text-[1rem]
          font-extrabold
          leading-[1.18]
          tracking-[-0.01em]
          text-white
          drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)]

          sm:text-[1.17rem]

          md:text-[1.65rem]

          lg:text-[2.18rem]
          lg:leading-[1.18]
        "
      >
        A Not-For-Profit Organisation Dedicated To The Well-being Of{" "}
        <span className="text-[#FFFFFF]">
          Older Persons And Those With Dementia.
        </span>
      </p>

    </div>
  </div>

</div>



{/* =========================================================
    SOCIAL STOCK EXCHANGE ANNOUNCEMENT
    ========================================================= */}

<section
  ref={sseRef}
  aria-labelledby="sse-heading"
  className={`sse-stage sse-${ssePhase} relative w-full overflow-hidden px-5 py-7 text-[#1F2A30] lg:py-8`}
>
  <style dangerouslySetInnerHTML={{ __html: sseStyles }} />

  <div
    aria-hidden="true"
    className="sse-ghost pointer-events-none absolute -bottom-16 -right-5 hidden select-none font-display text-[200px] font-extrabold leading-none lg:block"
  >
    SSE
  </div>

  <div className="relative mx-auto grid max-w-4xl grid-cols-1 items-center gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-0">

    {/* ENVELOPE */}
    <svg
      aria-hidden="true"
      viewBox="0 0 340 300"
      className="sse-envelope relative z-10 mx-auto w-[150px] overflow-visible lg:w-[205px]"
    >
      <circle className="sse-orbit" cx="170" cy="150" r="172" fill="none" stroke="#F8C39E" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="2 12" />
      <path className="sse-bit" d="M20 24l34-10 10 34-34 10Z" fill="#F8C39E" />
      <path className="sse-bit sse-bit-2" d="M300 40l30 14-14 30-30-14Z" fill="#F8C39E" />
      <path className="sse-bit sse-bit-3" d="M8 250l24-6 6 24-24 6Z" fill="#ED6439" />
      <path className="sse-flap-open" d="M20 100L170 8L320 100Z" fill="#C94F29" />
      <rect x="20" y="100" width="300" height="180" fill="#A93F1F" />
      <g className="sse-note">
        <g transform="rotate(-4 170 120)">
          <rect x="52" y="40" width="236" height="190" fill="#FFFDFA" />
          <path d="M76 72H196M76 90H262M76 106H240" stroke="#D8C9BC" strokeWidth="5" />
        </g>
      </g>
      <path d="M20 100L170 196L320 100V280H20Z" fill="#ED6439" />
      <path d="M20 280L170 176L320 280Z" fill="#F4774D" />
      <path className="sse-flap-shut" d="M20 100L170 198L320 100Z" fill="#D9552D" />
      <circle cx="170" cy="200" r="29" fill="#1F2A30" />
      <circle cx="170" cy="200" r="23" fill="none" stroke="#F8C39E" strokeDasharray="3 3" />
      <text x="170" y="205" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFF4EB">
        NMT
      </text>
    </svg>

    {/* ANNOUNCEMENT LETTER */}
    <div className="sse-letter relative mx-4 bg-[#FFFDFA]">
      <div aria-hidden="true" className="sse-airmail h-[9px]" />

      <div className="px-5 pb-5 pt-4 sm:px-8">

        {/* HEADING RIBBON */}
        <div className="sse-ribbon relative -mx-9 mb-4 overflow-hidden bg-[#ED6439] px-9 py-3 shadow-[0_12px_22px_rgba(31,42,48,0.25)] sm:-mx-12 sm:px-12">
          <h2
            id="sse-heading"
            className="text-balance font-display text-[1.35rem] font-extrabold leading-[1.15] tracking-tight text-[#1F2A30] sm:text-[1.75rem]"
          >
            Proposed Listing on Social Stock Exchange
          </h2>
        </div>

        {/* CLIENT PROVIDED CONTENT */}
        <p className="max-w-[74ch] text-sm leading-[1.65] text-[#39454C] sm:text-[14.5px]">
          Nightingales Medical Trust intends to issue{" "}
          <strong className="sse-mark text-[#1F2A30]">
            105 lac Zero Coupon Zero Principal (ZCZP) Instruments
          </strong>{" "}
          of face value Re 1 each aggregating an amount of{" "}
          <strong className="text-[#1F2A30]">Rs. 105 lac</strong> on Social
          Stock Exchange (SSE) of Bombay Stock Exchange (BSE). Draft Fund
          Raising Document (DFRD) has been submitted to BSE for their in
          principle approval. Proceeds of the Issue will be Utilized for{" "}
          <strong className="sse-mark text-[#1F2A30]">
            Care of 36 Residents with Dementia at Nightingales Smriti Gram.
          </strong>
        </p>

        {/* 36 dots for the 36 residents */}
        <div aria-hidden="true" className="sse-dots mb-4 mt-3 h-3 w-[432px] max-w-full" />

        {/* VIEW PDF BUTTON */}
        <a
          href="/documents/draft-fund-raising-document-nmt-bse.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="sse-button relative inline-flex min-h-[44px] max-w-full items-center gap-3 overflow-hidden bg-[#ED6439] px-4 py-2.5 text-sm font-extrabold text-[#1F2A30] transition hover:-translate-y-0.5 hover:bg-[#FF7E52] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#1F2A30] sm:px-5"
        >
          <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>View Draft Fund Raising Document (DFRD)</span>
          <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="sr-only">(PDF, opens in a new tab)</span>
        </a>

      </div>
    </div>
  </div>
</section>

      {/* =========================================================
          NIGHTINGALES MEDICAL TRUST SECTION
          ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-dawn py-16 sm:py-20 lg:py-28">

        {/* Decorative warm glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gradient-warm opacity-10 blur-3xl" />

        {/* Decorative violet glow */}
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-gradient-violet opacity-10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8">

          {/* =====================================================
              LEFT — NIGHTINGALES MEDICAL TRUST
              ===================================================== */}
          <div className="animate-fade-up">

            {/* SECTION LABEL */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-12 rounded-full bg-gradient-to-r from-[#E85A3F] to-[#F5A623]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#E85A3F] sm:text-base sm:tracking-[0.2em] lg:text-lg lg:tracking-[0.22em]">
                About Nightingales Medical Trust
              </span>
            </div>

            {/* HEADING */}
            <h2 className="font-display font-extrabold leading-[1.1] text-ink">
              <span className="block text-[2rem] leading-[1.15] sm:whitespace-nowrap sm:text-[2.4rem] lg:text-[2.8rem]">
                Compassionate and Innovative
              </span>

              <span className="mt-1 block text-[1.7rem] leading-[1.15] text-[#ED6439] sm:text-[2rem] lg:text-[2.4rem]">
                Age Care Solutions
              </span>
            </h2>

          {/* =================================================
      INTRO CONTENT
      ================================================= */}
<div className="mt-8 max-w-2xl space-y-6 border-l-2 border-[#E85A3F]/15 pl-6 text-base leading-relaxed text-muted-foreground sm:text-[16px]">

  <p>
    Established in 1998, Nightingales Medical Trust (NMT) is one of
    India's leading not-for-profit organisations committed to
    enhancing the quality of life of older persons and people with
    dementia.
  </p>

  <p>
    For over two decades, NMT has pioneered innovative, holistic,
    and person-centred models of care that promote healthy, active,
    dignified and meaningful ageing. Our comprehensive approach
    addresses not only the physical health needs of older persons
    but also their emotional, psychological, social, and economic
    well-being, serving elders across all socio-economic
    backgrounds.
  </p>

  {/* CLIENT REQUESTED PARAGRAPH */}
  <p>
    Through a wide spectrum of services including dementia care,
    active ageing initiatives, residential care, day care, programmes
    for the marginalized, helplines, livelihood programmes, caregiver
    training, capacity building and advocacy, we strive to empower
    older persons to live with dignity, independence, and purpose.
  </p>

  <p>
    As we look ahead, our commitment is to develop scalable,
    compassionate and affordable models of age care that can serve
    as national benchmarks, influence public policies, strengthen
    communities and help shape a global transformation in how
    ageing is experienced with dignity and compassion.
  </p>

  {/* =================================================
      CLIENT REQUESTED ACTION BUTTONS
      ================================================= */}
  <div className="flex flex-wrap items-center gap-3.5 pt-3">

    {/* EXPLORE SERVICES */}
    <a
      href="/services"
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#ED6439] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(237,100,57,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ED6439] hover:shadow-[0_14px_36px_rgba(237,100,57,0.42)]"
    >
      Explore Services

      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={2.2}
      />
    </a>

    {/* DONATE */}
<a
  href="/get-involved#donate"
  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#ED6439] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(237,100,57,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ED6439] hover:shadow-[0_14px_36px_rgba(237,100,57,0.42)]"
>
  Donate

  <ArrowUpRight
    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    strokeWidth={2.2}
  />
</a>

    {/* GET IN TOUCH */}
    <a
      href="/contact"
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#ED6439] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(237,100,57,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ED6439] hover:shadow-[0_14px_36px_rgba(237,100,57,0.42)]"
    >
      Get in Touch

      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={2.2}
      />
    </a>

  </div>

</div>

          </div>

          {/* =====================================================
              RIGHT — EXISTING IMAGE
              ===================================================== */}
          <div className="relative -translate-y-4 animate-fade-up [animation-delay:150ms]">

            <div className="overflow-hidden shadow-[0_12px_35px_rgba(232,90,63,0.28)]">

              <img
                src={aboutImage}
                alt="Nightingales Medical Trust elder care"
                width={1600}
                height={1000}
                className="
                  h-auto
                  max-h-[560px]
                  w-full
                  object-contain
                  object-center
                "
              />

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          TEXT SHINE ANIMATION
          ========================================================= */}
      <style>{`
        @keyframes shine {
          0% {
            background-position: 0% center;
          }

          100% {
            background-position: 200% center;
          }
        }
      `}</style>

    </section>
  );
}