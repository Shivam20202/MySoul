import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  useAdminAuth,
} from "../context/AdminAuthContext";


/* =========================================================
   PROTECTED ADMIN ROUTE
========================================================= */

export default function ProtectedAdminRoute() {

  const {
    isAuthenticated,
    loading,
  } = useAdminAuth();

  const location =
    useLocation();


  /* =======================================================
     AUTH CHECK
  ======================================================= */

  if (loading) {

    return (
      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-[#F9F3E9]
        "
      >

        <div
          className="
            flex
            flex-col
            items-center
            gap-3
          "
        >

          <div
            className="
              h-8
              w-8
              animate-spin
              rounded-full
              border-2
              border-[#C98A3D]/30
              border-t-[#AA5605]
            "
          />

          <p
            className="
              font-poppins
              text-sm
              text-[#8D4503]
            "
          >
            Checking authentication...
          </p>

        </div>

      </div>
    );

  }


  /* =======================================================
     NOT AUTHENTICATED
  ======================================================= */

  if (!isAuthenticated) {

    return (
      <Navigate
        to="/admin/login"
        replace
        state={{
          from: location,
        }}
      />
    );

  }


  /* =======================================================
     AUTHENTICATED
  ======================================================= */

  return <Outlet />;
}