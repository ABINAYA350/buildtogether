import express from "express";
import { analyzeProject } from "../utils/claudeService.js";

const router = express.Router();

const requiredFields = [
  "projectTitle",
  "location",
  "sector",
  "problemDescription",
  "targetBeneficiaries",
  "budget",
  "timeline",
  "requiredExpertise",
  "expectedImpact",
  "constraints",
];

router.post("/", async (req, res, next) => {
  try {
    const projectData = req.body;

    const missing = requiredFields.filter(
      (field) =>
        !Object.prototype.hasOwnProperty.call(projectData, field) ||
        projectData[field] === null ||
        projectData[field] === undefined ||
        String(projectData[field]).trim() === ""
    );

    if (missing.length > 0) {
      return res.status(400).json({
        error: "Validation error",
        message: "Missing or empty required fields",
        missingFields: missing,
      });
    }

    const analysis = await analyzeProject(projectData);

    return res.json({ success: true, analysis });
  } catch (error) {
    console.error("Error in /analyze-project:", error);
    if (error.response) {
      console.error("Claude API error response:", error.response);
    }
    return res.status(500).json({
      error: "Failed to analyze project",
      message: error.message,
    });
  }
});

export default router;

