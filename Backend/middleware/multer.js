import multer from "multer";
const cloudStorage = multer.diskStorage({
    filename: function(req, file, callback){
        callback(null, Date.now() + file.originalname);
    }
})
const upload = multer({storage: cloudStorage});
export default upload;    