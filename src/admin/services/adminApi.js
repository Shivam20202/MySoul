const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

/* =========================================================
   GET ADMIN OVERVIEW
========================================================= */

export const getAdminOverview = async () => {
  const response = await fetch(
    `${API_BASE_URL}/api/hero-slides`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        "Failed to load admin overview"
    );
  }

  return data;
};