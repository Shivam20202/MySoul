const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";


/* =========================================================
   GET PUBLIC HERO SLIDES
========================================================= */

export async function getHeroSlides() {
  const response = await fetch(
    `${API_URL}/api/hero-slides`,
    {
      method: "GET",
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to fetch hero slides"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to fetch hero slides"
    );
  }

  return result.data || [];
}


/* =========================================================
   GET PUBLIC HERO SETTINGS
========================================================= */

export async function getHeroSettings() {
  const response = await fetch(
    `${API_URL}/api/hero-settings`,
    {
      method: "GET",
    }
  );

  const result =
    await response.json();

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

  return result.data || null;
}