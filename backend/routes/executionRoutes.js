import express from "express";

import { mlr } from "../controllers/executionController.js";
const router = express.Router();
// router.post("/execute", executeController);
router.post("/mlr", mlr);
export default router;