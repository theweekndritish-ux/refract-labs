import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema({
  skillGroups: [
    {
      title: { type: String, required: true },
      items: [{ type: String }],
    },
  ],
  experience: [
    {
      role: { type: String, required: true },
      company: { type: String, default: '' },
      location: { type: String, default: '' },
      period: { type: String, default: '' },
      points: [{ type: String }],
    },
  ],
  education: {
    school: { type: String, default: '' },
    location: { type: String, default: '' },
    period: { type: String, default: '' },
    degree: { type: String, default: '' },
    detail: { type: String, default: '' },
  },
  certifications: [{ type: String }],
  languages: [{ type: String }],
}, { timestamps: true });

export default mongoose.model('Resume', resumeSchema);
