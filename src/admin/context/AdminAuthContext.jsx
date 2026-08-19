import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  useLocation,
} from "react-router-dom";

import {
  loginAdmin,
  getCurrentAdmin,
  logoutAdmin,
} from "../services/authApi";


/* =========================================================
   CONTEXT
========================================================= */

const AdminAuthContext =
  createContext(null);


/* =========================================================
   PROVIDER
========================================================= */

export function AdminAuthProvider({
  children,
}) {

  const [admin, setAdmin] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const location =
    useLocation();


  /* =======================================================
     CHECK AUTHENTICATION
  ======================================================= */

  const checkAuth = async () => {

    try {

      setLoading(true);

      const response =
        await getCurrentAdmin();


      if (
        response?.success &&
        response?.admin
      ) {

        setAdmin(
          response.admin
        );

      } else {

        setAdmin(null);

      }

    } catch (error) {

      console.error(
        "Authentication check error:",
        error
      );

      setAdmin(null);

    } finally {

      setLoading(false);

    }
  };


  /* =======================================================
     AUTH CHECK
  ======================================================= */

  useEffect(() => {

    /*
     * IMPORTANT:
     *
     * Do not call /api/auth/me
     * on the admin login page.
     *
     * This prevents the expected
     * 401 Unauthorized request
     * from appearing when the user
     * is simply logged out.
     */

    if (
      location.pathname ===
      "/admin/login"
    ) {

      setAdmin(null);

      setLoading(false);

      return;

    }


    /*
     * Protected admin pages
     * still perform authentication.
     */

    checkAuth();

  }, [
    location.pathname,
  ]);


  /* =======================================================
     LOGIN
  ======================================================= */

  const login = async (
    email,
    password
  ) => {

    const response =
      await loginAdmin(
        email,
        password
      );


    if (
      response?.success &&
      response?.admin
    ) {

      setAdmin(
        response.admin
      );

    }


    return response;
  };


  /* =======================================================
     LOGOUT
  ======================================================= */

  const logout = async () => {

    try {

      await logoutAdmin();

    } finally {

      /*
       * Always clear frontend
       * authentication state.
       */

      setAdmin(null);

    }
  };


  /* =======================================================
     AUTH STATE
  ======================================================= */

  const value = {

    admin,

    loading,

    isAuthenticated:
      Boolean(admin),

    login,

    logout,

    checkAuth,

  };


  return (
    <AdminAuthContext.Provider
      value={value}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}


/* =========================================================
   CUSTOM HOOK
========================================================= */

export function useAdminAuth() {

  const context =
    useContext(
      AdminAuthContext
    );


  if (!context) {

    throw new Error(
      "useAdminAuth must be used inside AdminAuthProvider"
    );

  }


  return context;
}