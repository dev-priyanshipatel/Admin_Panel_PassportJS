const isAuthenticate = (req, res, next) => {

    console.log('cookies----', req.cookies);
    const {userId} = req.cookies;
    if(!userId){
        return res.redirect('/auth/login');
    }
    next();

}

const isLoggedin = (req, res, next) => {
    const { userId } = req.cookies;
    if(userId){
        return res.redirect('/page/dashboard');
    }
    next();
}

module.exports = { isAuthenticate, isLoggedin };