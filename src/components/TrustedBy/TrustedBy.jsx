import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import bg1 from "../../assets/images/bg1.png";
import bg2 from "../../assets/images/bg2.png";
import bg3 from "../../assets/images/bg3.png";
import bg4 from "../../assets/images/bg4.png";
import bg5 from "../../assets/images/bg5.jpg";
import bg6 from "../../assets/images/bg6.jpg";

import business from "../../assets/images/business.png";
import google from "../../assets/images/google.png";
import print from "../../assets/images/print.png";
import ani from "../../assets/images/ani.png";
import daily from "../../assets/images/daily.png";


/* =========================================================
   MY SOUL COLOR SYSTEM
========================================================= */

const COLORS = {
  primary: "#AA5605",
  primaryDark: "#8D4503",
  orange: "#D7691B",
  gold: "#C98A3D",

  cream: "#F9F3E9",
  beige: "#EDE0CE",

  dark: "#3F2318",
  body: "#654D3D",
  muted: "#806A58",

  border: "#E5CBAA",
  divider: "#E6D1B7",

  section: "#EBD9C3",
};


/* =========================================================
   TRUST / COMMUNITY IMAGES
========================================================= */

const TRUST_IMAGES = [
  {
    src: bg1,
    alt: "MySoul community event",
    shape: "editorial-one",
  },
  {
    src: bg2,
    alt: "MySoul recognition event",
    shape: "editorial-two",
  },
  {
    src: bg3,
    alt: "MySoul event",
    shape: "editorial-three",
  },
  {
    src: bg4,
    alt: "MySoul community gathering",
    shape: "editorial-four",
  },
  {
    src: bg5,
    alt: "MySoul event",
    shape: "editorial-five",
  },
  {
    src: bg6,
    alt: "MySoul community",
    shape: "editorial-six",
  },
];


/* =========================================================
   MEDIA LOGOS
========================================================= */

const MEDIA_LOGOS = [
  {
    name: "Dailyhunt",
    src: daily,
    className: "logo-daily",
  },
  {
    name: "ANI",
    src: ani,
    className: "logo-ani",
  },
  {
    name: "Google News",
    src: google,
    className: "logo-google",
  },
  {
    name: "Business Standard",
    src: business,
    className: "logo-business",
  },
  {
    name: "ThePrint",
    src: print,
    className: "logo-print",
  },
];


/* =========================================================
   SECTION ENTRANCE ANIMATION
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 14,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


/* =========================================================
   RATING ICON
========================================================= */

function RatingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[17px] w-[17px] shrink-0 sm:h-[18px] sm:w-[18px]"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        fill={COLORS.gold}
      />

      <path
        d="
          M12 6.7
          l1.55 3.15
          3.48.51
          -2.52 2.45
          .6 3.46
          L12 14.63
          8.89 16.27
          9.49 12.81
          6.97 10.36
          10.45 9.85
          Z
        "
        fill="#FFFDF8"
      />
    </svg>
  );
}


/* =========================================================
   SECURE PAYMENT ICON
========================================================= */

function SecureIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[17px] w-[17px] shrink-0 sm:h-[18px] sm:w-[18px]"
    >
      <rect
        x="5"
        y="10"
        width="14"
        height="10"
        rx="2"
        fill="none"
        stroke={COLORS.primary}
        strokeWidth="1.8"
      />

      <path
        d="M8 10V7.7a4 4 0 018 0V10"
        fill="none"
        stroke={COLORS.primary}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      <circle
        cx="12"
        cy="15"
        r="1.15"
        fill={COLORS.primary}
      />
    </svg>
  );
}


/* =========================================================
   GUARANTEE ICON
========================================================= */

function GuaranteeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[17px] w-[17px] shrink-0 sm:h-[18px] sm:w-[18px]"
    >
      <path
        d="
          M12 3.5
          l7 3
          v5.2
          c0 4.25-2.65 7.4-7 8.8
          -4.35-1.4-7-4.55-7-8.8V6.5z
        "
        fill="none"
        stroke={COLORS.primary}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <path
        d="
          M8.8 12
          l2.05 2.05
          4.35-4.35
        "
        fill="none"
        stroke={COLORS.primary}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


/* =========================================================
   TRUST ITEM
========================================================= */

function TrustItem({ icon, children }) {
  return (
    <div
      className="
        inline-flex
        items-center
        justify-center
        gap-2
        whitespace-nowrap
        font-poppins
        text-[10px]
        leading-none
        text-[#4E392A]
        sm:text-[11px]
        lg:text-[12px]
      "
    >
      {icon}

      <span>
        {children}
      </span>
    </div>
  );
}


/* =========================================================
   MEDIA LOGO
========================================================= */

function MediaLogo({ brand }) {
  return (
    <div className="media-logo-wrapper">
      <img
        src={brand.src}
        alt={`${brand.name} logo`}
        className={`media-logo-image ${brand.className}`}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}


/* =========================================================
   MARQUEE IMAGE GROUP
========================================================= */

function MarqueeGroup({ groupIndex }) {
  return (
    <div
      className="marquee-group"
      aria-hidden={groupIndex !== 0}
    >
      {TRUST_IMAGES.map((image, index) => (
        <div
          key={`${groupIndex}-${image.src}-${index}`}
          className={`
            trust-photo
            ${image.shape}
            relative
            h-[155px]
            w-[220px]
            shrink-0
            overflow-hidden
            border
            border-[#D9B98F]
            bg-[#EDE0CE]

            sm:h-[180px]
            sm:w-[265px]

            lg:h-[225px]
            lg:w-[335px]
          `}
        >
          {/* =================================================
              IMAGE
          ================================================== */}

          <img
            src={image.src}
            alt={groupIndex === 0 ? image.alt : ""}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              hover:scale-[1.035]
            "
            loading={
              groupIndex === 0 && index < 4
                ? "eager"
                : "lazy"
            }
            decoding="async"
          />


          {/* =================================================
              WARM EDITORIAL OVERLAY
          ================================================== */}

          <span
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-[#3F2318]/[0.16]
              via-transparent
              to-[#FFF8EA]/[0.04]
            "
          />


          {/* =================================================
              INNER FRAME
          ================================================== */}

          <span
            className="
              pointer-events-none
              absolute
              inset-[5px]
              border
              border-white/20
            "
          />


          {/* =================================================
              TOP ACCENT
          ================================================== */}

          <span
            className="
              pointer-events-none
              absolute
              left-4
              top-3
              h-px
              w-8
              bg-[#F0C77D]/70
            "
          />

        </div>
      ))}
    </div>
  );
}


/* =========================================================
   MAIN SECTION
========================================================= */

export default function TrustedBy() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#EBD9C3]
        py-7
        sm:py-8
        lg:py-9
      "
    >

      {/* ===================================================
          HEADING AREA
      ==================================================== */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        variants={fadeUp}
        className="
          mx-auto
          w-full
          max-w-[1120px]
          px-5
          text-center
          sm:px-8
        "
      >

        {/* =================================================
            EYEBROW
        ================================================== */}

        <div
          className="
            mb-2
            inline-flex
            items-center
            gap-3
            font-poppins
            text-[8px]
            font-semibold
            uppercase
            tracking-[0.28em]
            text-[#AA5605]

            sm:mb-2.5
            sm:text-[9px]
          "
        >

          <span
            className="
              h-px
              w-7
              bg-[#C98A3D]
            "
          />

          <span>
            Why people trust MySoul
          </span>

          <span
            className="
              h-px
              w-7
              bg-[#C98A3D]
            "
          />

        </div>


        {/* =================================================
            MAIN HEADING

            ONLY & SYMBOL — NOT "AND"
        ================================================== */}
<h2
  className="
    mx-auto
    max-w-[1050px]
    font-playfair
    text-[clamp(1.75rem,3vw,2.85rem)]
    font-medium
    leading-[1.08]
    tracking-[-0.025em]
    text-[#3F2318]
  "
>
  One of India&apos;s Most Trusted Names in{" "}

  <span className="text-[#AA5605]">
    spiritual guidance
  </span>

 <span
  className="
    mx-[0.16em]
    inline-block
    font-serif
    text-[0.76em]
    font-normal
    italic
    text-[#AA5605]
    align-[0.04em]
  "
  aria-hidden="true"
>
  &
</span>

  <span>
    personal clarity.
  </span>
</h2>

        {/* =================================================
            DESCRIPTION
        ================================================== */}

        <p
          className="
            mx-auto
            mt-2.5
            max-w-[720px]
            font-poppins
            text-[11px]
            leading-[1.55]
            text-[#654D3D]

            sm:text-[12px]
            lg:text-[12px]
          "
        >
          Trusted by thousands of people across India for thoughtful
          guidance, personalized reports, and meaningful clarity.
        </p>

      </motion.div>


      {/* ===================================================
          CONTINUOUS IMAGE MARQUEE
      ==================================================== */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.1,
        }}
        variants={fadeUp}
        className="
          relative
          mt-6

          sm:mt-7
          lg:mt-8
        "
      >

        {/* =================================================
            LEFT EDGE FADE
        ================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-y-0
            left-0
            z-20
            w-8
            bg-gradient-to-r
            from-[#EBD9C3]
            to-transparent

            sm:w-12
            lg:w-20
          "
        />


        {/* =================================================
            RIGHT EDGE FADE
        ================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-y-0
            right-0
            z-20
            w-8
            bg-gradient-to-l
            from-[#EBD9C3]
            to-transparent

            sm:w-12
            lg:w-20
          "
        />


        {/* =================================================
            MARQUEE VIEWPORT
        ================================================== */}

        <div className="marquee-viewport">

          <div className="marquee-track">

            <MarqueeGroup groupIndex={0} />
            <MarqueeGroup groupIndex={1} />
            <MarqueeGroup groupIndex={2} />
            <MarqueeGroup groupIndex={3} />
            <MarqueeGroup groupIndex={4} />
            <MarqueeGroup groupIndex={5} />

          </div>

        </div>

      </motion.div>


      {/* ===================================================
          MEDIA + CTA
      ==================================================== */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        variants={fadeUp}
        className="
          mx-auto
          mt-6
          w-full
          max-w-[1040px]
          px-4

          sm:mt-7
          sm:px-5

          lg:mt-8
          lg:px-0
        "
      >

        {/* =================================================
            FEATURED MEDIA PANEL
        ================================================== */}

        <div
          className="
            media-panel
            overflow-hidden
            border
            border-[#DDBF99]
            bg-[#FFFDF8]
            shadow-[0_5px_16px_rgba(95,53,20,0.035)]
          "
        >

          {/* =================================================
              MEDIA HEADER
          ================================================== */}

          <div
            className="
              media-panel-header
              flex
              h-[36px]
              items-center
              justify-center
              border-b
              border-[#E6D1B7]
              bg-[#EDE0CE]

              sm:h-[39px]
            "
          >

            <div
              className="
                flex
                items-center
                gap-2.5
                font-poppins
                text-[7.5px]
                font-semibold
                uppercase
                tracking-[0.27em]
                text-[#AA5605]

                sm:text-[8px]
              "
            >

              <span
                className="
                  h-px
                  w-6
                  bg-[#C98A3D]

                  sm:w-8
                "
              />

              <span>
                Featured in leading media
              </span>

              <span
                className="
                  h-px
                  w-6
                  bg-[#C98A3D]

                  sm:w-8
                "
              />

            </div>

          </div>


          {/* =================================================
              LOGO GRID
          ================================================== */}

          <div
            className="
              media-logo-grid
              grid
              grid-cols-5
              items-center
              px-4
              py-3

              sm:px-5
              sm:py-3.5
            "
          >

            {MEDIA_LOGOS.map((brand) => (

              <div
                key={brand.name}
                className="
                  media-logo-cell
                  flex
                  min-w-0
                  items-center
                  justify-center
                  border-r
                  border-[#E6D1B7]
                  px-2
                  last:border-r-0

                  sm:px-3
                "
              >

                <MediaLogo brand={brand} />

              </div>

            ))}

          </div>

        </div>


        {/* =================================================
            CTA
        ================================================== */}

        <div
          className="
            mx-auto
            mt-5
            w-full
            max-w-[545px]
            text-center

            sm:mt-6
          "
        >

          <motion.button
            type="button"
            whileHover={{
              y: -2,
            }}
            whileTap={{
              scale: 0.985,
            }}
            className="
              cta-button
              group
              relative
              inline-flex
              min-h-[50px]
              w-full
              cursor-pointer
              items-center
              justify-center
              overflow-hidden
              rounded-none
              border
              border-[#D99A4B]
              bg-gradient-to-r
              from-[#8D4503]
              via-[#B85B08]
              to-[#D7691B]
              px-6
              font-poppins
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.045em]
              text-white
              shadow-[0_8px_20px_rgba(170,86,5,0.18)]
              transition-all
              duration-300

              hover:from-[#AA5605]
              hover:via-[#D7691B]
              hover:to-[#C98A3D]

              hover:shadow-[0_11px_25px_rgba(170,86,5,0.24)]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#C98A3D]
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#F9F3E9]

              sm:min-h-[52px]
              sm:text-[12px]
            "
          >

            {/* =================================================
                INNER HAIRLINE
            ================================================== */}

            <span
              className="
                pointer-events-none
                absolute
                inset-[3px]
                border
                border-white/15
              "
            />


            {/* =================================================
                BUTTON SHINE
            ================================================== */}

            <span
              className="
                pointer-events-none
                absolute
                inset-y-0
                -left-[30%]
                w-[22%]
                skew-x-[-18deg]
                bg-white/15
                blur-[2px]
                transition-all
                duration-700
                group-hover:left-[115%]
              "
            />


            {/* =================================================
                BUTTON CONTENT
            ================================================== */}

            <span
              className="
                relative
                z-10
                whitespace-nowrap
              "
            >
              Get My Career Success Kundli
            </span>

            <ArrowRight
              className="
                relative
                z-10
                ml-2.5
                h-[16px]
                w-[16px]
                shrink-0
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />

          </motion.button>


          {/* =================================================
              MICRO COPY
          ================================================== */}

          <p
            className="
              mt-2
              font-poppins
              text-[9.5px]
              leading-4
              text-[#806A58]

              sm:text-[10.5px]
            "
          >
            Personalized insights. Powerful clarity. Purposeful life.
          </p>


          {/* =================================================
              TRUST ROW
          ================================================== */}

          <div
            className="
              mt-3
              flex
              flex-wrap
              items-center
              justify-center
              gap-x-4
              gap-y-2

              sm:mt-3.5
              sm:gap-x-6

              lg:flex-nowrap
            "
          >

            {/* RATING */}

            <TrustItem icon={<RatingIcon />}>
              <strong className="font-semibold">
                4.9/5
              </strong>{" "}

              <span className="text-[#806A58]">
                (35,000+ people)
              </span>
            </TrustItem>


            {/* DIVIDER */}

            <span
              className="
                hidden
                h-4
                w-px
                bg-[#D8C1A5]

                lg:block
              "
            />


            {/* SECURE PAYMENT */}

            <TrustItem icon={<SecureIcon />}>
              <strong className="font-semibold">
                100% Secure Payment
              </strong>
            </TrustItem>


            {/* DIVIDER */}

            <span
              className="
                hidden
                h-4
                w-px
                bg-[#D8C1A5]

                lg:block
              "
            />


            {/* MONEY BACK */}

            <TrustItem icon={<GuaranteeIcon />}>
              <strong className="font-semibold">
                Money-Back Guarantee
              </strong>
            </TrustItem>

          </div>

        </div>

      </motion.div>


      {/* ===================================================
          COMPONENT CSS
      ==================================================== */}

      <style>{`

        /* =================================================
           IMAGE CARDS
           
           New direction:
           sharp / editorial / architectural
           instead of soft rounded cards.
        ================================================= */

        .trust-photo {
          position: relative;

          transition:
            transform 0.5s ease,
            filter 0.5s ease,
            box-shadow 0.5s ease;

          isolation: isolate;
        }


        /* =================================================
           CARD 01
           
           Cut upper-left + lower-right
        ================================================= */

        .editorial-one {
          border-radius: 0;

          clip-path: polygon(
            0 16px,
            16px 0,
            calc(100% - 18px) 0,
            100% 18px,
            100% calc(100% - 16px),
            calc(100% - 16px) 100%,
            18px 100%,
            0 calc(100% - 18px)
          );
        }


        /* =================================================
           CARD 02
           
           Opposite cuts
        ================================================= */

        .editorial-two {
          border-radius: 0;

          clip-path: polygon(
            18px 0,
            calc(100% - 16px) 0,
            100% 16px,
            100% calc(100% - 18px),
            calc(100% - 18px) 100%,
            16px 100%,
            0 calc(100% - 16px),
            0 18px
          );
        }


        /* =================================================
           CARD 03
           
           Strong diagonal corners
        ================================================= */

        .editorial-three {
          border-radius: 0;

          clip-path: polygon(
            0 0,
            calc(100% - 24px) 0,
            100% 24px,
            100% 100%,
            24px 100%,
            0 calc(100% - 24px)
          );
        }


        /* =================================================
           CARD 04
           
           Reverse diagonal corners
        ================================================= */

        .editorial-four {
          border-radius: 0;

          clip-path: polygon(
            24px 0,
            100% 0,
            100% calc(100% - 24px),
            calc(100% - 24px) 100%,
            0 100%,
            0 24px
          );
        }


        /* =================================================
           CARD 05
           
           Subtle stepped corners
        ================================================= */

        .editorial-five {
          border-radius: 0;

          clip-path: polygon(
            0 14px,
            14px 0,
            100% 0,
            100% calc(100% - 14px),
            calc(100% - 14px) 100%,
            0 100%
          );
        }


        /* =================================================
           CARD 06
           
           Opposite stepped corners
        ================================================= */

        .editorial-six {
          border-radius: 0;

          clip-path: polygon(
            0 0,
            calc(100% - 14px) 0,
            100% 14px,
            100% 100%,
            14px 100%,
            0 calc(100% - 14px)
          );
        }


        /* =================================================
           IMAGE HOVER
        ================================================= */

        .trust-photo:hover {
          transform: translateY(-3px);

          filter:
            saturate(1.04)
            contrast(1.015);

          box-shadow:
            0 12px 26px
            rgba(63,35,24,0.12);
        }


        /* =================================================
           CONTINUOUS MARQUEE
        ================================================= */

        .marquee-viewport {
          position: relative;
          width: 100%;
          overflow: hidden;
        }


        .marquee-track {
          display: flex;
          width: max-content;
          align-items: center;

          animation:
            mysoul-marquee
            46s
            linear
            infinite;

          will-change: transform;

          transform:
            translate3d(0, 0, 0);

          backface-visibility: hidden;

          -webkit-backface-visibility: hidden;
        }


        /* =================================================
           MARQUEE GROUP
        ================================================= */

        .marquee-group {
          display: flex;

          width: max-content;
          min-width: max-content;

          flex-shrink: 0;

          align-items: center;

          gap: 12px;

          padding-right: 12px;
        }


        /* =================================================
           MARQUEE ANIMATION

           Six groups.
           One complete group per loop.
        ================================================= */

        @keyframes mysoul-marquee {

          0% {
            transform:
              translate3d(0, 0, 0);
          }

          100% {
            transform:
              translate3d(-16.6666667%, 0, 0);
          }

        }


        /* =================================================
           MEDIA PANEL
           
           Sharper to match image cards.
        ================================================= */

        .media-panel {
          isolation: isolate;

          border-radius: 0;
        }


        /* =================================================
           LOGO GRID
        ================================================= */

        .media-logo-grid {
          width: 100%;
          overflow: hidden;
        }


        /* =================================================
           LOGO CELL
        ================================================= */

        .media-logo-cell {
          height: 58px;
          overflow: hidden;
        }


        /* =================================================
           LOGO WRAPPER
        ================================================= */

        .media-logo-wrapper {
          display: flex;

          width: 100%;
          height: 48px;

          align-items: center;
          justify-content: center;

          overflow: hidden;
        }


        /* =================================================
           BASE LOGO
        ================================================= */

        .media-logo-image {
          display: block;
          flex-shrink: 0;

          max-width: 100% !important;
          max-height: 100% !important;

          width: auto;
          height: auto;

          object-fit: contain;
          object-position: center;

          user-select: none;
        }


        /* =================================================
           DAILYHUNT
        ================================================= */

        .logo-daily {
          width: 145px !important;
          max-width: 145px !important;
          height: auto !important;
        }


        /* =================================================
           ANI
        ================================================= */

        .logo-ani {
          width: 145px !important;
          max-width: 145px !important;
          height: auto !important;
        }


        /* =================================================
           GOOGLE NEWS
        ================================================= */

        .logo-google {
          width: 155px !important;
          max-width: 155px !important;
          height: auto !important;
        }


        /* =================================================
           BUSINESS STANDARD
        ================================================= */

        .logo-business {
          width: 155px !important;
          max-width: 155px !important;
          height: auto !important;
        }


        /* =================================================
           THE PRINT
        ================================================= */

        .logo-print {
          width: 150px !important;
          max-width: 150px !important;
          height: auto !important;
        }


        /* =================================================
           TABLET
        ================================================= */

        @media (min-width: 640px) and (max-width: 1023px) {

          .marquee-group {
            gap: 16px;
            padding-right: 16px;
          }


          .media-logo-cell {
            height: 52px;
          }


          .media-logo-wrapper {
            height: 43px;
          }


          .logo-daily {
            width: 112px !important;
            max-width: 112px !important;
          }


          .logo-ani {
            width: 115px !important;
            max-width: 115px !important;
          }


          .logo-google {
            width: 128px !important;
            max-width: 128px !important;
          }


          .logo-business {
            width: 120px !important;
            max-width: 120px !important;
          }


          .logo-print {
            width: 124px !important;
            max-width: 124px !important;
          }

        }


        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 639px) {

          .marquee-group {
            gap: 10px;
            padding-right: 10px;
          }


          .media-panel {
            border-radius: 0;
          }


          .media-panel-header {
            height: 34px;
          }


          .media-logo-grid {
            display: grid;

            grid-template-columns:
              repeat(6, minmax(0, 1fr));

            row-gap: 4px;

            padding:
              8px
              10px
              9px;
          }


          .media-logo-cell {
            height: 39px;

            border-right: 0;

            overflow: hidden;

            padding-left: 3px;
            padding-right: 3px;
          }


          .media-logo-wrapper {
            width: 100%;
            height: 34px;

            overflow: hidden;
          }


          /* ---------------------------------------------
             FIRST ROW

             Dailyhunt | ANI | Google News
          --------------------------------------------- */

          .media-logo-cell:nth-child(1) {
            grid-column: 1 / span 2;
          }


          .media-logo-cell:nth-child(2) {
            grid-column: 3 / span 2;
          }


          .media-logo-cell:nth-child(3) {
            grid-column: 5 / span 2;
          }


          /* ---------------------------------------------
             SECOND ROW

             Business Standard | ThePrint
          --------------------------------------------- */

          .media-logo-cell:nth-child(4) {
            grid-column: 2 / span 2;
          }


          .media-logo-cell:nth-child(5) {
            grid-column: 4 / span 2;
          }


          /* ---------------------------------------------
             DAILYHUNT
          --------------------------------------------- */

          .logo-daily {
            width: 88px !important;
            max-width: 88px !important;
          }


          /* ---------------------------------------------
             ANI
          --------------------------------------------- */

          .logo-ani {
            width: 92px !important;
            max-width: 92px !important;
          }


          /* ---------------------------------------------
             GOOGLE NEWS
          --------------------------------------------- */

          .logo-google {
            width: 100px !important;
            max-width: 100px !important;
          }


          /* ---------------------------------------------
             BUSINESS STANDARD
          --------------------------------------------- */

          .logo-business {
            width: 102px !important;
            max-width: 102px !important;
          }


          /* ---------------------------------------------
             THE PRINT
          --------------------------------------------- */

          .logo-print {
            width: 96px !important;
            max-width: 96px !important;
          }

        }


        /* =================================================
           MOBILE IMAGE SHAPES
           
           Slightly tighter cuts.
        ================================================= */

        @media (max-width: 640px) {

          .editorial-one {
            clip-path: polygon(
              0 12px,
              12px 0,
              calc(100% - 14px) 0,
              100% 14px,
              100% calc(100% - 12px),
              calc(100% - 12px) 100%,
              14px 100%,
              0 calc(100% - 14px)
            );
          }


          .editorial-two {
            clip-path: polygon(
              14px 0,
              calc(100% - 12px) 0,
              100% 12px,
              100% calc(100% - 14px),
              calc(100% - 14px) 100%,
              12px 100%,
              0 calc(100% - 12px),
              0 14px
            );
          }


          .editorial-three {
            clip-path: polygon(
              0 0,
              calc(100% - 18px) 0,
              100% 18px,
              100% 100%,
              18px 100%,
              0 calc(100% - 18px)
            );
          }


          .editorial-four {
            clip-path: polygon(
              18px 0,
              100% 0,
              100% calc(100% - 18px),
              calc(100% - 18px) 100%,
              0 100%,
              0 18px
            );
          }


          .editorial-five {
            clip-path: polygon(
              0 10px,
              10px 0,
              100% 0,
              100% calc(100% - 10px),
              calc(100% - 10px) 100%,
              0 100%
            );
          }


          .editorial-six {
            clip-path: polygon(
              0 0,
              calc(100% - 10px) 0,
              100% 10px,
              100% 100%,
              10px 100%,
              0 calc(100% - 10px)
            );
          }

        }


        /* =================================================
           SMALL MOBILE
        ================================================= */

        @media (max-width: 380px) {

          .marquee-group {
            gap: 8px;
            padding-right: 8px;
          }


          .media-logo-grid {
            padding-left: 7px;
            padding-right: 7px;
          }


          .media-logo-cell {
            height: 36px;
          }


          .media-logo-wrapper {
            height: 31px;
          }


          .logo-daily {
            width: 78px !important;
            max-width: 78px !important;
          }


          .logo-ani {
            width: 82px !important;
            max-width: 82px !important;
          }


          .logo-google {
            width: 88px !important;
            max-width: 88px !important;
          }


          .logo-business {
            width: 91px !important;
            max-width: 91px !important;
          }


          .logo-print {
            width: 84px !important;
            max-width: 84px !important;
          }

        }


        /* =================================================
           REDUCED MOTION
        ================================================= */

        @media (prefers-reduced-motion: reduce) {

          .marquee-track {
            animation: none !important;
            transform: none !important;
          }

          .trust-photo {
            transition: none !important;
          }

        }

      `}
      </style>

    </section>
  );
}