const express = require('express');
const {changePasswordPage,changePasswordController, signupController, signupUserController,loginController, loginUserController,logoutController} = require('../../controllers/authcontroller/authController')
const { isLoggedin } = require('../../middleware/auth/authMiddleware')
const route = express.Router();


route.get('/signup',isLoggedin, signupController);
route.post('/signupUser', signupUserController);
route.get('/login',isLoggedin, loginController);
route.post('/loginUser', loginUserController);
route.get('/logout', logoutController);
route.get('/change-password', changePasswordPage);
route.post('/change-password', changePasswordController);

module.exports = route;