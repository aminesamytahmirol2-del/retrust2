import express from 'express';
import { authenticate } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/roleMiddleware';

const router = express.Router();

router.get(
  '/admin-only',
  authenticate,
  authorizeRoles('ADMIN'),
  (req, res) => {
    res.json({ message: 'Bienvenue Admin!' });
  }
);

router.get(
  '/delivery-only',
  authenticate,
  authorizeRoles('DELIVERY_AGENT'),
  (req, res) => {
    res.json({ message: 'Bienvenue Livreur!' });
  }
);

export default router;
