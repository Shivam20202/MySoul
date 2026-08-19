const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";


/* =========================================================
   GET ALL HERO SLIDES — ADMIN
========================================================= */

export async function getHeroSlides() {
  const response = await fetch(
    `${API_URL}/api/hero-slides/admin`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const result = await response.json();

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
   GET SINGLE HERO SLIDE
========================================================= */

export async function getHeroSlide(id) {
  const response = await fetch(
    `${API_URL}/api/hero-slides/${id}`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to fetch hero slide"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to fetch hero slide"
    );
  }

  return result.data;
}


/* =========================================================
   CREATE HERO SLIDE
========================================================= */

export async function createHeroSlide(
  data
) {
  const response = await fetch(
    `${API_URL}/api/hero-slides`,
    {
      method: "POST",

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
        "Failed to create hero slide"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to create hero slide"
    );
  }

  return result.data;
}


/* =========================================================
   UPDATE HERO SLIDE
========================================================= */

export async function updateHeroSlide(
  id,
  data
) {
  const response = await fetch(
    `${API_URL}/api/hero-slides/${id}`,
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
        "Failed to update hero slide"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to update hero slide"
    );
  }

  return result.data;
}


/* =========================================================
   DELETE HERO SLIDE
========================================================= */

export async function deleteHeroSlide(
  id
) {
  const response = await fetch(
    `${API_URL}/api/hero-slides/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to delete hero slide"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to delete hero slide"
    );
  }

  return result;
}


/* =========================================================
   TOGGLE HERO STATUS
========================================================= */

export async function toggleHeroSlideStatus(
  id
) {
  const response = await fetch(
    `${API_URL}/api/hero-slides/${id}/status`,
    {
      method: "PATCH",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to update hero status"
    );
  }

  if (!result.success) {
    throw new Error(
      result.message ||
        "Failed to update hero status"
    );
  }

  return result.data;
}

