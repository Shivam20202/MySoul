import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarHeart,
  ShieldCheck,
  Star,
  Award,
  Sparkles,
} from "lucide-react";

/* =========================================================
   BANNER DATA
   ---------------------------------------------------------
   Keep this structure for future API/server data.

   Your backend can still replace:
   - eyebrow
   - title
   - highlightedTitle
   - description
   - image
   - imageAlt
   - CTA labels
   - trust badges
   - stats

   The default background below is an original SVG artwork,
   so the banner has a beautiful fallback even when the
   server doesn't provide an image.
========================================================= */

const DEFAULT_BANNER = {
  eyebrow: "INDIA'S MOST TRUSTED SPIRITUAL PLATFORM",

  title: "Transform Your",

  highlightedTitle: "Spiritual Journey",

  description:
    "Experience authentic Vedic guidance, personalized Kundli reports, expert-led courses, and meaningful consultations designed for greater clarity.",

  /*
   * Keep empty/null if you want the original celestial artwork.
   *
   * If your server later provides an image, simply return:
   *
   * image: "https://your-cloudinary-url/banner.webp"
   *
   * The component will automatically use it.
   */
  image: null,

  imageAlt:
    "Celestial astrology background with zodiac symbols and golden orbital lines",

  primaryCta: {
    label: "Book Consultation",
  },

  secondaryCta: {
    label: "Explore Services",
  },

  trustBadges: [
    {
      type: "rating",
      label: "4.9 Star Rating",
      sub: "Verified Reviews",
    },
    {
      type: "shield",
      label: "100% Authentic",
      sub: "Trusted Platform",
    },
    {
      type: "award",
      label: "India's Trusted",
      sub: "10+ Years Experience",
    },
  ],

  stat: {
    value: "35,000+",
    label: "Satisfied Souls",
    rating: "4.9 / 5",
  },
};

/* =========================================================
   ORIGINAL CELESTIAL BACKGROUND
   ---------------------------------------------------------
   This is intentionally created as SVG rather than using
   another stock photograph.

   Advantages:
   - No people
   - No stock-photo appearance
   - No external image dependency
   - Extremely lightweight
   - Scales perfectly on all screens
   - Brand-specific
   - Can be replaced later by server image
========================================================= */

const CELESTIAL_BACKGROUND = `
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 1800 560"
  preserveAspectRatio="xMidYMid slice"
>
  <defs>

    <!-- Main atmospheric background -->
    <radialGradient
      id="bg"
      cx="76%"
      cy="48%"
      r="82%"
    >
      <stop
        offset="0%"
        stop-color="#8A470B"
      />

      <stop
        offset="38%"
        stop-color="#5A2D15"
      />

      <stop
        offset="72%"
        stop-color="#351B10"
      />

      <stop
        offset="100%"
        stop-color="#21100B"
      />
    </radialGradient>

    <!-- Golden celestial glow -->
    <radialGradient
      id="goldGlow"
      cx="50%"
      cy="50%"
      r="50%"
    >
      <stop
        offset="0%"
        stop-color="#E2B66A"
        stop-opacity=".18"
      />

      <stop
        offset="100%"
        stop-color="#E2B66A"
        stop-opacity="0"
      />
    </radialGradient>

    <!-- Subtle stars -->
    <pattern
      id="stars"
      width="150"
      height="100"
      patternUnits="userSpaceOnUse"
    >
      <circle
        cx="18"
        cy="21"
        r="1"
        fill="#F4D99D"
        opacity=".34"
      />

      <circle
        cx="78"
        cy="62"
        r=".8"
        fill="#F4D99D"
        opacity=".25"
      />

      <circle
        cx="124"
        cy="28"
        r="1.1"
        fill="#F4D99D"
        opacity=".22"
      />

      <circle
        cx="47"
        cy="84"
        r=".7"
        fill="#F4D99D"
        opacity=".28"
      />

      <circle
        cx="139"
        cy="91"
        r=".6"
        fill="#F4D99D"
        opacity=".22"
      />
    </pattern>

  </defs>

  <!-- =====================================================
       BASE
  ====================================================== -->

  <rect
    width="1800"
    height="560"
    fill="url(#bg)"
  />

  <!-- Stars -->
  <rect
    width="1800"
    height="560"
    fill="url(#stars)"
    opacity=".75"
  />

  <!-- =====================================================
       CELESTIAL GLOW
  ====================================================== -->

  <ellipse
    cx="1450"
    cy="280"
    rx="470"
    ry="320"
    fill="url(#goldGlow)"
  />

  <!-- =====================================================
       MAIN ZODIAC ORBITS
  ====================================================== -->

  <g
    fill="none"
    stroke="#E2B66A"
    stroke-opacity=".18"
  >

    <circle
      cx="1470"
      cy="280"
      r="285"
      stroke-width="1"
    />

    <circle
      cx="1470"
      cy="280"
      r="238"
      stroke-width="1"
    />

    <circle
      cx="1470"
      cy="280"
      r="184"
      stroke-width="1"
    />

    <circle
      cx="1470"
      cy="280"
      r="124"
      stroke-width="1"
    />

    <!-- tilted celestial orbit -->
    <ellipse
      cx="1470"
      cy="280"
      rx="350"
      ry="150"
      transform="rotate(-24 1470 280)"
      stroke-width="1"
    />

    <ellipse
      cx="1470"
      cy="280"
      rx="350"
      ry="150"
      transform="rotate(24 1470 280)"
      stroke-width="1"
    />

  </g>

  <!-- =====================================================
       CELESTIAL CROSS AXIS
  ====================================================== -->

  <g
    stroke="#E2B66A"
    stroke-opacity=".12"
    stroke-width="1"
  >

    <path
      d="M1470 0V560"
    />

    <path
      d="M1190 280H1750"
    />

    <path
      d="M1270 80L1670 480"
    />

    <path
      d="M1670 80L1270 480"
    />

  </g>

  <!-- =====================================================
       ZODIAC LABELS
  ====================================================== -->

  <g
    fill="#E8C783"
    fill-opacity=".30"
    font-family="Georgia, serif"
    font-size="27"
    text-anchor="middle"
    letter-spacing="2"
  >

    <text x="1470" y="23">
      ARIES
    </text>

    <text x="1600" y="68">
      TAURUS
    </text>

    <text x="1698" y="158">
      GEMINI
    </text>

    <text x="1724" y="285">
      CANCER
    </text>

    <text x="1680" y="420">
      LEO
    </text>

    <text x="1575" y="510">
      VIRGO
    </text>

    <text x="1450" y="545">
      LIBRA
    </text>

    <text x="1320" y="510">
      SCORPIO
    </text>

    <text x="1215" y="420">
      SAGITTARIUS
    </text>

    <text x="1188" y="285">
      CAPRICORN
    </text>

    <text x="1210" y="158">
      AQUARIUS
    </text>

    <text x="1325" y="68">
      PISCES
    </text>

  </g>

  <!-- =====================================================
       CENTRAL CELESTIAL POINTS
  ====================================================== -->

  <g
    fill="#E9C77E"
    opacity=".45"
  >

    <circle
      cx="1470"
      cy="280"
      r="4"
    />

    <circle
      cx="1470"
      cy="12"
      r="3"
    />

    <circle
      cx="1725"
      cy="280"
      r="3"
    />

    <circle
      cx="1470"
      cy="548"
      r="3"
    />

  </g>

  <!-- =====================================================
       SMALL CONSTELLATION DOTS
  ====================================================== -->

  <g
    fill="#F3D79B"
    opacity=".42"
  >

    <circle cx="1330" cy="170" r="2" />
    <circle cx="1360" cy="150" r="1.5" />
    <circle cx="1392" cy="168" r="1.8" />

    <circle cx="1575" cy="180" r="1.6" />
    <circle cx="1605" cy="200" r="2" />
    <circle cx="1630" cy="174" r="1.3" />

    <circle cx="1570" cy="380" r="1.5" />
    <circle cx="1600" cy="400" r="2" />
    <circle cx="1632" cy="378" r="1.4" />

  </g>

</svg>
`;

/* =========================================================
   SVG DATA URL
========================================================= */

const CELESTIAL_BACKGROUND_URL = `url("data:image/svg+xml,${encodeURIComponent(
  CELESTIAL_BACKGROUND
)}")`;

/* =========================================================
   ICON HELPER
========================================================= */

function TrustIcon({ type }) {
  if (type === "rating") {
    return (
      <Star
        className="h-3.5 w-3.5"
        strokeWidth={1.6}
      />
    );
  }

  if (type === "shield") {
    return (
      <ShieldCheck
        className="h-3.5 w-3.5"
        strokeWidth={1.6}
      />
    );
  }

  return (
    <Award
      className="h-3.5 w-3.5"
      strokeWidth={1.6}
    />
  );
}

/* =========================================================
   ORNAMENT
========================================================= */

function OrnamentDivider() {
  return (
    <div
      aria-hidden="true"
      className="
        my-3
        flex
        max-w-[360px]
        items-center
        gap-2
      "
    >
      <span
        className="
          h-px
          flex-1
          bg-gradient-to-r
          from-transparent
          to-[#D8A45D]/45
        "
      />

      <Sparkles
        className="
          h-3
          w-3
          shrink-0
          text-[#D8A45D]/80
        "
        strokeWidth={1.3}
      />

      <span
        className="
          h-px
          flex-1
          bg-gradient-to-l
          from-transparent
          to-[#D8A45D]/45
        "
      />
    </div>
  );
}

/* =========================================================
   ANIMATION
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 14,
  },

  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.07,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

/* =========================================================
   MAIN BANNER
========================================================= */

export default function Banner({
  banner = DEFAULT_BANNER,
}) {
  /*
   * If API/server sends an image, use it.
   *
   * Otherwise use our original celestial artwork.
   */
  const hasServerImage = Boolean(banner?.image);

  return (
    <section
      id="banner"
      aria-labelledby="banner-heading"
      className="
        px-3
        py-5
        sm:px-5
        sm:py-7
        lg:px-8
        lg:py-9
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1380px]
        "
      >

        {/* =================================================
            BANNER FRAME
        ================================================= */}

        <div
          className="
            relative
            isolate
            overflow-hidden
            rounded-[3px]
            border
            border-[#C98A3D]/25
            bg-[#351B10]
            shadow-[0_14px_38px_rgba(59,30,14,0.14)]
          "
        >

          {/* =================================================
              BACKGROUND IMAGE / ARTWORK
          ================================================= */}

          <div
            aria-hidden="true"
            className="
              absolute
              inset-0
              z-0
              bg-cover
              bg-center
              bg-no-repeat
            "
            style={{
              backgroundImage: hasServerImage
                ? `url("${banner.image}")`
                : CELESTIAL_BACKGROUND_URL,
            }}
          />

          {/* =================================================
              CONTENT READABILITY OVERLAY

              Important:
              We do NOT use the previous big gradient as the
              visual background.

              This is only a subtle readability layer.
          ================================================= */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              z-[1]
              bg-gradient-to-r
              from-[#241008]/95
              via-[#351B10]/72
              to-[#351B10]/35
            "
          />

          {/* Slight bottom depth */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              z-[1]
              bg-gradient-to-t
              from-[#1E0D07]/45
              via-transparent
              to-transparent
            "
          />

          {/* =================================================
              SUBTLE GOLD ATMOSPHERE
          ================================================= */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -right-32
              -top-32
              z-[2]
              h-[430px]
              w-[430px]
              rounded-full
              bg-[#D99A45]/8
              blur-3xl
            "
          />

          {/* =================================================
              CONTENT
          ================================================= */}

          <div
            className="
              relative
              z-10
              grid
              min-h-[350px]
              lg:min-h-[380px]
            "
          >

            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div
              className="
                flex
                max-w-[760px]
                flex-col
                justify-center
                px-5
                py-7
                sm:px-8
                sm:py-8
                md:px-10
                lg:px-12
                lg:py-9
                xl:px-14
              "
            >

              {/* =================================================
                  EYEBROW
              ================================================= */}

              <motion.div
                variants={fadeUp}
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    border
                    border-[#D39A50]/35
                    bg-[#D39A50]/10
                    px-2.5
                    py-1
                    font-poppins
                    text-[7px]
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-[#E0B46D]
                    sm:px-3
                    sm:text-[8px]
                  "
                >
                  <Award
                    className="h-2.5 w-2.5"
                    strokeWidth={1.5}
                  />

                  {banner.eyebrow}
                </span>
              </motion.div>

              {/* =================================================
                  HEADING
              ================================================= */}

              <motion.h2
                id="banner-heading"
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="
                  mt-3
                  max-w-[680px]
                  font-playfair
                  text-[29px]
                  font-semibold
                  leading-[0.98]
                  tracking-[-0.035em]
                  text-[#FFF9EF]
                  sm:text-[36px]
                  md:text-[42px]
                  lg:text-[45px]
                  xl:text-[49px]
                "
              >
                {banner.title}

                <br />

                <span
                  className="
                    bg-gradient-to-r
                    from-[#F6D98F]
                    via-[#E3AF5C]
                    to-[#C98A3D]
                    bg-clip-text
                    text-transparent
                  "
                >
                  {banner.highlightedTitle}
                </span>
              </motion.h2>

              {/* =================================================
                  ORNAMENT
              ================================================= */}

              <motion.div
                variants={fadeUp}
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <OrnamentDivider />
              </motion.div>

              {/* =================================================
                  DESCRIPTION
                  ------------------------------------------------
                  Maximum 2 lines.
              ================================================= */}

              <motion.p
                variants={fadeUp}
                custom={3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="
                  line-clamp-2
                  max-w-[590px]
                  font-poppins
                  text-[10px]
                  leading-[1.5]
                  text-white/72
                  sm:text-[11px]
                  md:text-[12px]
                "
              >
                {banner.description}
              </motion.p>

              {/* =================================================
                  CTA BUTTONS
              ================================================= */}

              <motion.div
                variants={fadeUp}
                custom={4}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="
                  mt-4
                  flex
                  flex-wrap
                  gap-2
                  sm:mt-5
                  sm:gap-2.5
                "
              >

                {/* PRIMARY CTA */}

                <button
                  type="button"
                  className="
                    group/primary
                    inline-flex
                    h-9
                    cursor-pointer
                    items-center
                    justify-center
                    gap-1.5
                    rounded-none
                    bg-gradient-to-r
                    from-[#C46A14]
                    to-[#D9791C]
                    px-3.5
                    font-poppins
                    text-[8px]
                    font-semibold
                    text-white
                    shadow-[0_6px_18px_rgba(190,94,12,0.18)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:shadow-[0_9px_24px_rgba(190,94,12,0.28)]
                    active:translate-y-0
                    sm:h-9.5
                    sm:px-4.5
                    sm:text-[9px]
                  "
                >
                  <CalendarHeart
                    className="h-3 w-3"
                    strokeWidth={1.7}
                  />

                  {banner.primaryCta?.label ||
                    "Book Consultation"}

                  <ArrowRight
                    className="
                      h-3 w-3
                      transition-transform
                      duration-300
                      group-hover/primary:translate-x-0.5
                    "
                    strokeWidth={1.7}
                  />
                </button>

                {/* SECONDARY CTA */}

                <button
                  type="button"
                  className="
                    group/secondary
                    inline-flex
                    h-9
                    cursor-pointer
                    items-center
                    justify-center
                    gap-1.5
                    rounded-none
                    border
                    border-white/40
                    bg-white/[0.03]
                    px-3.5
                    font-poppins
                    text-[8px]
                    font-semibold
                    text-white
                    backdrop-blur-sm
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:border-[#D5A25D]
                    hover:bg-white/[0.08]
                    sm:h-9.5
                    sm:px-4.5
                    sm:text-[9px]
                  "
                >
                  {banner.secondaryCta?.label ||
                    "Explore Services"}

                  <ArrowRight
                    className="
                      h-3 w-3
                      transition-transform
                      duration-300
                      group-hover/secondary:translate-x-0.5
                    "
                    strokeWidth={1.7}
                  />
                </button>
              </motion.div>

              {/* =================================================
                  TRUST INDICATORS
              ================================================= */}

              <motion.div
                variants={fadeUp}
                custom={5}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="
                  mt-4
                  flex
                  flex-wrap
                  gap-x-4
                  gap-y-2
                  sm:mt-5
                  sm:gap-x-5
                "
              >
                {banner.trustBadges?.map(
                  (item, index) => (
                    <div
                      key={item.label}
                      className={`
                        flex
                        items-center
                        gap-1.5
                        ${
                          index === 2
                            ? "hidden sm:flex"
                            : "flex"
                        }
                      `}
                    >
                      <span
                        className="
                          flex
                          h-6
                          w-6
                          shrink-0
                          items-center
                          justify-center
                          rounded-none
                          border
                          border-[#C98A3D]/30
                          bg-[#C98A3D]/10
                          text-[#D49A50]
                          sm:h-7
                          sm:w-7
                        "
                      >
                        <TrustIcon type={item.type} />
                      </span>

                      <div className="leading-none">
                        <p
                          className="
                            font-poppins
                            text-[7px]
                            font-semibold
                            text-white/90
                            sm:text-[8px]
                          "
                        >
                          {item.label}
                        </p>

                        <p
                          className="
                            mt-0.5
                            font-poppins
                            text-[6px]
                            text-white/45
                            sm:text-[7px]
                          "
                        >
                          {item.sub}
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </motion.div>
            </div>
          </div>

          {/* =================================================
              DESKTOP STAT CARD

              Kept only on desktop.
          ================================================= */}

          {banner.stat && (
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.35,
                duration: 0.45,
              }}
              className="
                absolute
                bottom-5
                right-5
                z-20
                hidden
                lg:block
                xl:bottom-6
                xl:right-6
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-2.5
                  border
                  border-[#C98A3D]/25
                  bg-[#FFF9EF]/90
                  px-3
                  py-2
                  shadow-[0_8px_25px_rgba(0,0,0,0.16)]
                  backdrop-blur-md
                "
              >
                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-none
                    bg-gradient-to-br
                    from-[#A95408]
                    to-[#D4771A]
                  "
                >
                  <Star
                    className="
                      h-3.5
                      w-3.5
                      fill-white
                      text-white
                    "
                  />
                </div>

                <div>
                  <p
                    className="
                      font-playfair
                      text-[12px]
                      font-semibold
                      leading-none
                      text-[#41291D]
                    "
                  >
                    {banner.stat.value}{" "}
                    {banner.stat.label}
                  </p>

                  <div
                    className="
                      mt-1
                      flex
                      items-center
                      gap-1
                    "
                  >
                    <div className="flex">
                      {Array.from({
                        length: 5,
                      }).map((_, index) => (
                        <Star
                          key={index}
                          className="
                            h-2.5
                            w-2.5
                            fill-[#D99005]
                            text-[#D99005]
                          "
                        />
                      ))}
                    </div>

                    <span
                      className="
                        font-poppins
                        text-[7px]
                        text-[#705C4C]
                      "
                    >
                      {banner.stat.rating}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* =================================================
              EDITORIAL CORNERS
          ================================================= */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              bottom-3
              left-3
              z-20
              hidden
              h-5
              w-5
              border-b
              border-l
              border-[#C98A3D]/30
              lg:block
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              right-3
              top-3
              z-20
              hidden
              h-5
              w-5
              border-r
              border-t
              border-[#C98A3D]/30
              lg:block
            "
          />

        </div>
      </div>
    </section>
  );
}