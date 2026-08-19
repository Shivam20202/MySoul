const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";


/* =========================================================
   UPLOAD IMAGE
========================================================= */

export const uploadImage = async (
  file,
  type
) => {

  if (!file) {
    throw new Error(
      "Please select an image"
    );
  }


  if (!type) {
    throw new Error(
      "Image upload type is required"
    );
  }


  const formData =
    new FormData();


  formData.append(
    "image",
    file
  );


  const uploadUrl =
    `${API_BASE_URL}/api/uploads/${type}`;


  console.log(
    "Uploading image to:",
    uploadUrl
  );


  const response =
    await fetch(
      uploadUrl,
      {
        method: "POST",

        credentials: "include",

        body: formData,
      }
    );


  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.message ||
      "Image upload failed"
    );
  }


  if (!data.success) {

    throw new Error(
      data.message ||
      "Image upload failed"
    );
  }


  if (!data.data?.url) {

    throw new Error(
      "Upload succeeded but no image URL was returned"
    );
  }


  return data.data;
};