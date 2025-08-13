import express from 'express';
import { getCustomers, adjustWallet, changePlan } from '../controllers/customers.js';

const router = express.Router();

router.get('/', getCustomers);
router.patch('/:id/wallet', adjustWallet);
router.patch('/:id/plan', changePlan);



export default router;