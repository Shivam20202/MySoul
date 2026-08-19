import {
  BadgeCheck,
  Quote,
} from 'lucide-react'

export default function TestimonialCard({
  testimonial: data,
  isActive = false,
  onClick,
}) {
  const {
    name,
    role,
    company,
    city,
    course,
    image,
    verified,
    testimonial: text,
  } = data

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View testimonial from ${name}`}
      className="
        group
        block
        h-full
        w-full
        cursor-pointer
        text-left
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#AA5605]
        focus-visible:ring-offset-4
        focus-visible:ring-offset-[#F9F3E9]
      "
    >

      <div
        className="
          flex
          h-full
          flex-col
          items-center
          px-1
          pt-1
        "
      >

        {/* =================================================
            TESTIMONIAL CARD
        ================================================= */}

        <article
          className={`
            relative
            flex
            min-h-[280px]
            w-full
            flex-col
            overflow-visible
            px-5
            pb-6
            pt-6
            text-center
            transition-all
            duration-500

            sm:min-h-[300px]
            sm:px-7
            sm:pb-7
            sm:pt-7

            ${
              isActive
                ? `
                  bg-[#AA5605]
                  text-white
                  shadow-[0_18px_38px_rgba(141,69,3,0.18)]
                `
                : `
                  border
                  border-[#C98A3D]/10
                  bg-[#FFFDF8]
                  text-[#432519]
                  shadow-[0_10px_28px_rgba(74,40,18,0.045)]
                  group-hover:-translate-y-1
                  group-hover:border-[#C98A3D]/25
                  group-hover:shadow-[0_15px_32px_rgba(74,40,18,0.09)]
                `
            }
          `}
        >

          {/* ===============================================
              QUOTE MARK
          =============================================== */}

          <div
            className={`
              mx-auto
              mb-4
              flex
              h-9
              w-9
              items-center
              justify-center

              ${
                isActive
                  ? 'text-[#F8D59D]'
                  : 'text-[#AA5605]'
              }
            `}
          >
            <Quote
              className="
                h-8
                w-8
              "
              fill="currentColor"
              strokeWidth={0}
            />
          </div>

          {/* ===============================================
              TESTIMONIAL
          =============================================== */}

          <p
            className={`
              mx-auto
              max-w-[340px]
              font-poppins
              text-[12px]
              font-normal
              leading-[1.72]

              sm:text-[13px]

              md:text-[14px]

              ${
                isActive
                  ? 'text-white/90'
                  : 'text-[#77675C]'
              }
            `}
          >
            {text}
          </p>

          {/* ===============================================
              NAME
          =============================================== */}

          <div
            className="
              mt-auto
              pt-5
            "
          >
            <h3
              className={`
                font-playfair
                text-[20px]
                font-semibold
                leading-tight

                sm:text-[21px]

                ${
                  isActive
                    ? 'text-white'
                    : 'text-[#432519]'
                }
              `}
            >
              {name}
            </h3>

            {(role || company) && (
              <p
                className={`
                  mt-1
                  font-poppins
                  text-[9px]
                  leading-tight

                  sm:text-[10px]

                  ${
                    isActive
                      ? 'text-white/70'
                      : 'text-[#8A7769]'
                  }
                `}
              >
                {role}

                {company
                  ? ` · ${company}`
                  : ''}
              </p>
            )}
          </div>

          {/* ===============================================
              COURSE
          =============================================== */}

          {course && (
            <div className="mt-4">
              <span
                className={`
                  inline-flex
                  items-center
                  px-3
                  py-1.5
                  font-poppins
                  text-[7px]
                  font-semibold
                  uppercase
                  tracking-[0.16em]

                  sm:text-[8px]

                  ${
                    isActive
                      ? `
                        border
                        border-white/25
                        bg-white/10
                        text-[#FFE8C4]
                      `
                      : `
                        border
                        border-[#C98A3D]/20
                        bg-[#FBF1E3]
                        text-[#9A4F0D]
                      `
                  }
                `}
              >
                {course}
              </span>
            </div>
          )}

          {/* ===============================================
              POINTER
          =============================================== */}

          <span
            aria-hidden="true"
            className={`
              absolute
              -bottom-[17px]
              left-1/2
              h-0
              w-0
              -translate-x-1/2
              border-l-[17px]
              border-r-[17px]
              border-t-[17px]
              border-l-transparent
              border-r-transparent

              ${
                isActive
                  ? 'border-t-[#AA5605]'
                  : 'border-t-[#FFFDF8]'
              }
            `}
          />

        </article>

        {/* =================================================
            AVATAR
        ================================================= */}

        <div
          className="
            relative
            z-10
            mt-8
            flex
            flex-col
            items-center
          "
        >
          <div
            className={`
              relative
              h-[62px]
              w-[62px]
              overflow-hidden
              rounded-full
              bg-[#EAD8BF]
              p-[3px]
              transition-all
              duration-500

              sm:h-[66px]
              sm:w-[66px]

              ${
                isActive
                  ? `
                    border-2
                    border-[#AA5605]
                    shadow-[0_5px_18px_rgba(141,69,3,0.16)]
                  `
                  : `
                    border-2
                    border-[#E7DCCF]
                    group-hover:border-[#C98A3D]/40
                  `
              }
            `}
          >

            <div
              className="
                h-full
                w-full
                overflow-hidden
                rounded-full
                bg-[#E8D6BC]
              "
            >

              {image ? (
                <img
                  src={image}
                  alt={name}
                  loading="lazy"
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />
              ) : (
                <div
                  className="
                    flex
                    h-full
                    w-full
                    items-center
                    justify-center
                    font-playfair
                    text-xl
                    text-[#AA5605]
                  "
                >
                  {name?.charAt(0)}
                </div>
              )}

            </div>

            {/* =============================================
                VERIFIED BADGE
            ============================================= */}

            {verified && (
              <span
                className="
                  absolute
                  bottom-0
                  right-0
                  flex
                  h-[18px]
                  w-[18px]
                  items-center
                  justify-center
                  rounded-full
                  border-2
                  border-[#F9F3E9]
                  bg-[#AA5605]
                  text-white
                "
                title="Verified Student"
              >
                <BadgeCheck
                  className="
                    h-2.5
                    w-2.5
                  "
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              </span>
            )}

          </div>

          {/* =============================================
              LOCATION
          ============================================= */}

          {city && (
            <span
              className="
                mt-2
                font-poppins
                text-[8px]
                text-[#806E60]
              "
            >
              {city}
            </span>
          )}

        </div>

      </div>
    </button>
  )
}