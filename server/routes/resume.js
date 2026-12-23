import { Router } from 'express';
import Resume from '../models/Resume.js';
import auth from '../middleware/auth.js';

const router = Router();

const emptyResume = {
  skillGroups: [],
  experience: [],
  education: {},
  certifications: [],
  languages: [],
};

const toDTO = (resume) => ({
  skillGroups: resume.skillGroups ?? [],
  experience: resume.experience ?? [],
  education: resume.education ?? {},
  certifications: resume.certifications ?? [],
  languages: resume.languages ?? [],
});

// GET /api/resume — public
router.get('/', async (_req, res) => {
  try {
    const resume = await Resume.findOne();
    res.json(resume ? toDTO(resume) : emptyResume);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/resume — admin only
router.put('/', auth, async (req, res) => {
  try {
    const { skillGroups = [], experience = [], education = {}, certifications = [], languages = [] } = req.body || {};
    const resume = await Resume.findOneAndUpdate(
      {},
      { skillGroups, experience, education, certifications, languages },
      { new: true, upsert: true, runValidators: true },
    );
    res.json(toDTO(resume));
  } catch (err) {
    res.status(400).json({ message: err.message || 'Invalid resume data' });
  }
});

export default router;
