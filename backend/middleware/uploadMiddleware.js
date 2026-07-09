import multer from "multer";
import path from "path";

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/");

    },

    filename: (req, file, cb) => {

        const uniqueName = Date.now() + path.extname(file.originalname);

        cb(null, uniqueName);

    }

});

const fileFilter = (req, file, cb) => {

    if (

        file.mimetype === "image/jpeg" ||

        file.mimetype === "image/png" ||

        file.mimetype === "image/jpg"

    ) {

        cb(null, true);

    }

    else {

        cb(new Error("Only JPG, JPEG and PNG images are allowed."));

    }

};

const upload = multer({

    storage,

    fileFilter

});

export default upload;