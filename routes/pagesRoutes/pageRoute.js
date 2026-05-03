const express = require("express");
const {dashboardController,profileController, avatarUploadController, editProfilePage, editProfileController} = require("../../controllers/page/pageController");
const { isAuthenticate } = require("../../middleware/auth/authMiddleware");
const upload = require('../../middleware/multer/multer');

const pageRoutes = express.Router();

pageRoutes.get("/dashboard", isAuthenticate, dashboardController);
pageRoutes.get("/profile", isAuthenticate, profileController);
pageRoutes.post("/profile/avatar", upload.single('avatar'),  avatarUploadController);
pageRoutes.get("/edit-profile",isAuthenticate, editProfilePage);
pageRoutes.post('/edit-profile',isAuthenticate, editProfileController)
module.exports = pageRoutes;
