import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  useAdminAuth,
} from "../context/AdminAuthContext";


export default function AdminHeader() {

  const {
    admin,
    logout,
  } = useAdminAuth();

  const navigate = useNavigate();


  const [open, setOpen] =
    useState(false);


  const [loggingOut, setLoggingOut] =
    useState(false);


  /* =======================================================
     LOGOUT
  ======================================================= */

  const handleLogout = async () => {

    /*
     * Prevent double click.
     */
    if (loggingOut) {
      return;
    }


    setLoggingOut(true);

    setOpen(false);


    try {

      await logout();

      navigate(
        "/admin/login",
        { replace: true }
      );

    } catch (error) {

      console.error(
        "Logout error:",
        error
      );

    } finally {

      setLoggingOut(false);

    }

  };


  return (
    <header
      className="
        sticky
        top-0
        z-40
        flex
        h-[72px]
        items-center
        justify-between
        border-b
        border-[#8D4503]/10
        bg-[#F9F3E9]/95
        px-5
        backdrop-blur-md

        sm:px-6
        lg:px-8
      "
    >

      {/* =================================================
          LEFT
      ================================================= */}

      <div>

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
          MySoul Administration
        </p>


        <h1
          className="
            mt-0.5
            font-playfair
            text-xl
            font-medium
            text-[#542505]
          "
        >
          Dashboard
        </h1>

      </div>


      {/* =================================================
          RIGHT
      ================================================= */}

      <div className="relative">

        <button
          type="button"
          disabled={loggingOut}
          onClick={() =>
            setOpen(
              (current) =>
                !current
            )
          }
          className="
            flex
            items-center
            gap-3
            rounded-md
            px-2
            py-2
            transition
            hover:bg-[#AA5605]/5
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >

          {/* AVATAR */}

          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-[#AA5605]
              font-playfair
              text-sm
              text-white
            "
          >
            {admin?.name
              ? admin.name
                  .charAt(0)
                  .toUpperCase()
              : "A"}
          </div>


          {/* NAME */}

          <div
            className="
              hidden
              text-left
              sm:block
            "
          >

            <p
              className="
                font-poppins
                text-xs
                font-semibold
                text-[#542505]
              "
            >
              {admin?.name ||
                "Administrator"}
            </p>


            <p
              className="
                font-poppins
                text-[9px]
                text-[#542505]/45
              "
            >
              {admin?.role ||
                "Admin"}
            </p>

          </div>


          {/* ARROW */}

          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className={`
              text-[#8D4503]/60
              transition-transform
              ${
                open
                  ? "rotate-180"
                  : ""
              }
            `}
          >

            <path
              d="m6 9 6 6 6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

          </svg>

        </button>


        {/* =================================================
            DROPDOWN
        ================================================= */}

        {open && (

          <div
            className="
              absolute
              right-0
              top-[calc(100%+8px)]
              w-56
              border
              border-[#8D4503]/10
              bg-white
              p-2
              shadow-[0_15px_40px_rgba(84,37,5,0.12)]
            "
          >

            <div
              className="
                border-b
                border-[#8D4503]/10
                px-3
                py-3
              "
            >

              <p
                className="
                  font-poppins
                  text-xs
                  font-semibold
                  text-[#542505]
                "
              >
                {admin?.name ||
                  "Administrator"}
              </p>


              <p
                className="
                  mt-1
                  truncate
                  font-poppins
                  text-[10px]
                  text-[#542505]/45
                "
              >
                {admin?.email ||
                  ""}
              </p>

            </div>


            {/* LOGOUT */}

            <button
              type="button"
              disabled={loggingOut}
              onClick={
                handleLogout
              }
              className="
                mt-1
                flex
                w-full
                items-center
                px-3
                py-2.5
                text-left
                font-poppins
                text-xs
                font-medium
                text-[#AA5605]
                transition
                hover:bg-[#AA5605]/5
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >

              {loggingOut
                ? "Signing out..."
                : "Sign out"}

            </button>

          </div>

        )}

      </div>

    </header>
  );
}