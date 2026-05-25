const express = require('express');
const {changePasswordPage,changePasswordController, signupController, signupUserController,loginController, loginUserController,logoutController} = require('../../controllers/authcontroller/authController')
const { isAuthenticate } = require('../../middleware/auth/authMiddleware');
const route = express.Router();


route.get('/signup', signupController);
route.post('/signupUser', signupUserController);

route.get('/login', loginController);
route.post('/loginUser', loginUserController);

route.get('/logout', logoutController);

route.get("/change-password", isAuthenticate, changePasswordPage);
route.post("/change-password", isAuthenticate, changePasswordController);

module.exports = route;