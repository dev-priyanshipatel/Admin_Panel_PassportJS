const fs = require('fs');
const path = require('path');
const User = require('../../models/user/userModel')
const dashboardController = (req, res) => {
    res.render('dashboard')
}

const profileController = async(req, res) => {
    try {
        const { userId } = req.cookies;
        const user = await User.findById(userId); 
        res.render("profile", {user});
    } catch (error) {
        console.log(error);
        res.redirect("/auth/login");
    }
    
}

const avatarUploadController = async (req, res) => {
    try {
        console.log("Req.File---", req.file);
        const { userId } = req.cookies;

        const existingUser = await User.findById(userId);

        if(existingUser.avatar){
            const oldPath = path.join(__dirname, '../../public', existingUser.avatar);

            if(fs.existsSync(oldPath)){
                fs.unlinkSync(oldPath);
                console.log("Old Avatar has been deleted...");
            }
        }

        const newAvatarPath = "/uploads/" + req.file.filename;

        await User.findByIdAndUpdate(userId, { avatar: newAvatarPath });
        res.redirect("/page/profile");
    } catch (error) {
        console.log(error);
    }
}

const editProfilePage = async (req, res) => {
    try {
        const { userId } = req.cookies;
        const user = await User.findById(userId);

        res.render("edit-profile", { user });
    } catch (error) {
        console.log(error);
        res.redirect("/page/profile");
    }
}

const editProfileController = async (req, res) => {
    try {
        const { userId } = req.cookies;
        await User.findByIdAndUpdate(userId, {
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            phone: req.body.phone,
            country: req.body.country,
            city: req.body.city,
            postalcode: req.body.postalcode
        })

        res.redirect('/page/profile')
    } catch (error) {
        console.log(error);
    }
}

module.exports = { dashboardController, profileController, avatarUploadController, editProfilePage, editProfileController };