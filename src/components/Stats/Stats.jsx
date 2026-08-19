import Counter from './Counter'

const STATS = [
  {
    value: 52,
    suffix: 'M+',
    label: 'Monthly social media views',
  },
  {
    value: 5.9,
    decimals: 1,
    suffix: 'M+',
    label: 'Followers across platforms',
  },
  {
    value: 8,
    suffix: ' Lakh+',
    label: 'Personalized reports delivered',
  },
  {
    value: 53,
    suffix: '+',
    label: 'Years of experience',
  },
]

export default function TrustStats() {
  return (
    <section
      id="trust-stats"
      aria-labelledby="trust-stats-heading"
      className="
        relative
        overflow-hidden
        bg-[#fffcf6]
        px-5
        py-12
        sm:px-6
        sm:py-14
        md:py-16
        lg:px-8
        lg:py-[68px]
      "
    >
      {/* =====================================================
          SUBTLE BACKGROUND DETAILS
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-28
          -top-28
          h-[340px]
          w-[340px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-16
          -top-16
          h-[245px]
          w-[245px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-36
          -left-32
          h-[340px]
          w-[340px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative mx-auto max-w-[1280px]">

        {/* ===================================================
            INTRO
        =================================================== */}

        <div className="mx-auto text-center">

          {/* Eyebrow */}
          <div className="mb-4 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="
                h-px
                w-8
                bg-[#C98A3D]/60
                sm:w-10
              "
            />

            <span
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#AA5605]
                sm:text-[10px]
              "
            >
              Trusted Through Experience
            </span>

            <span
              aria-hidden="true"
              className="
                h-px
                w-8
                bg-[#C98A3D]/60
                sm:w-10
              "
            />
          </div>

          {/* =================================================
              MAIN HEADING

              Desktop: one line
              Mobile: naturally wraps
          ================================================= */}

          <h2
            id="trust-stats-heading"
            className="
              whitespace-nowrap
              font-playfair
              text-[clamp(1.65rem,3.35vw,3.35rem)]
              font-medium
              leading-[1.08]
              tracking-[-0.035em]
              text-[#3F2318]
            "
          >
            Guidance Built on Experience.{' '}

            <span className="text-[#AA5605]">
              Trusted by Millions.
            </span>
          </h2>

          {/* =================================================
              SUPPORTING TEXT
          ================================================= */}

          <p
            className="
              mx-auto
              mt-3
              whitespace-nowrap
              font-poppins
              text-[12px]
              leading-6
              text-[#765F50]
              sm:text-[13px]
              md:text-sm
            "
          >
            Years of practice. Millions of conversations. Countless journeys
            guided with clarity.
          </p>
        </div>

        {/* ===================================================
            STATISTICS
        =================================================== */}

        <div
          className="
            mt-8
            grid
            grid-cols-2
            border-y
            border-[#C98A3D]/25
            sm:mt-9
            md:mt-10
            md:grid-cols-4
          "
        >
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`
                group
                relative
                flex
                min-h-[132px]
                flex-col
                items-center
                justify-center
                px-3
                py-6
                text-center
                sm:min-h-[142px]
                sm:px-5
                sm:py-7
                md:min-h-[148px]
                md:px-6
                md:py-7
                lg:px-8

                ${
                  index !== 0
                    ? 'border-l border-[#C98A3D]/25'
                    : ''
                }

                ${
                  index === 2
                    ? 'max-md:border-t max-md:border-[#C98A3D]/25'
                    : ''
                }

                ${
                  index === 3
                    ? 'max-md:border-l max-md:border-t max-md:border-[#C98A3D]/25'
                    : ''
                }
              `}
            >
              {/* =================================================
                  NUMBER
              ================================================= */}

              <div
                className="
                  font-playfair
                  text-[clamp(1.85rem,3.1vw,2.8rem)]
                  font-medium
                  leading-none
                  tracking-[-0.035em]
                  text-[#AA5605]
                  transition-transform
                  duration-300
                  group-hover:-translate-y-0.5
                "
              >
                <Counter
                  value={stat.value}
                  decimals={stat.decimals || 0}
                  suffix={stat.suffix}
                />
              </div>

              {/* =================================================
                  LABEL
              ================================================= */}

              <p
                className="
                  mt-3
                  max-w-[180px]
                  font-poppins
                  text-[9px]
                  font-medium
                  uppercase
                  leading-[1.5]
                  tracking-[0.08em]
                  text-[#765F50]
                  sm:text-[10px]
                  md:text-[11px]
                "
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ===================================================
            CLOSING THOUGHT
        =================================================== */}

        <div
          className="
            mt-5
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <span
            aria-hidden="true"
            className="
              h-px
              w-6
              bg-[#C98A3D]/30
              sm:w-8
            "
          />

          <span
            className="
              font-playfair
              text-[11px]
              italic
              text-[#8D4503]/70
              sm:text-xs
            "
          >
            A legacy of knowledge. A commitment to clarity.
          </span>

          <span
            aria-hidden="true"
            className="
              h-px
              w-6
              bg-[#C98A3D]/30
              sm:w-8
            "
          />
        </div>
      </div>
    </section>
  )
}