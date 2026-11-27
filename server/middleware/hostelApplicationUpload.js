import multer from "multer";

const allowedTypes = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 1024 * 1024,
    files: 6,
    fields: 60,
    fieldNameSize: 100,
  },
  fileFilter: (req, file, callback) => {
    const isPhoto =
      file.fieldname === "applicantPhoto" ||
      file.fieldname === "localGuardianPhoto";

    if (
      !allowedTypes.has(file.mimetype) ||
      (isPhoto && !file.mimetype.startsWith("image/"))
    ) {
      callback(new Error("Upload a PDF or JPG, PNG, or WEBP image"));
      return;
    }

    callback(null, true);
  },
}).fields([
  { name: "applicantPhoto", maxCount: 1 },
  { name: "localGuardianPhoto", maxCount: 1 },
  { name: "aadhaarCard", maxCount: 1 },
  { name: "admissionReceipt", maxCount: 1 },
  { name: "lastMarksheet", maxCount: 1 },
  { name: "categoryCertificate", maxCount: 1 },
]);

const uploadHostelApplicationFiles = (req, res, next) => {
  upload(req, res, (error) => {
    if (error) {
      res.status(400);
      next(error);
      return;
    }
    next();
  });
};

export default uploadHostelApplicationFiles;
