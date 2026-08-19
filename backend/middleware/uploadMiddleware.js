import multer from "multer";
import path from "path";
import fs from "fs";


/* =========================================================
   UPLOAD DIRECTORIES
========================================================= */

const heroUploadDir = path.join(
  process.cwd(),
  "uploads",
  "hero"
);

const heroBackgroundUploadDir = path.join(
  process.cwd(),
  "uploads",
  "hero-background"
);

const zodiacUploadDir = path.join(
  process.cwd(),
  "uploads",
  "zodiac"
);


/* =========================================================
   CREATE DIRECTORIES
========================================================= */

const uploadDirectories = [
  heroUploadDir,
  heroBackgroundUploadDir,
  zodiacUploadDir,
];


uploadDirectories.forEach(
  (directory) => {
    if (!fs.existsSync(directory)) {
      fs.mkdirSync(directory, {
        recursive: true,
      });
    }
  }
);


/* =========================================================
   STORAGE
========================================================= */

const storage = multer.diskStorage({

  /* -------------------------------------------------------
     DESTINATION
  ------------------------------------------------------- */

  destination: (
    req,
    file,
    cb
  ) => {

    const uploadType =
      req.params.type;


    /* =====================================================
       ZODIAC
    ===================================================== */

    if (
      uploadType === "zodiac"
    ) {
      cb(
        null,
        zodiacUploadDir
      );

      return;
    }


    /* =====================================================
       HERO BACKGROUND
    ===================================================== */

    if (
      uploadType ===
      "hero-background"
    ) {
      cb(
        null,
        heroBackgroundUploadDir
      );

      return;
    }


    /* =====================================================
       HERO CHARACTER / REPORT
    ===================================================== */

    if (
      uploadType === "hero"
    ) {
      cb(
        null,
        heroUploadDir
      );

      return;
    }


    /* =====================================================
       INVALID TYPE
    ===================================================== */

    cb(
      new Error(
        `Invalid upload type: ${uploadType}`
      )
    );
  },


  /* -------------------------------------------------------
     FILENAME
  ------------------------------------------------------- */

  filename: (
    req,
    file,
    cb
  ) => {

    const extension =
      path.extname(
        file.originalname
      );


    const baseName =
      path
        .basename(
          file.originalname,
          extension
        )
        .replace(
          /[^a-zA-Z0-9-_]/g,
          "-"
        )
        .replace(
          /-+/g,
          "-"
        )
        .toLowerCase();


    const uniqueName =
      `${baseName}-${Date.now()}${extension}`;


    cb(
      null,
      uniqueName
    );
  },
});


/* =========================================================
   FILE FILTER
========================================================= */

const fileFilter = (
  req,
  file,
  cb
) => {

  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/avif",
  ];


  if (
    allowedTypes.includes(
      file.mimetype
    )
  ) {

    cb(
      null,
      true
    );

    return;
  }


  cb(
    new Error(
      "Only JPG, JPEG, PNG, WEBP and AVIF images are allowed"
    ),
    false
  );
};


/* =========================================================
   MULTER INSTANCE
========================================================= */

const upload = multer({

  storage,

  fileFilter,

  limits: {
    fileSize:
      10 * 1024 * 1024,
  },

});


export default upload;