const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";


/* =========================================================
   ADMIN LOGIN
========================================================= */

export const loginAdmin = async (
  email,
  password
) => {

  const response =
    await fetch(
      `${API_BASE_URL}/api/auth/login`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          email,
          password,
        }),
      }
    );


  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.message ||
      "Unable to login"
    );

  }


  return data;
};


/* =========================================================
   GET CURRENT ADMIN
========================================================= */

export const getCurrentAdmin =
  async () => {

    const response =
      await fetch(
        `${API_BASE_URL}/api/auth/me`,
        {
          method: "GET",

          credentials: "include",
        }
      );


    /*
     * IMPORTANT:
     *
     * 401 is NOT a fatal error.
     *
     * It simply means there is no
     * authenticated admin session.
     */
    if (response.status === 401) {

      return {
        success: false,

        authenticated: false,

        admin: null,
      };

    }


    const data =
      await response.json();


    if (!response.ok) {

      throw new Error(
        data.message ||
        "Authentication failed"
      );

    }


    return data;
  };


/* =========================================================
   LOGOUT ADMIN
========================================================= */

export const logoutAdmin =
  async () => {

    const response =
      await fetch(
        `${API_BASE_URL}/api/auth/logout`,
        {
          method: "POST",

          credentials: "include",
        }
      );


    /*
     * IMPORTANT:
     *
     * If the session has already expired,
     * logout is still considered successful
     * from the frontend's perspective.
     */
    if (response.status === 401) {

      return {
        success: true,

        alreadyLoggedOut: true,
      };

    }


    const data =
      await response.json();


    if (!response.ok) {

      throw new Error(
        data.message ||
        "Unable to logout"
      );

    }


    return data;
  };