import { Router } from "express";
import { uploadImageMedia, uploadVideoMedia, getAllMedia, deleteMedia } from "../controllers/mediaController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { uploadImage } from "../middlewares/uploadMiddleware";
import { uploadVideo } from "../middlewares/uploadVideoMiddleware";
import { addYoutubeMedia } from "../controllers/mediaController";  // AJOUT

export const mediaRoutes = Router();

mediaRoutes.use(authMiddleware);

mediaRoutes.get("/", getAllMedia);
mediaRoutes.post("/upload-image", uploadImage.single("image"), uploadImageMedia);
mediaRoutes.post("/upload-video", uploadVideo.single("video"), uploadVideoMedia); // AJOUT
mediaRoutes.delete("/:id", deleteMedia);
mediaRoutes.post("/add-youtube", addYoutubeMedia); 