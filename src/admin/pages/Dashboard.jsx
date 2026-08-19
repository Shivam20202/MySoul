import {
  useEffect,
  useState,
} from "react";

import StatCard from "../components/StatCard";
import HeroPreview from "../components/HeroPreview";

import {
  getHeroSlides,
} from "../services/heroApi";

import {
  useAdminAuth,
} from "../context/AdminAuthContext";


export default function Dashboard() {

  /* =======================================================
     AUTH
  ======================================================= */

  const {
    admin,
    loading: authLoading,
  } = useAdminAuth();


  /* =======================================================
     STATE
  ======================================================= */

  const [slides, setSlides] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  /* =======================================================
     LOAD HERO SLIDES
  ======================================================= */

  useEffect(() => {

    /*
     * Authentication is still being checked.
     *
     * Do not call the protected hero API yet.
     */
    if (authLoading) {
      return;
    }


    /*
     * Admin is no longer authenticated.
     *
     * Do not call:
     *
     * GET /api/hero-slides/admin
     *
     * This is important after logout.
     */
    if (!admin) {

      setSlides([]);

      setError("");

      setLoading(false);

      return;
    }


    /* =====================================================
       LOAD DATA
    ===================================================== */

    const loadSlides = async () => {

      try {

        setLoading(true);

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

        console.error(
          "Dashboard hero error:",
          error
        );


        /*
         * If authentication has disappeared while
         * this request was running, don't show a
         * permanent Dashboard error.
         */
        if (
          error?.message ===
          "Authentication required"
        ) {

          setSlides([]);

          setError("");

          return;
        }


        setError(
          error?.message ||
          "Unable to load hero data"
        );

      } finally {

        setLoading(false);

      }

    };


    loadSlides();

  }, [
    admin,
    authLoading,
  ]);


  /* =======================================================
     ACTIVE SLIDES
  ======================================================= */

  const activeSlides =
    slides.filter(
      (slide) =>
        slide.active
    );


  /* =======================================================
     CURRENT SLIDE
  ======================================================= */

  const currentSlide =
    activeSlides[0] ||
    slides[0] ||
    null;


  /* =======================================================
     AUTH LOADING
  ======================================================= */

  if (authLoading) {

    return (
      <div
        className="
          flex
          min-h-[400px]
          items-center
          justify-center
        "
      >

        <div
          className="
            h-7
            w-7
            animate-spin
            rounded-full
            border-2
            border-[#C98A3D]/30
            border-t-[#AA5605]
          "
        />

      </div>
    );

  }


  /* =======================================================
     DASHBOARD
  ======================================================= */

  return (
    <div className="mx-auto max-w-[1500px]">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-8">

        <p
          className="
            font-poppins
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.2em]
            text-[#AA5605]
          "
        >
          Overview
        </p>


        <h2
          className="
            mt-2
            font-playfair
            text-3xl
            font-medium
            text-[#542505]

            sm:text-4xl
          "
        >
          Welcome to MySoul
        </h2>


        <p
          className="
            mt-2
            max-w-xl
            font-poppins
            text-sm
            leading-6
            text-[#542505]/50
          "
        >
          Manage the visual experience of your
          MySoul website from one workspace.
        </p>

      </div>


      {/* =================================================
          ERROR
      ================================================= */}

      {error && (

        <div
          className="
            mb-6
            border
            border-red-200
            bg-red-50
            px-4
            py-3
            font-poppins
            text-xs
            text-red-700
          "
        >
          {error}
        </div>

      )}


      {/* =================================================
          STATS
      ================================================= */}

      <div
        className="
          grid
          gap-4

          sm:grid-cols-2

          xl:grid-cols-4
        "
      >

        <StatCard
          label="Hero Slides"
          value={
            loading
              ? "—"
              : slides.length
          }
          description="Total configured hero banners"
        />


        <StatCard
          label="Active Slides"
          value={
            loading
              ? "—"
              : activeSlides.length
          }
          description="Currently available on website"
        />


        <StatCard
          label="Inactive Slides"
          value={
            loading
              ? "—"
              : slides.length -
                activeSlides.length
          }
          description="Hidden hero banners"
        />


        <StatCard
          label="Workspace"
          value="Live"
          description="Connected to MongoDB"
        />

      </div>


      {/* =================================================
          HERO PREVIEW
      ================================================= */}

      <section className="mt-8">

        <div
          className="
            mb-4
            flex
            flex-col
            justify-between
            gap-3

            sm:flex-row
            sm:items-end
          "
        >

          <div>

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Current experience
            </p>


            <h3
              className="
                mt-1
                font-playfair
                text-2xl
                text-[#542505]
              "
            >
              Hero Preview
            </h3>

          </div>


          <a
            href="/admin/hero"
            className="
              font-poppins
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.12em]
              text-[#AA5605]
              hover:text-[#8D4503]
            "
          >
            Manage banners →
          </a>

        </div>


        <HeroPreview
          slide={currentSlide}
        />

      </section>

    </div>
  );
}