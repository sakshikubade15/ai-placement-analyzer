import Resume from "../models/Resume.js";

export const uploadResume = async (
  req,
  res
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No File Uploaded",
      });
    }

    const resume =
      await Resume.create({
        user: req.user._id,

        originalName:
          req.file.originalname,

        fileName: req.file.filename,

        filePath: req.file.path,

        fileSize: req.file.size,
      });

    res.status(201).json({
      success: true,
      message:
        "Resume Uploaded Successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};