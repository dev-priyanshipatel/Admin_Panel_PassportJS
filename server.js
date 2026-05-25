require("dotenv").config();

const express = require("express");
const session = require("express-session");
const passport = require("./config/passport");
const app = express();
const PORT = process.env.PORT || 5000;
const authRoutes = require('./routes/authRoutes/auth');
const pageRoutes = require('./routes/pagesRoutes/pageRoute')
const db = require('./config/db');
db();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set('view engine', 'ejs');


app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.initialize());

app.use(passport.session());

app.use((req, res, next) => {
  res.locals.user = req.user;

  next();
});

app.use('/page', pageRoutes)
app.use('/auth', authRoutes)

app.listen(PORT, (err) => {
     if (err) {
       console.log(err);
       return;
     }

     console.log(`Server is running on http://localhost:${PORT}`);
})
