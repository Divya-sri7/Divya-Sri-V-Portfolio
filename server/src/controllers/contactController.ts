import { Request, Response } from 'express';
import { ContactMessage } from '../models/ContactMessage';
import { sendContactNotification } from '../utils/emailService';

// Simple email regex validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const sendMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400).json({
        success: false,
        message: 'All fields (name, email, subject, message) are required.',
      });
      return;
    }

    if (!emailRegex.test(email.trim())) {
      res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
      return;
    }

    if (message.trim().length < 10) {
      res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long.',
      });
      return;
    }

    const contactMsg = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'new',
    });

    // Attempt to deliver email notification
    const emailResult = await sendContactNotification({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully.',
      data: contactMsg,
      emailDelivered: emailResult.sent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to send your message. Please try again.',
      error: (error as Error).message,
    });
  }
};

export const getAllMessages = async (_req: Request, res: Response): Promise<void> => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, messages });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving contact messages', error: (error as Error).message });
  }
};

export const updateMessageStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['new', 'read', 'replied'].includes(status)) {
      res.status(400).json({ message: "Status must be 'new', 'read', or 'replied'" });
      return;
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      res.status(404).json({ message: 'Message not found' });
      return;
    }

    res.status(200).json({ success: true, message: 'Status updated successfully', data: updated });
  } catch (error) {
    res.status(500).json({ message: 'Error updating message status', error: (error as Error).message });
  }
};

export const deleteMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await ContactMessage.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Message not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting message', error: (error as Error).message });
  }
};
