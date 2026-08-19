import { memo } from "react";

/* =========================================================
   FLOATING CARD
========================================================= */

function FloatingCard({
  card,
  index,
}) {
  if (!card) {
    return null;
  }

  return (
    <div
      className={`
        hero-floating-card
        hero-floating-card-${index}
      `}
    >
      <span
        className="
          hero-card-value
        "
      >
        {card.value}
      </span>

      <span
        className="
          hero-card-label
        "
      >
        {card.label}
      </span>
    </div>
  );
}


/* =========================================================
   HERO SLIDE
========================================================= */

const HeroSlide = memo(
  function HeroSlide({
    slide,
    zodiac,
  }) {

    const hasCards =
      slide.cards?.length > 0;


    return (
      <div
        className={`
          hero-slide-inner

          ${
            hasCards
              ? "hero-slide-with-cards"
              : "hero-slide-without-cards"
          }
        `}
      >

        {/* ===================================================
            LEFT CONTENT
        =================================================== */}

        <div
          className="
            hero-copy
            relative
            z-30
            flex
            flex-col
            items-start
          "
        >

          {/* =================================================
              EYEBROW
          ================================================= */}

          <div
            className="
              hero-eyebrow
              mb-4
              inline-flex
              max-w-full
              items-center
              gap-2
              rounded-md
              border
              border-[#C98A3D]/70
              px-3
              py-1.5
              font-poppins
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.16em]
              text-white

              sm:mb-4
              sm:px-3.5
              sm:py-1.5
              sm:text-[10px]

              lg:mb-5
              lg:px-4
              lg:py-2
              lg:text-[10px]
            "
          >
            {slide.eyebrow}
          </div>


          {/* =================================================
              HEADING
          ================================================= */}

          <h1
            className="
              hero-heading
              max-w-[17ch]
              font-playfair
              font-semibold
              leading-[1.04]
              tracking-[-0.025em]
              text-white

              text-[clamp(2rem,4vw,3.7rem)]

              sm:max-w-[18ch]

              lg:max-w-[17ch]
              lg:text-[clamp(2.5rem,3.8vw,4rem)]
            "
          >
            {slide.title}

            {slide.accent && (
              <span>
                {slide.accent}
              </span>
            )}
          </h1>


          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <p
            className="
              mt-4
              max-w-[480px]
              font-poppins
              text-[12px]
              leading-[1.6]
              text-white/85

              sm:mt-4
              sm:text-[13px]

              md:max-w-[500px]
              md:text-sm

              lg:mt-5
              lg:text-[15px]
              lg:leading-7
            "
          >
            {slide.description}
          </p>


          {/* =================================================
              BUTTONS
          ================================================= */}

          <div
            className="
              hero-actions
              mt-5
              flex
              flex-nowrap
              items-center
              gap-2

              sm:mt-6
              sm:gap-2.5

              lg:mt-7
              lg:gap-3
            "
          >

            {/* =================================================
                PRIMARY BUTTON
            ================================================= */}

            <button
              type="button"
              className="
                hero-action-button
                group
                relative
                inline-flex
                shrink-0
                cursor-pointer
                items-center
                justify-center
                overflow-hidden

                rounded-md
                border
                border-[#E6BE6F]

                bg-gradient-to-r
                from-[#C98A3D]
                to-[#DDA945]

                px-3.5
                py-2

                font-poppins
                text-[9px]
                font-semibold
                uppercase
                leading-tight
                tracking-[0.02em]
                text-white

                transition-all
                duration-300

                hover:-translate-y-[1px]
                hover:shadow-[0_7px_18px_rgba(201,138,61,0.25)]
                active:translate-y-0

                before:absolute
                before:left-1/2
                before:top-1/2
                before:h-0
                before:w-0
                before:-translate-x-1/2
                before:-translate-y-1/2
                before:rounded-full
                before:bg-[#A95508]
                before:transition-all
                before:duration-500
                before:ease-out

                hover:before:h-[220px]
                hover:before:w-[220px]

                sm:px-4
                sm:py-2.5
                sm:text-[10px]

                lg:px-5
                lg:py-2.5
                lg:text-[10px]
              "
            >
              <span
                className="
                  relative
                  z-10
                  whitespace-nowrap
                "
              >
                {slide.primaryLabel}
              </span>
            </button>


            {/* =================================================
                SECONDARY BUTTON
            ================================================= */}

            <button
              type="button"
              className="
                hero-action-button
                group
                relative
                inline-flex
                shrink-0
                cursor-pointer
                items-center
                justify-center
                overflow-hidden

                rounded-md
                border
                border-white/35
                bg-transparent

                px-3.5
                py-2

                font-poppins
                text-[9px]
                font-semibold
                uppercase
                leading-tight
                tracking-[0.02em]
                text-white

                transition-all
                duration-300

                hover:-translate-y-[1px]
                hover:border-white/60
                hover:shadow-[0_7px_18px_rgba(255,255,255,0.10)]

                active:translate-y-0

                before:absolute
                before:left-1/2
                before:top-1/2
                before:h-0
                before:w-0
                before:-translate-x-1/2
                before:-translate-y-1/2
                before:rounded-full
                before:bg-white
                before:transition-all
                before:duration-500
                before:ease-out

                hover:before:h-[220px]
                hover:before:w-[220px]

                sm:px-4
                sm:py-2.5
                sm:text-[10px]

                lg:px-5
                lg:py-2.5
                lg:text-[10px]
              "
            >
              <span
                className="
                  relative
                  z-10
                  whitespace-nowrap
                  transition-colors
                  duration-300
                  group-hover:text-[#A95508]
                "
              >
                {slide.secondaryLabel}
              </span>
            </button>

          </div>

        </div>


        {/* ===================================================
            RIGHT VISUAL
        =================================================== */}

        <div
          className="
            hero-visual
            relative
            z-10
          "
        >

          {/* =================================================
              GLOBAL ZODIAC WHEEL

              Admin values are passed as CSS variables.

              CSS media queries can therefore control the
              responsive position and size.
          ================================================= */}

          {zodiac?.enabled &&
            zodiac?.image && (

            <div
              className="
                hero-wheel-static
                pointer-events-none
                absolute
                z-0
              "
              style={{
                "--wheel-size":
                  `${zodiac.size || 850}px`,

                "--wheel-x":
                  `${zodiac.positionX ?? 50}%`,

                "--wheel-y":
                  `${zodiac.positionY ?? 50}%`,

                "--wheel-opacity":
                  zodiac.opacity ?? 0.55,
              }}
              aria-hidden="true"
            >

              <img
                src={zodiac.image}
                alt=""
                className="
                  hero-wheel-image
                  h-full
                  w-full
                  object-contain
                "
              />

            </div>

          )}


          {/* =================================================
              CHARACTER / REPORT / BOOK
          ================================================= */}

          <img
            src={slide.image}
            alt={slide.imageAlt}
            className={`
              hero-main-image
              relative
              z-10
              w-auto
              object-contain

              ${
                slide.imageClass ||
                ""
              }
            `}
            loading="lazy"
            decoding="async"
          />


          {/* =================================================
              FLOATING CARDS
          ================================================= */}

          {hasCards && (

            <div
              className="
                hero-floating-cards
              "
            >

              {slide.cards[0] && (

                <FloatingCard
                  card={
                    slide.cards[0]
                  }
                  index={0}
                />

              )}

              {slide.cards[1] && (

                <FloatingCard
                  card={
                    slide.cards[1]
                  }
                  index={1}
                />

              )}

              {slide.cards[2] && (

                <FloatingCard
                  card={
                    slide.cards[2]
                  }
                  index={2}
                />

              )}

            </div>

          )}

        </div>

      </div>
    );
  }
);


export default HeroSlide;