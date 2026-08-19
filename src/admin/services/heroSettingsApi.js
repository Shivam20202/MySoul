const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

/* =========================================================
   GET HERO SETTINGS
   PUBLIC / ADMIN
========================================================= */

export async function getHeroSettings() {
  const response = await fetch(
    `${API_URL}/api/hero-settings`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to fetch hero settings"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to fetch hero settings"
    );
  }

  return result.data;
}


/* =========================================================
   UPDATE HERO SETTINGS
   ADMIN ONLY
========================================================= */

export async function updateHeroSettings(
  data
) {
  const response = await fetch(
    `${API_URL}/api/hero-settings`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      credentials: "include",

      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to update hero settings"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to update hero settings"
    );
  }

  return result.data;
}