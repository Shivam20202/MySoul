import { useEffect, useState } from "react";

import {
  getHeroSlides,
  getHeroSettings,
} from "../../services/heroApi";

import HeroSlide from "./HeroSlide";


export default function Hero() {

  /* =========================================================
     STATE
  ========================================================= */

  const [slides, setSlides] = useState([]);

  const [settings, setSettings] = useState(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  /* =========================================================
     FETCH HERO DATA
  ========================================================= */

  useEffect(() => {

    let mounted = true;

    const loadHero = async () => {

      try {

        setLoading(true);
        setError("");

        const [
          heroSlides,
          heroSettings,
        ] = await Promise.all([
          getHeroSlides(),
          getHeroSettings(),
        ]);

        if (!mounted) return;

        setSlides(heroSlides || []);

        setSettings(heroSettings || null);

        setActiveIndex(0);

      } catch (error) {

        console.error(
          "Failed to load hero:",
          error
        );

        if (!mounted) return;

        setError(
          error.message ||
          "Failed to load hero"
        );

      } finally {

        if (mounted) {
          setLoading(false);
        }

      }
    };

    loadHero();

    return () => {
      mounted = false;
    };

  }, []);


  /* =========================================================
     AUTO SLIDE
  ========================================================= */

  useEffect(() => {

    if (!slides.length) {
      return;
    }

    const activeSlide =
      slides[activeIndex];

    const duration =
      activeSlide?.duration || 7000;

    const interval =
      setInterval(() => {

        setActiveIndex(
          (current) =>
            (current + 1) %
            slides.length
        );

      }, duration);

    return () => {
      clearInterval(interval);
    };

  }, [
    slides,
    activeIndex,
  ]);


  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {

    return (
      <section
        className="
          hero-section
          flex
          min-h-[500px]
          items-center
          justify-center
        "
        style={{
          backgroundColor: "#542505",
        }}
      >

        <div
          className="
            h-8
            w-8
            animate-spin
            rounded-full
            border-2
            border-[#DDA945]/30
            border-t-[#DDA945]
          "
        />

      </section>
    );

  }


  /* =========================================================
     ERROR
  ========================================================= */

  if (error) {

    console.error(
      "Hero error:",
      error
    );

    return null;
  }


  /* =========================================================
     NO SLIDES
  ========================================================= */

  if (!slides.length) {
    return null;
  }


  /* =========================================================
     ACTIVE SLIDE
  ========================================================= */

  const activeSlide =
    slides[activeIndex];


  /* =========================================================
     GLOBAL HERO SETTINGS
  ========================================================= */

  const zodiac =
    settings?.zodiacWheel;

  const background =
    settings?.background;


  /* =========================================================
     BACKGROUND STYLE
  ========================================================= */

  let heroBackground = {
    backgroundColor:
      "#542505",
  };


  /* ---------------------------------------------------------
     IMAGE BACKGROUND
  --------------------------------------------------------- */

  if (
    background?.type ===
    "image"
  ) {

    heroBackground = {

      backgroundColor:
        "#542505",

      backgroundImage:
        background.value
          ? `url("${background.value}")`
          : "none",

      backgroundPosition:
        background.position ||
        "center",

      backgroundSize:
        background.size ||
        "cover",

      backgroundRepeat:
        "no-repeat",

    };

  }


  /* ---------------------------------------------------------
     GRADIENT BACKGROUND
  --------------------------------------------------------- */

  else if (
    background?.type ===
    "gradient"
  ) {

    heroBackground = {

      background:
        background.value ||
        "linear-gradient(135deg, #542505, #AA5605)",

    };

  }


  /* ---------------------------------------------------------
     COLOR BACKGROUND
  --------------------------------------------------------- */

  else if (
    background?.type ===
    "color"
  ) {

    heroBackground = {

      backgroundColor:
        background.value ||
        "#542505",

    };

  }


  /* =========================================================
     HERO
  ========================================================= */

  return (

    <section
      className="
        hero-section
        relative
        overflow-hidden
      "
      style={
        heroBackground
      }
    >

      {/* =====================================================
          BACKGROUND OVERLAY
      ===================================================== */}

      {background?.overlay && (

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            z-[1]
          "
          style={{
            background:
              background.overlay,

            opacity:
              background.overlayOpacity ??
              0.15,
          }}
          aria-hidden="true"
        />

      )}


      {/* =====================================================
          EXISTING VIGNETTE
      ===================================================== */}

      <div
        className="
          hero-vignette
          pointer-events-none
          absolute
          inset-0
          z-[2]
        "
        aria-hidden="true"
      />


      {/* =====================================================
          HERO STAGE
      ===================================================== */}

      <div
        className="
          hero-stage
          relative
          z-[3]
        "
      >

        {/* ===================================================
            HERO SLIDER
        =================================================== */}

        <div
          className="
            hero-swiper
            relative
            z-10
          "
        >

          <HeroSlide
            slide={activeSlide}
            zodiac={zodiac}
          />


          {/* =================================================
              PAGINATION
          ================================================= */}

          <div
            className="
              hero-pagination
              absolute
              inset-x-0
              bottom-5
              z-30
              flex
              items-center
              justify-center
              gap-2
              px-4

              sm:bottom-6

              md:bottom-7

              lg:bottom-8
            "
          >

            {slides.map(
              (
                slide,
                index
              ) => {

                const isActive =
                  index ===
                  activeIndex;

                return (

                  <button
                    key={
                      slide._id ||
                      slide.id ||
                      index
                    }

                    type="button"

                    aria-label={
                      `Go to ${
                        slide.title
                      }`
                    }

                    aria-current={
                      isActive
                        ? "true"
                        : undefined
                    }

                    onClick={() =>
                      setActiveIndex(
                        index
                      )
                    }

                    className={`
                      relative
                      h-[4px]
                      cursor-pointer
                      overflow-hidden
                      rounded-full
                      transition-all
                      duration-300

                      ${
                        isActive
                          ? `
                            w-9
                            bg-[#DDA945]
                            shadow-[0_0_9px_rgba(221,169,69,0.35)]
                            sm:w-10
                          `
                          : `
                            w-5
                            bg-white/40
                            hover:bg-white/60
                            sm:w-6
                          `
                      }
                    `}
                  >

                    {isActive && (

                      <span
                        className="
                          absolute
                          inset-y-0
                          left-0
                          w-1/2
                          rounded-full
                          bg-white/25
                        "
                      />

                    )}

                  </button>

                );

              }
            )}

          </div>

        </div>

      </div>

    </section>

  );
}