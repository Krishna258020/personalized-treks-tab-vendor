import express from 'express';
import { getAllSubmissions, getSubmissionById } from '../controllers/submissionController.js';

const router = express.Router();

router.get('/', getAllSubmissions);
router.get('/:id', getSubmissionById);

export default router;
