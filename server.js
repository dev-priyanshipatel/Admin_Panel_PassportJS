require("dotenv").config();

const express = require("express");
const cookieParser = require('cookie-parser')
const app = express();
const PORT = process.env.PORT || 5000;
const authRoutes = require('./routes/authRoutes/auth');
const pageRoutes = require('./routes/pagesRoutes/pageRoute')
const db = require('./config/db');
db();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set('view engine', 'ejs');
app.use(cookieParser());

app.use('/page', pageRoutes)
app.use('/auth', authRoutes)

app.listen(PORT, (err) => {
    if(!err){
        console.log(`server is running on htttp://localhost:${PORT}`);
    }
})
