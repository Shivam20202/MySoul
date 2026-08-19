import {
  useRef,
  useState,
} from "react";

import {
  uploadImage,
} from "../api/uploadApi";


export default function ImageUpload({
  type = "hero",
  value = "",
  onChange,
  label = "Upload Image",
}) {
  const inputRef = useRef(null);

  const [uploading, setUploading] =
    useState(false);

  const [error, setError] =
    useState("");


  /* =======================================================
     FILE SELECT
  ======================================================= */

  const handleFileChange = async (
    event
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    setError("");


    /* =====================================================
       FILE SIZE
    ===================================================== */

    if (
      file.size >
      10 * 1024 * 1024
    ) {
      setError(
        "Image must be smaller than 10 MB"
      );

      event.target.value = "";

      return;
    }


    /* =====================================================
       FILE TYPE
    ===================================================== */

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (
      !allowedTypes.includes(
        file.type
      )
    ) {
      setError(
        "Only JPG, PNG, WEBP and AVIF images are allowed"
      );

      event.target.value = "";

      return;
    }


    /* =====================================================
       UPLOAD
    ===================================================== */

    try {
      setUploading(true);

      const result =
        await uploadImage(
          file,
          type
        );

      if (!result?.url) {
        throw new Error(
          "Upload succeeded but no image URL was returned"
        );
      }

      onChange(
        result.url
      );

    } catch (error) {
      console.error(
        "Image upload error:",
        error
      );

      setError(
        error.message ||
        "Image upload failed"
      );

    } finally {
      setUploading(false);
    }
  };


  /* =======================================================
     OPEN FILE PICKER
  ======================================================= */

  const handleChooseImage = () => {
    if (uploading) {
      return;
    }

    inputRef.current?.click();
  };


  /* =======================================================
     REMOVE IMAGE
  ======================================================= */

  const handleRemove = () => {
    onChange("");

    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };


  return (
    <div className="space-y-3">

      {/* =================================================
          LABEL
      ================================================= */}

      <label
        className="
          block
          font-poppins
          text-sm
          font-medium
          text-[#542505]
        "
      >
        {label}
      </label>


      {/* =================================================
          PREVIEW
      ================================================= */}

      {value ? (
        <div
          className="
            overflow-hidden
            rounded-xl
            border
            border-[#C98A3D]/30
            bg-[#F9F3E9]
          "
        >

          <div
            className="
              relative
              aspect-video
              w-full
              bg-[#542505]
            "
          >
            <img
              src={value}
              alt="Uploaded preview"
              className="
                h-full
                w-full
                object-contain
              "
            />
          </div>


          <div
            className="
              flex
              items-center
              justify-between
              gap-3
              border-t
              border-[#C98A3D]/20
              p-3
            "
          >

            <p
              className="
                min-w-0
                truncate
                font-poppins
                text-xs
                text-[#8D4503]
              "
            >
              Image uploaded successfully
            </p>


            <div className="flex shrink-0 gap-2">

              {/* CHANGE */}

              <button
                type="button"
                onClick={
                  handleChooseImage
                }
                disabled={uploading}
                className="
                  rounded-md
                  border
                  border-[#C98A3D]/40
                  px-3
                  py-1.5
                  font-poppins
                  text-xs
                  font-medium
                  text-[#AA5605]
                  transition
                  hover:bg-[#F9F3E9]
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                {uploading
                  ? "Uploading..."
                  : "Change"}
              </button>


              {/* REMOVE */}

              <button
                type="button"
                onClick={
                  handleRemove
                }
                className="
                  rounded-md
                  border
                  border-red-200
                  px-3
                  py-1.5
                  font-poppins
                  text-xs
                  font-medium
                  text-red-600
                  transition
                  hover:bg-red-50
                "
              >
                Remove
              </button>

            </div>

          </div>

        </div>
      ) : (

        /* =================================================
           EMPTY UPLOAD AREA
        ================================================= */

        <button
          type="button"
          onClick={
            handleChooseImage
          }
          disabled={uploading}
          className="
            flex
            w-full
            flex-col
            items-center
            justify-center
            rounded-xl
            border
            border-dashed
            border-[#C98A3D]/50
            bg-[#F9F3E9]/60
            px-6
            py-10
            text-center
            transition
            hover:border-[#AA5605]
            hover:bg-[#F9F3E9]
            disabled:cursor-not-allowed
            disabled:opacity-60
            focus:outline-none
            focus:ring-2
            focus:ring-[#C98A3D]/40
          "
        >

          <div
            className="
              mb-3
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-[#C98A3D]/10
              text-[#AA5605]
            "
          >
            ↑
          </div>


          <span
            className="
              font-poppins
              text-sm
              font-semibold
              text-[#542505]
            "
          >
            {uploading
              ? "Uploading..."
              : "Choose image from device"}
          </span>


          <span
            className="
              mt-1
              font-poppins
              text-xs
              text-[#8D4503]/70
            "
          >
            JPG, PNG, WEBP or AVIF · Max 10 MB
          </span>

        </button>
      )}


      {/* =================================================
          HIDDEN INPUT
      ================================================= */}

      <input
        ref={inputRef}
        type="file"
        accept="
          image/jpeg,
          image/jpg,
          image/png,
          image/webp,
          image/avif
        "
        onChange={
          handleFileChange
        }
        className="hidden"
      />


      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <p
          className="
            font-poppins
            text-xs
            font-medium
            text-red-600
          "
        >
          {error}
        </p>
      )}

    </div>
  );
}