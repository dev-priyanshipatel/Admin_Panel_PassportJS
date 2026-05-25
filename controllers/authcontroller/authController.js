const passport = require("passport");
const bcrypt = require("bcrypt");
const User = require("../../models/user/userModel");
const signupController = (req, res) => {
  res.render("auth-signup");
};

const signupUserController = async (req, res) => {
  try {
    let hashPassword = await bcrypt.hash(req.body.password, 12);

    const user = await User.create({ ...req.body, password: hashPassword });
    console.log("User____", user);
    res.redirect("/auth/login");
  } catch (error) {
    console.log(error, "duplicate error");
    res.redirect("/auth/signup");
  }
};

const loginController = (req, res) => {
  res.render("auth-login");
};

const loginUserController = (req, res, next) => {
  passport.authenticate(
    "local",

    (err, user, info) => {
      if (err) {
        return next(err);
      }

      if (!user) {
        return res.render("auth-login", {
          error: info.message,
        });
      }

      req.login(user, (err) => {
        if (err) {
          return next(err);
        }

        return res.redirect("/page/dashboard");
      });
    },
  )(req, res, next);
};

const logoutController = (req, res) => {
  req.logout((err) => {
    if (err) {
      console.log(err);
    }

    req.session.destroy(() => {
      res.redirect("/auth/login");
    });
  });
};

const changePasswordPage = (req, res) => {
  res.render("change-password");
};

const changePasswordController = async (req, res) => {
  try {
   const userId = req.user._id;
    const { oldpass, newpass, cpass } = req.body;

    const user = await User.findById(userId);

    const isMatch = await bcrypt.compare(oldpass, user.password);

    if (!isMatch) {
      console.log("Current password does not match...");
      return res.redirect("/auth/change-password");
    }

    if (newpass !== cpass) {
      console.log("password does not match...");
      return res.redirect("/auth/change-password");
    }

    const hashPassword = await bcrypt.hash(newpass, 12);

    await User.findByIdAndUpdate(userId, { password: hashPassword });

    res.redirect("/auth/login");
  } catch (error) {
    console.log(error);
    res.redirect("/auth/change-password");
  }
};

module.exports = {
  signupController,
  signupUserController,
  loginController,
  loginUserController,
  logoutController,
  changePasswordPage,
  changePasswordController,
};
