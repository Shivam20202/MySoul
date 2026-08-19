function BlogCard({
  post,
  index = 0,
}) {
  const blogUrl = `/blog/${post.slug ?? post.id}`

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: '-50px',
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group
        relative
        h-full
        w-full
        overflow-hidden

        rounded-none

        border-[1.5px]
        border-[#D39A4D]/70

        ring-1
        ring-[#E8C991]/50
        ring-offset-[2px]
        ring-offset-[#FFF9F0]

        bg-[#FFFDF8]

        shadow-[0_8px_26px_rgba(70,38,15,0.055)]

        transition-all
        duration-500

        hover:-translate-y-1
        hover:border-[#C98A3D]
        hover:ring-[#D9A85E]/70
        hover:shadow-[0_18px_40px_rgba(70,38,15,0.13)]
      "
    >

      {/* ======================================================
          IMAGE
      ====================================================== */}

      <Link
        to={blogUrl}
        aria-label={`Read ${post.title}`}
        className="
          relative
          block
          aspect-[1.18/1]
          w-full
          overflow-hidden
          bg-[#3A1E10]

          sm:aspect-[1.20/1]

          md:aspect-[1.16/1]

          lg:aspect-[1.10/1]

          xl:aspect-[1.12/1]
        "
      >

        {/* Fallback background */}

        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-[#3B1F11]
            via-[#77401D]
            to-[#C56A16]
          "
        />

        {/* Image */}

        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="
            relative
            z-[1]
            h-full
            w-full
            object-cover

            transition-transform
            duration-700
            ease-out

            group-hover:scale-[1.045]
          "
          onError={(event) => {
            event.currentTarget.style.opacity = '0'
          }}
        />

        {/* ==================================================
            DARK EDITORIAL GRADIENT
        ================================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            z-[2]

            bg-gradient-to-t
            from-[#211006]
            via-[#211006]/65
            via-[55%]
            to-transparent
          "
        />

        {/* ==================================================
            WARM SUBTLE TINT
        ================================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            z-[2]

            bg-gradient-to-br
            from-[#AA5605]/[0.04]
            via-transparent
            to-[#241107]/[0.16]

            transition-opacity
            duration-500

            group-hover:opacity-90
          "
        />

      </Link>


      {/* ======================================================
          CARD CONTENT
      ====================================================== */}

      <div
        className="
          absolute
          inset-x-0
          bottom-0
          z-[4]

          flex
          flex-col

          px-5
          pb-5
          pt-10

          sm:px-5
          sm:pb-6

          md:px-6
          md:pb-6

          lg:px-6
          lg:pb-6

          xl:px-7
          xl:pb-6
        "
      >

        {/* ==================================================
            TITLE
        ================================================== */}

        <Link
          to={blogUrl}
          className="
            block
            w-fit
          "
        >
          <h3
            className="
              max-w-[500px]

              font-playfair
              text-[20px]
              font-semibold
              leading-[1.13]
              tracking-[-0.018em]

              text-white

              transition-colors
              duration-300

              group-hover:text-[#F1C777]

              sm:text-[21px]

              md:text-[22px]

              lg:text-[23px]

              xl:text-[25px]
            "
          >
            {post.title}
          </h3>
        </Link>


        {/* ==================================================
            DESCRIPTION
        ================================================== */}

        <p
          className="
            mt-2
            max-w-[500px]
            line-clamp-2

            font-poppins
            text-[10px]
            leading-[1.55]

            text-white/75

            sm:text-[10.5px]

            md:text-[11px]

            lg:text-[11.5px]

            xl:text-[12px]
          "
        >
          {post.description}
        </p>


        {/* ==================================================
            READ MORE BUTTON
        ================================================== */}

        <div
          className="
            mt-4
            flex
            w-full
            justify-center
          "
        >
          <Link
            to={blogUrl}
            className="
              group/read

              inline-flex
              h-[34px]
              min-w-[118px]

              items-center
              justify-center
              gap-2

              border
              border-[#DDA945]

              bg-[#AA5605]

              px-4

              font-poppins
              text-[8px]
              font-semibold
              uppercase
              tracking-[0.20em]

              text-[#FFF9F0]

              shadow-[0_5px_14px_rgba(50,25,8,0.18)]

              transition-all
              duration-300

              hover:border-[#F1C777]
              hover:bg-[#D7691B]
              hover:shadow-[0_7px_18px_rgba(50,25,8,0.25)]

              active:translate-y-px

              sm:h-[36px]
              sm:min-w-[124px]
              sm:text-[9px]
            "
          >
            <span>
              Read More
            </span>

            <ArrowRight
              className="
                h-3.5
                w-3.5

                transition-transform
                duration-300

                group-hover/read:translate-x-1
              "
              strokeWidth={1.8}
            />
          </Link>
        </div>

      </div>


      {/* ======================================================
          INNER BORDER
      ====================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-[1px]
          z-[5]

          rounded-none

          border
          border-white/10

          transition-colors
          duration-500

          group-hover:border-white/20
        "
      />

    </motion.article>
  )
}