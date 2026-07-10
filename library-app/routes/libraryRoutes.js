import express from 'express';
import { borrowBook, returnLoan, getMemberLoans, rateBook, getAverageRating } from '../controllers/libraryController.js';

const router = express.Router();

router.post('/loans', borrowBook);
router.put('/loans/:id/return', returnLoan);
router.get('/members/:id/loans', getMemberLoans);
router.post('/reviews', rateBook);
router.get('/books/:id/average-rating', getAverageRating);

export default router;