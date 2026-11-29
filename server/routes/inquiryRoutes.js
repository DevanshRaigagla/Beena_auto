const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');

// Require admin API key to read customer inquiries (protects customer PII)
const requireAdminKey = (req, res, next) => {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey || req.headers['x-admin-key'] !== adminKey) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  next();
};

router.post('/', inquiryController.createInquiry);
router.get('/', requireAdminKey, inquiryController.getInquiries);

module.exports = router;
