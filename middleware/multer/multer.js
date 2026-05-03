const multer = require('multer');

const storage = multer.diskStorage({
  destination: (req, file, next) => {
    next(null, "./public/uploads");
  },
  filename: (req, file, next) => {
    const filePrefix = Date.now() + "_" + file.originalname;
    next(null, filePrefix);
  },
});

const upload = multer({storage});
module.exports = upload;