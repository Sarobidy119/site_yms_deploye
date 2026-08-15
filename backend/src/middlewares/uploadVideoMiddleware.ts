import multer from "multer";

const storage = multer.memoryStorage();

const videoFileFilter = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  console.log("Type MIME détecté :", file.mimetype); // AJOUT temporaire pour debug
  const allowedTypes = ["video/mp4", "video/quicktime", "video/x-msvideo", "video/webm", "video/x-matroska"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Format vidéo non supporté (${file.mimetype}). Utilisez MP4, MOV, AVI ou WEBM.`));
  }
};

export const uploadVideo = multer({
  storage,
  fileFilter: videoFileFilter,
  limits: { fileSize: 100 * 1024 * 1024 },
});