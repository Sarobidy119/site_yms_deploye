import multer from "multer";

/**
 * Stocke temporairement le fichier en mémoire (buffer),
 * pour que Sharp puisse le traiter avant de l'écrire sur disque.
 */
const storage = multer.memoryStorage();

const imageFileFilter = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Format d'image non supporté. Utilisez JPG, JPEG, PNG ou WebP."));
  }
};

export const uploadImage = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 Mo max
});