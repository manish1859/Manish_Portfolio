import Message from '../models/Message.js';
import { sendContactNotification } from '../utils/sendEmail.js';

// @desc    Submit new contact message
// @route   POST /api/messages
// @access  Public
export const createMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all required fields (Name, Email, Subject, Message).',
    });
  }

  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  const newMessage = await Message.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
    ipAddress: clientIp,
  });

  // Attempt async email notification (won't fail message save if email fails)
  try {
    await sendContactNotification({
      name: newMessage.name,
      email: newMessage.email,
      subject: newMessage.subject,
      message: newMessage.message,
    });
  } catch (emailErr) {
    console.error('Contact email dispatch error:', emailErr.message);
  }

  res.status(201).json({
    success: true,
    message: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
    data: {
      id: newMessage._id,
      createdAt: newMessage.createdAt,
    },
  });
};

// @desc    Get all messages (with search, filter, pagination)
// @route   GET /api/messages
// @access  Private
export const getMessages = async (req, res) => {
  const { search, status, page = 1, limit = 20 } = req.query;

  const query = {};

  if (status === 'unread') {
    query.isRead = false;
  } else if (status === 'read') {
    query.isRead = true;
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { subject: { $regex: search, $options: 'i' } },
      { message: { $regex: search, $options: 'i' } },
    ];
  }

  const total = await Message.countDocuments(query);
  const unreadCount = await Message.countDocuments({ isRead: false });

  const messages = await Message.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.status(200).json({
    success: true,
    total,
    unreadCount,
    currentPage: Number(page),
    totalPages: Math.ceil(total / limit),
    data: messages,
  });
};

// @desc    Get message by ID
// @route   GET /api/messages/:id
// @access  Private
export const getMessageById = async (req, res) => {
  const message = await Message.findById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      message: 'Message not found',
    });
  }

  // Auto-mark as read on open
  if (!message.isRead) {
    message.isRead = true;
    await message.save();
  }

  res.status(200).json({
    success: true,
    data: message,
  });
};

// @desc    Update message status (read / replied)
// @route   PATCH /api/messages/:id
// @access  Private
export const updateMessageStatus = async (req, res) => {
  const { isRead, replied } = req.body;

  const message = await Message.findById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      message: 'Message not found',
    });
  }

  if (isRead !== undefined) message.isRead = isRead;
  if (replied !== undefined) message.replied = replied;

  await message.save();

  res.status(200).json({
    success: true,
    message: 'Message updated',
    data: message,
  });
};

// @desc    Delete message
// @route   DELETE /api/messages/:id
// @access  Private
export const deleteMessage = async (req, res) => {
  const message = await Message.findById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      message: 'Message not found',
    });
  }

  await message.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Message deleted successfully',
  });
};
