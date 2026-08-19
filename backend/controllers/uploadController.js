/* =========================================================
   UPLOAD IMAGE
   POST /api/uploads/:type
========================================================= */

export const uploadImage = async (
  req,
  res
) => {
  try {
    /* =====================================================
       CHECK FILE
    ===================================================== */

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }


    /* =====================================================
       GET UPLOAD TYPE
    ===================================================== */

    const type = req.params.type;


    /* =====================================================
       ALLOWED UPLOAD TYPES

       hero            → Hero character/report images
       hero-background → Global hero background
       zodiac          → Zodiac wheel
    ===================================================== */

    const allowedTypes = [
      "hero",
      "hero-background",
      "zodiac",
    ];


    if (!allowedTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: `Invalid upload type: ${type}`,
      });
    }


    /* =====================================================
       IMAGE URL
    ===================================================== */

    const imageUrl =
      `${req.protocol}://${req.get(
        "host"
      )}/uploads/${type}/${req.file.filename}`;


    /* =====================================================
       SUCCESS
    ===================================================== */

    return res.status(201).json({
      success: true,

      message:
        "Image uploaded successfully",

      data: {
        url: imageUrl,

        filename:
          req.file.filename,

        originalName:
          req.file.originalname,

        size:
          req.file.size,

        mimetype:
          req.file.mimetype,

        type,
      },
    });

  } catch (error) {

    console.error(
      "Image upload error:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        error.message ||
        "Image upload failed",
    });
  }
};