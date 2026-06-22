import express from 'express';
import { generateKey } from '../controllers/apikey.js';
const router=express.Router();

router.post("/generateapikey",generateKey);

export default router;