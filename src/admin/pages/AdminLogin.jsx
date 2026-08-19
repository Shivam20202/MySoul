import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";

export default function AdminLogin() {
  const {
    login,
    isAuthenticated,
    loading,
  } = useAdminAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [touched, setTouched] =
    useState({
      email: false,
      password: false,
    });


  /* =======================================================
     REDIRECT IF ALREADY LOGGED IN
  ======================================================= */

  useEffect(() => {
    if (!loading && isAuthenticated) {
      const from =
        location.state?.from?.pathname ||
        "/admin";

      navigate(from, {
        replace: true,
      });
    }
  }, [
    loading,
    isAuthenticated,
    navigate,
    location.state,
  ]);


  /* =======================================================
     SUBMIT
  ======================================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setSubmitting(true);

      await login(
        email.trim(),
        password
      );

      const from =
        location.state?.from?.pathname ||
        "/admin";

      navigate(from, {
        replace: true,
      });
    } catch (error) {
      setError(
        error.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };


  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F3E9]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C98A3D]/30 border-t-[#AA5605]" />
      </div>
    );
  }


  /* =======================================================
     ALREADY AUTHENTICATED
  ======================================================= */

  if (isAuthenticated) {
    return (
      <Navigate
        to="/admin"
        replace
      />
    );
  }


  return (
    <main className="min-h-screen bg-[#F9F3E9]">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">

        {/* =================================================
            BRAND PANEL
        ================================================= */}

        <section
          className="
            relative
            hidden
            overflow-hidden
            bg-[#542505]
            lg:flex
            lg:min-h-screen
            lg:flex-col
            lg:justify-between
            lg:p-12
            xl:p-16
          "
        >
          {/* subtle background geometry */}

          <div
            className="
              pointer-events-none
              absolute
              -right-40
              -top-40
              h-[620px]
              w-[620px]
              rounded-full
              border
              border-[#C98A3D]/20
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-[380px]
              w-[380px]
              rounded-full
              border
              border-[#C98A3D]/15
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              bottom-[-180px]
              left-[-180px]
              h-[480px]
              w-[480px]
              rounded-full
              border
              border-[#C98A3D]/10
            "
          />

          {/* Logo */}

          <div className="relative z-10">
            <div className="font-playfair text-3xl text-[#F9F3E9]">
              MySoul
            </div>

            <div className="mt-1 font-poppins text-[9px] uppercase tracking-[0.28em] text-[#C98A3D]">
              Wisdom · Spirituality · Transformation
            </div>
          </div>


          {/* Main message */}

          <div className="relative z-10 max-w-xl">
            <p className="mb-5 font-poppins text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C98A3D]">
              MySoul Administration
            </p>

            <h1 className="font-playfair text-5xl font-medium leading-[1.05] tracking-[-0.025em] text-[#F9F3E9] xl:text-6xl">
              Shape the experience behind the journey.
            </h1>

            <p className="mt-6 max-w-md font-poppins text-sm leading-7 text-[#F9F3E9]/65">
              Manage your hero experience, content,
              visual settings and digital presence
              from one central workspace.
            </p>
          </div>


          {/* Footer */}

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="font-poppins text-[10px] uppercase tracking-[0.18em] text-white/40">
              Private workspace
            </span>

            <span className="font-poppins text-[10px] text-white/40">
              MySoul Admin
            </span>
          </div>
        </section>


        {/* =================================================
            LOGIN PANEL
        ================================================= */}

        <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-10 lg:px-14 xl:px-20">
          <div className="w-full max-w-[440px]">

            {/* Mobile brand */}

            <div className="mb-12 lg:hidden">
              <div className="font-playfair text-3xl text-[#542505]">
                MySoul
              </div>

              <div className="mt-1 font-poppins text-[9px] uppercase tracking-[0.24em] text-[#AA5605]">
                Administration
              </div>
            </div>


            {/* Heading */}

            <div className="mb-9">
              <p className="mb-3 font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AA5605]">
                Welcome back
              </p>

              <h2 className="font-playfair text-4xl font-medium tracking-[-0.02em] text-[#542505] sm:text-5xl">
                Sign in to MySoul
              </h2>

              <p className="mt-4 max-w-sm font-poppins text-sm leading-6 text-[#542505]/55">
                Access your administration workspace
                and manage your MySoul experience.
              </p>
            </div>


            {/* Error */}

            {error && (
              <div
                role="alert"
                className="
                  mb-6
                  border
                  border-red-200
                  bg-red-50
                  px-4
                  py-3
                  font-poppins
                  text-xs
                  leading-5
                  text-red-700
                "
              >
                {error}
              </div>
            )}


            {/* Form */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
            >

              {/* Email */}

              <div>
                <label
                  htmlFor="admin-email"
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Email address
                </label>

                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(
                      event.target.value
                    );
                    setError("");
                  }}
                  onBlur={() =>
                    setTouched((current) => ({
                      ...current,
                      email: true,
                    }))
                  }
                  placeholder="admin@mysoul.com"
                  className="
                    h-12
                    w-full
                    border
                    border-[#8D4503]/20
                    bg-white
                    px-4
                    font-poppins
                    text-sm
                    text-[#542505]
                    outline-none
                    transition
                    placeholder:text-[#542505]/30
                    focus:border-[#AA5605]
                    focus:ring-2
                    focus:ring-[#AA5605]/10
                  "
                />
              </div>


              {/* Password */}

              <div>
                <label
                  htmlFor="admin-password"
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="admin-password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(
                        event.target.value
                      );
                      setError("");
                    }}
                    onBlur={() =>
                      setTouched((current) => ({
                        ...current,
                        password: true,
                      }))
                    }
                    placeholder="Enter your password"
                    className="
                      h-12
                      w-full
                      border
                      border-[#8D4503]/20
                      bg-white
                      px-4
                      pr-20
                      font-poppins
                      text-sm
                      text-[#542505]
                      outline-none
                      transition
                      placeholder:text-[#542505]/30
                      focus:border-[#AA5605]
                      focus:ring-2
                      focus:ring-[#AA5605]/10
                    "
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (current) => !current
                      )
                    }
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      px-2
                      py-1
                      font-poppins
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-wider
                      text-[#AA5605]
                      hover:text-[#8D4503]
                    "
                  >
                    {showPassword
                      ? "Hide"
                      : "Show"}
                  </button>
                </div>
              </div>


              {/* Submit */}

              <button
                type="submit"
                disabled={submitting}
                className="
                  group
                  relative
                  flex
                  h-12
                  w-full
                  items-center
                  justify-center
                  overflow-hidden
                  bg-[#AA5605]
                  px-6
                  font-poppins
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.12em]
                  text-white
                  transition
                  duration-300
                  hover:bg-[#8D4503]
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#AA5605]/30
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {submitting ? (
                  <span className="flex items-center gap-3">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in
                  </span>
                ) : (
                  "Sign in"
                )}
              </button>
            </form>


            {/* Security note */}

            <div className="mt-8 border-t border-[#8D4503]/10 pt-5">
              <p className="font-poppins text-[10px] leading-5 text-[#542505]/40">
                This is a private administration area.
                Authorized access only.
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}