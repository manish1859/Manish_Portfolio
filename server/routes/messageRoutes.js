import express from 'express';
import {
  createMessage,
  getMessages,
  getMessageById,
  updateMessageStatus,
  deleteMessage,
} from '../controllers/messageController.js';
import { protect } from '../middleware/authMiddleware.js';
import validateFields from '../middleware/validateFeilds.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

// Rate limiter for contact submissions to prevent spam
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 submissions per 15 minutes
  message: {
    success: false,
    message: 'Too many messages submitted from this IP. Please wait 15 minutes before sending another inquiry.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.route('/')
  .post(contactLimiter, validateFields, createMessage)
  .get(protect, getMessages);

router.route('/:id')
  .get(protect, getMessageById)
  .patch(protect, updateMessageStatus)
  .delete(protect, deleteMessage);

export default router;
