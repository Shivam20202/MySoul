import {
  ArrowUpRight,
  Play,
  Clock3,
} from 'lucide-react'


/* ============================================================
   VIDEO CARD
============================================================ */

export default function VideoCard({
  video,
}) {
  const {
    title,
    description,
    thumbnail,
    youtubeId,
    duration,
  } = video || {}


  /* ==========================================================
     YOUTUBE URL
  ========================================================== */

  const youtubeUrl = youtubeId
    ? `https://www.youtube.com/watch?v=${youtubeId}`
    : '#'


  /* ==========================================================
     THUMBNAIL
  ========================================================== */

  const image =
    thumbnail ||
    (
      youtubeId
        ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
        : ''
    )


  /* ==========================================================
     DURATION
  ========================================================== */

  const videoDuration =
    duration || '24:15'


  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <article
      className="
        group
        flex
        h-full
        flex-col
        border
        border-[#D9B887]/60
        bg-[#FFFDF8]
        p-2
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-[#C98A3D]/80
        hover:shadow-[0_14px_35px_rgba(76,42,20,0.10)]

        sm:p-2.5
        md:p-3
      "
    >

      {/* ======================================================
          IMAGE
      ====================================================== */}

      <div
        className="
          relative
          overflow-hidden
          border
          border-[#D9B887]/60
          bg-[#EDE2D2]

          h-[145px]
          min-[480px]:h-[165px]
          sm:h-[185px]
          md:h-[205px]
          lg:h-[225px]
        "
      >

        {/* Image */}

        {image ? (
          <img
            src={image}
            alt={
              title ||
              'Astrology video'
            }
            loading="lazy"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.035]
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
              bg-[#EDE2D2]
            "
          >
            <Play
              className="
                h-8
                w-8
                text-[#AA5605]
              "
            />
          </div>
        )}


        {/* Subtle image overlay */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-[#26140C]/35
            via-transparent
            to-transparent
            opacity-70
          "
        />


        {/* ====================================================
            PLAY BUTTON
        ==================================================== */}

        <a
          href={youtubeUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Watch ${title || 'video'}`}
          className="
            absolute
            left-1/2
            top-1/2
            flex
            h-14
            w-14
            -translate-x-1/2
            -translate-y-1/2
            cursor-pointer
            items-center
            justify-center
            border
            border-[#F9E5BE]
            bg-[#AA5605]
            text-white
            shadow-[0_8px_24px_rgba(55,25,8,0.28)]
            transition-all
            duration-300

            hover:scale-105
            hover:bg-[#8D4503]

            sm:h-16
            sm:w-16
          "
        >
          <Play
            className="
              ml-0.5
              h-5
              w-5
              fill-current
              sm:h-6
              sm:w-6
            "
          />
        </a>


        {/* ====================================================
            DURATION
        ==================================================== */}

        <div
          className="
            absolute
            bottom-2
            right-2
            inline-flex
            items-center
            gap-1
            border
            border-white/20
            bg-[#28150E]/90
            px-2
            py-1
            font-poppins
            text-[9px]
            font-medium
            text-white
            backdrop-blur-sm

            sm:bottom-2.5
            sm:right-2.5
            sm:text-[10px]
          "
        >
          <Clock3
            className="
              h-3
              w-3
              shrink-0
            "
          />

          <span>
            {videoDuration}
          </span>
        </div>

      </div>


      {/* ======================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          flex
          flex-1
          flex-col
          items-center
          px-2
          pb-3
          pt-4
          text-center

          sm:px-2.5
          sm:pt-4.5
          sm:pb-3.5

          md:px-3
          md:pt-5
          md:pb-4
        "
      >

        {/* ====================================================
            DECORATIVE CENTER DIVIDER
        ==================================================== */}

        <div
          aria-hidden="true"
          className="
            mb-3.5
            flex
            w-full
            items-center
            justify-center
            gap-2
          "
        >

          <span
            className="
              h-[2px]
              w-8
              bg-[#AA5605]
              transition-all
              duration-500
              group-hover:w-12
            "
          />

          <span
            className="
              h-px
              w-12
              bg-[#D9B887]/55
            "
          />

        </div>


        {/* ====================================================
            TITLE
        ==================================================== */}

        <h3
          className="
            max-w-[92%]
            font-playfair
            text-[15px]
            font-semibold
            leading-[1.2]
            tracking-[-0.015em]
            text-[#432519]
            transition-colors
            duration-300
            group-hover:text-[#AA5605]

            min-[480px]:text-[16px]

            sm:max-w-[90%]
            sm:text-[18px]

            md:text-[19px]

            lg:text-[20px]
          "
        >
          {title ||
            'Astrology Video'}
        </h3>


        {/* ====================================================
            DESCRIPTION
        ==================================================== */}

        <p
          className="
            mt-2
            max-w-[92%]
            line-clamp-2
            font-poppins
            text-[9px]
            leading-[1.55]
            text-[#765F50]

            min-[480px]:text-[9.5px]

            sm:max-w-[88%]
            sm:text-[10.5px]

            md:text-[11.5px]

            lg:text-[12px]
          "
        >
          {description ||
            'Explore meaningful astrology insights and practical guidance.'}
        </p>


        {/* ====================================================
            CTA AREA
        ==================================================== */}

        <div
          className="
            mt-auto
            flex
            w-full
            flex-col
            items-center
            pt-4
          "
        >

          {/* Divider */}

          <div
            aria-hidden="true"
            className="
              mb-3.5
              h-px
              w-full
              bg-[#D9B887]/45
            "
          />


          {/* ==================================================
              WATCH VIDEO BUTTON
          ================================================== */}

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Watch ${title || 'video'}`}
            className="
              group/watch
              relative
              inline-flex
              h-9
              cursor-pointer
              items-center
              justify-center
              gap-2.5
              overflow-hidden
              rounded-[2px]
              border
              border-[#AA5605]
              bg-transparent
              px-4
              font-poppins
              text-[8px]
              font-semibold
              uppercase
              tracking-[0.16em]
              text-[#AA5605]
              shadow-[0_2px_8px_rgba(170,86,5,0.04)]
              transition-all
              duration-300

              hover:-translate-y-0.5
              hover:text-[#FFF9EF]
              hover:shadow-[0_7px_18px_rgba(170,86,5,0.13)]

              active:translate-y-0

              sm:h-10
              sm:px-5
              sm:text-[9px]
            "
          >

            {/* Animated fill */}

            <span
              aria-hidden="true"
              className="
                absolute
                inset-0
                z-0
                translate-y-full
                bg-[#AA5605]
                transition-transform
                duration-300
                ease-[cubic-bezier(0.22,1,0.36,1)]
                group-hover/watch:translate-y-0
              "
            />


            {/* Text */}

            <span
              className="
                relative
                z-10
                whitespace-nowrap
              "
            >
              Watch Video
            </span>


            {/* Arrow container */}


          </a>

        </div>

      </div>

    </article>
  )
}