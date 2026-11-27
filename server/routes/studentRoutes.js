import express from "express";
import { rateLimit } from "express-rate-limit";
import {
  submitStudentDetails,
} from "../controllers/studentController.js";
import uploadHostelApplicationFiles from "../middleware/hostelApplicationUpload.js";

const router = express.Router();
const applicationSubmissionLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  skipFailedRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message:
      "Application submission limit reached for this network. Please try again later.",
  },
});

router
  .route("/submit")
  .post(
    applicationSubmissionLimit,
    uploadHostelApplicationFiles,
    submitStudentDetails
  );

export default router;
