import express from 'express';
import { upload } from '../utils/storage';

const router = express.Router();

// Upload a single PDF file
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  // Return file info
  res.json({
    name: req.file.originalname,
    url: `/uploads/${req.file.filename}`,
  });
});

export default router;