import express from 'express';
import { getNewsletters, getNewsletterById } from '../controllers/newsletterController.js';

const router = express.Router();

router.get('/', getNewsletters);
router.get('/:id', getNewsletterById);

export default router;
