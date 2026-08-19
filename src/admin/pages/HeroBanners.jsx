import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  getHeroSlides,
  deleteHeroSlide,
  toggleHeroSlideStatus,
} from "../services/heroApi";


export default function HeroBanners() {
  const [slides, setSlides] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [deleting, setDeleting] =
    useState(null);

  const [toggling, setToggling] =
    useState(null);


  /* =======================================================
     LOAD
  ======================================================= */

  const loadSlides = useCallback(
    async ({
      silent = false,
    } = {}) => {
      try {
        if (silent) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response =
          await getHeroSlides();

        const data =
          response?.slides ||
          response?.data ||
          response ||
          [];

        setSlides(
          Array.isArray(data)
            ? data
            : []
        );

      } catch (error) {
        setError(
          error.message ||
            "Failed to load hero banners"
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );


  /* =======================================================
     INITIAL LOAD
  ======================================================= */

  useEffect(() => {
    loadSlides();
  }, [loadSlides]);


  /* =======================================================
     DELETE
  ======================================================= */

  const handleDelete = async (
    id
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this hero banner?"
      );

    if (!confirmed) {
      return;
    }

    try {
      setDeleting(id);
      setError("");

      await deleteHeroSlide(id);

      /*
        Immediately remove the deleted slide
        from the UI.
      */

      setSlides(
        (current) =>
          current.filter(
            (slide) =>
              slide._id !== id
          )
      );

    } catch (error) {
      setError(
        error.message ||
          "Failed to delete banner"
      );
    } finally {
      setDeleting(null);
    }
  };


  /* =======================================================
     TOGGLE ACTIVE / INACTIVE
  ======================================================= */

  const handleToggleStatus = async (
    id
  ) => {
    try {
      setToggling(id);
      setError("");

      const updatedSlide =
        await toggleHeroSlideStatus(
          id
        );

      /*
        Update only the changed slide
        instead of reloading the entire page.
      */

      setSlides(
        (current) =>
          current.map(
            (slide) =>
              slide._id === id
                ? {
                    ...slide,
                    ...updatedSlide,
                  }
                : slide
          )
      );

    } catch (error) {
      setError(
        error.message ||
          "Failed to update banner status"
      );
    } finally {
      setToggling(null);
    }
  };


  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="mx-auto max-w-[1500px]">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

        <div>

          <p className="font-poppins text-[9px] font-semibold uppercase tracking-[0.2em] text-[#AA5605]">
            Content
          </p>

          <h2 className="mt-2 font-playfair text-3xl text-[#542505] sm:text-4xl">
            Hero Banners
          </h2>

          <p className="mt-2 max-w-lg font-poppins text-sm leading-6 text-[#542505]/50">
            Create, edit and manage the banners
            displayed on the MySoul homepage.
          </p>

        </div>


        {/* HEADER ACTIONS */}

        <div className="flex flex-wrap gap-2">

          <button
            type="button"
            onClick={() =>
              loadSlides({
                silent: true,
              })
            }
            disabled={refreshing}
            className="
              inline-flex
              h-11
              items-center
              justify-center
              border
              border-[#AA5605]/25
              px-4
              font-poppins
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.12em]
              text-[#AA5605]
              transition
              hover:bg-[#F9F3E9]
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {refreshing
              ? "Refreshing..."
              : "Refresh"}
          </button>


          <Link
            to="/admin/hero/new"
            className="
              inline-flex
              h-11
              items-center
              justify-center
              bg-[#AA5605]
              px-5
              font-poppins
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.12em]
              text-white
              transition
              hover:bg-[#8D4503]
            "
          >
            Create Banner
          </Link>

        </div>

      </div>


      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <div className="mb-6 flex items-center justify-between gap-4 border border-red-200 bg-red-50 px-4 py-3">

          <p className="font-poppins text-xs text-red-700">
            {error}
          </p>

          <button
            type="button"
            onClick={() =>
              setError("")
            }
            className="font-poppins text-[9px] font-semibold uppercase tracking-wider text-red-600"
          >
            Dismiss
          </button>

        </div>
      )}


      {/* =================================================
          LOADING
      ================================================= */}

      {loading ? (

        <div className="flex min-h-[300px] items-center justify-center border border-[#8D4503]/10 bg-white">

          <div className="flex flex-col items-center gap-3">

            <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#C98A3D]/30 border-t-[#AA5605]" />

            <p className="font-poppins text-[10px] uppercase tracking-wider text-[#542505]/45">
              Loading banners...
            </p>

          </div>

        </div>

      ) : slides.length === 0 ? (

        /* =================================================
           EMPTY
        ================================================= */

        <div className="border border-[#8D4503]/10 bg-white px-6 py-16 text-center">

          <h3 className="font-playfair text-2xl text-[#542505]">
            No hero banners
          </h3>

          <p className="mt-2 font-poppins text-sm text-[#542505]/45">
            Create your first hero banner.
          </p>

          <Link
            to="/admin/hero/new"
            className="mt-6 inline-flex h-10 items-center justify-center bg-[#AA5605] px-5 font-poppins text-[9px] font-semibold uppercase tracking-wider text-white hover:bg-[#8D4503]"
          >
            Create Banner
          </Link>

        </div>

      ) : (

        /* =================================================
           BANNERS
        ================================================= */

        <div className="space-y-4">

          {slides.map(
            (slide, index) => (

              <article
                key={
                  slide._id ||
                  slide.id ||
                  index
                }
                className="
                  border
                  border-[#8D4503]/10
                  bg-white
                  p-4
                  transition
                  hover:border-[#C98A3D]/30
                  sm:p-5
                "
              >

                <div className="flex flex-col gap-5 lg:flex-row lg:items-center">

                  {/* =======================================
                      PREVIEW
                  ======================================= */}

                  <div className="relative h-[180px] overflow-hidden bg-[#542505] lg:w-[330px] lg:shrink-0">

                    {/* BACKGROUND IMAGE */}

                    {slide.background
                      ?.type ===
                      "image" &&
                      slide.background
                        ?.value && (

                        <img
                          src={
                            slide
                              .background
                              .value
                          }
                          alt=""
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}


                    {/* BACKGROUND COLOR */}

                    {slide.background
                      ?.type ===
                      "color" && (

                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundColor:
                              slide
                                .background
                                .value,
                          }}
                        />
                      )}


                    {/* BACKGROUND GRADIENT */}

                    {slide.background
                      ?.type ===
                      "gradient" && (

                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              slide
                                .background
                                .value,
                          }}
                        />
                      )}


                    {/* BACKGROUND OVERLAY */}

                    {slide.background
                      ?.overlay && (

                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              slide
                                .background
                                .overlay,
                          }}
                        />
                      )}


                    {/* ZODIAC */}

                    {slide.zodiacWheel
                      ?.enabled &&
                      slide.zodiacWheel
                        ?.image && (

                        <img
                          src={
                            slide
                              .zodiacWheel
                              .image
                          }
                          alt=""
                          className="
                            absolute
                            right-[-15%]
                            top-1/2
                            z-[2]
                            w-[70%]
                            -translate-y-1/2
                            object-contain
                          "
                          style={{
                            opacity:
                              slide
                                .zodiacWheel
                                .opacity ??
                              1,
                          }}
                        />
                      )}


                    {/* HERO IMAGE */}

                    {slide.image && (

                      <img
                        src={
                          slide.image
                        }
                        alt=""
                        className="
                          absolute
                          bottom-0
                          right-[5%]
                          z-10
                          max-h-[90%]
                          max-w-[48%]
                          object-contain
                        "
                      />
                    )}


                    {/* CONTENT */}

                    <div className="absolute inset-0 z-20 flex items-center p-5">

                      <div className="max-w-[55%]">

                        <p className="font-poppins text-[6px] font-semibold uppercase tracking-wider text-[#C98A3D]">
                          {slide.eyebrow}
                        </p>

                        <h3 className="mt-2 font-playfair text-xl leading-tight text-white">
                          {slide.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 font-poppins text-[8px] leading-3 text-white/60">
                          {slide.description}
                        </p>

                      </div>

                    </div>


                    {/* FLOATING CARD PREVIEW */}

                    {(slide.cards || [])
                      .slice(0, 3)
                      .map(
                        (
                          card,
                          cardIndex
                        ) => {

                          if (
                            !card?.value &&
                            !card?.label
                          ) {
                            return null;
                          }

                          const positions = [
                            "left-[4%] top-[8%]",
                            "right-[4%] top-[30%]",
                            "left-[8%] bottom-[8%]",
                          ];

                          return (
                            <div
                              key={
                                cardIndex
                              }
                              className={`
                                absolute
                                z-30
                                ${positions[cardIndex]}
                                border
                                border-[#C98A3D]/40
                                bg-[#FFFDF8]
                                px-2
                                py-1.5
                                shadow-md
                              `}
                            >

                              <div className="font-poppins text-[6px] font-semibold text-[#542505]">
                                {card.value}
                              </div>

                              <div className="font-poppins text-[5px] text-[#542505]/70">
                                {card.label}
                              </div>

                            </div>
                          );
                        }
                      )}

                  </div>


                  {/* =======================================
                      INFORMATION
                  ======================================= */}

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-2">

                      <span className="bg-[#AA5605]/8 px-2 py-1 font-poppins text-[8px] font-semibold uppercase tracking-wider text-[#AA5605]">
                        Slide {index + 1}
                      </span>


                      {/* STATUS */}

                      <button
                        type="button"
                        disabled={
                          toggling ===
                          slide._id
                        }
                        onClick={() =>
                          handleToggleStatus(
                            slide._id
                          )
                        }
                        title={
                          slide.active
                            ? "Click to deactivate"
                            : "Click to activate"
                        }
                        className={`
                          px-2
                          py-1
                          font-poppins
                          text-[8px]
                          font-semibold
                          uppercase
                          tracking-wider
                          transition
                          disabled:cursor-wait
                          disabled:opacity-50

                          ${
                            slide.active
                              ? "bg-green-50 text-green-700 hover:bg-green-100"
                              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                          }
                        `}
                      >
                        {toggling ===
                        slide._id
                          ? "Updating..."
                          : slide.active
                          ? "Active"
                          : "Inactive"}
                      </button>

                    </div>


                    <h3 className="mt-3 font-playfair text-2xl text-[#542505]">
                      {slide.title}
                    </h3>


                    <p className="mt-2 line-clamp-2 font-poppins text-xs leading-5 text-[#542505]/50">
                      {slide.description}
                    </p>


                    {/* META */}

                    <div className="mt-4 flex flex-wrap gap-4">

                      <div>
                        <p className="font-poppins text-[8px] uppercase tracking-wider text-[#542505]/35">
                          Order
                        </p>

                        <p className="mt-1 font-poppins text-xs font-semibold text-[#542505]">
                          {slide.order ??
                            index + 1}
                        </p>
                      </div>


                      <div>
                        <p className="font-poppins text-[8px] uppercase tracking-wider text-[#542505]/35">
                          Duration
                        </p>

                        <p className="mt-1 font-poppins text-xs font-semibold text-[#542505]">
                          {(
                            slide.duration ??
                            7000
                          ) / 1000}
                          s
                        </p>
                      </div>


                      <div>
                        <p className="font-poppins text-[8px] uppercase tracking-wider text-[#542505]/35">
                          Cards
                        </p>

                        <p className="mt-1 font-poppins text-xs font-semibold text-[#542505]">
                          {(
                            slide.cards ||
                            []
                          ).length}
                          /3
                        </p>
                      </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="mt-5 flex flex-wrap gap-2">

                      <Link
                        to={`/admin/hero/${slide._id}`}
                        className="
                          inline-flex
                          h-9
                          items-center
                          justify-center
                          border
                          border-[#AA5605]/30
                          px-4
                          font-poppins
                          text-[9px]
                          font-semibold
                          uppercase
                          tracking-wider
                          text-[#AA5605]
                          transition
                          hover:bg-[#AA5605]
                          hover:text-white
                        "
                      >
                        Edit
                      </Link>


                      <button
                        type="button"
                        disabled={
                          deleting ===
                          slide._id
                        }
                        onClick={() =>
                          handleDelete(
                            slide._id
                          )
                        }
                        className="
                          inline-flex
                          h-9
                          items-center
                          justify-center
                          border
                          border-red-200
                          px-4
                          font-poppins
                          text-[9px]
                          font-semibold
                          uppercase
                          tracking-wider
                          text-red-600
                          transition
                          hover:bg-red-50
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {deleting ===
                        slide._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>

                    </div>

                  </div>

                </div>

              </article>

            )
          )}

        </div>

      )}

    </div>
  );
}