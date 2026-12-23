import { useEffect, useState } from 'react';
import { fetchResume, updateResume, emitContentUpdate, type ResumeContent, type SkillGroup, type ResumeExperience } from '../../lib/content-store';
import AdminLoader from '../../components/admin/AdminLoader';

const emptyResume: ResumeContent = {
  skillGroups: [],
  experience: [],
  education: { school: '', location: '', period: '', degree: '', detail: '' },
  certifications: [],
  languages: [],
};

const csvToArray = (value: string) => value.split(',').map((item) => item.trim()).filter(Boolean);
const linesToArray = (value: string) => value.split('\n').map((item) => item.trim()).filter(Boolean);

const boxStyle = { padding: '24px', borderRadius: '20px', border: '1px solid var(--admin-border)', background: 'var(--admin-card)' };
const fieldStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' };
const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--admin-text-secondary)', marginBottom: '6px' };
const subBoxStyle = { padding: '16px', borderRadius: '16px', border: '1px solid var(--admin-border)', background: 'var(--admin-bg)' };

const SkillsManagement = () => {
  const [resume, setResume] = useState<ResumeContent>(emptyResume);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResume()
      .then((data) => setResume({ ...emptyResume, ...data }))
      .catch(() => setError('Unable to load resume content.'))
      .finally(() => setIsLoading(false));
  }, []);

  const updateGroup = (index: number, patch: Partial<SkillGroup>) =>
    setResume((prev) => ({ ...prev, skillGroups: prev.skillGroups.map((g, i) => (i === index ? { ...g, ...patch } : g)) }));
  const updateJob = (index: number, patch: Partial<ResumeExperience>) =>
    setResume((prev) => ({ ...prev, experience: prev.experience.map((j, i) => (i === index ? { ...j, ...patch } : j)) }));

  const handleSave = async () => {
    setIsSaving(true);
    setError('');
    try {
      const updated = await updateResume(resume);
      setResume({ ...emptyResume, ...updated });
      emitContentUpdate();
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <AdminLoader variant="spinner" label="Loading skills content..." />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="admin-surface" style={{ padding: '28px' }}>
        <span className="admin-chip">Skills &amp; Resume</span>
        <h1 style={{ marginTop: '16px', fontSize: '28px', fontWeight: 700, color: 'var(--admin-text)' }}>Manage the Skills page</h1>
        <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--admin-text-secondary)' }}>
          Edit technical skills, experience, education and certifications. Changes go live on the public Skills page instantly.
        </p>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '18px', flexWrap: 'wrap' }}>
          <button onClick={handleSave} disabled={isSaving} className="admin-primary-btn">{isSaving ? 'Saving...' : 'Save Changes'}</button>
          {saved && <span style={{ fontSize: '13px', fontWeight: 600, color: '#16a34a' }}>Saved ✓</span>}
          {error && <span style={{ fontSize: '13px', color: '#ef4444' }}>{error}</span>}
        </div>
      </div>

      <div style={boxStyle}>
        <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--admin-text)', marginBottom: '16px' }}>Technical Skills</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {resume.skillGroups.map((group, index) => (
            <div key={index} style={subBoxStyle}>
              <div style={fieldStyle}>
                <div><label style={labelStyle}>Group title</label><input className="admin-input" value={group.title} onChange={(e) => updateGroup(index, { title: e.target.value })} /></div>
                <div><label style={labelStyle}>Skills (comma separated)</label><input className="admin-input" value={group.items.join(', ')} onChange={(e) => updateGroup(index, { items: csvToArray(e.target.value) })} /></div>
              </div>
              <button onClick={() => setResume((prev) => ({ ...prev, skillGroups: prev.skillGroups.filter((_, i) => i !== index) }))} className="admin-secondary-btn" style={{ marginTop: '10px', padding: '6px 12px', fontSize: '12px', color: '#dc2626' }}>Remove group</button>
            </div>
          ))}
        </div>
        <button onClick={() => setResume((prev) => ({ ...prev, skillGroups: [...prev.skillGroups, { title: 'New Group', items: [] }] }))} className="admin-secondary-btn" style={{ marginTop: '12px', fontSize: '13px' }}>+ Add Skill Group</button>
      </div>

      <div style={boxStyle}>
        <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--admin-text)', marginBottom: '16px' }}>Experience</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {resume.experience.map((job, index) => (
            <div key={index} style={subBoxStyle}>
              <div style={fieldStyle}>
                <div><label style={labelStyle}>Role</label><input className="admin-input" value={job.role} onChange={(e) => updateJob(index, { role: e.target.value })} /></div>
                <div><label style={labelStyle}>Company</label><input className="admin-input" value={job.company} onChange={(e) => updateJob(index, { company: e.target.value })} /></div>
                <div><label style={labelStyle}>Location</label><input className="admin-input" value={job.location} onChange={(e) => updateJob(index, { location: e.target.value })} /></div>
                <div><label style={labelStyle}>Period</label><input className="admin-input" value={job.period} onChange={(e) => updateJob(index, { period: e.target.value })} /></div>
              </div>
              <div style={{ marginTop: '12px' }}><label style={labelStyle}>Bullet points (one per line)</label><textarea className="admin-textarea" style={{ minHeight: '100px' }} value={job.points.join('\n')} onChange={(e) => updateJob(index, { points: linesToArray(e.target.value) })} /></div>
              <button onClick={() => setResume((prev) => ({ ...prev, experience: prev.experience.filter((_, i) => i !== index) }))} className="admin-secondary-btn" style={{ marginTop: '10px', padding: '6px 12px', fontSize: '12px', color: '#dc2626' }}>Remove experience</button>
            </div>
          ))}
        </div>
        <button onClick={() => setResume((prev) => ({ ...prev, experience: [...prev.experience, { role: 'New Role', company: '', location: '', period: '', points: [] }] }))} className="admin-secondary-btn" style={{ marginTop: '12px', fontSize: '13px' }}>+ Add Experience</button>
      </div>

      <div style={boxStyle}>
        <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--admin-text)', marginBottom: '16px' }}>Education, Certifications &amp; Languages</h2>
        <div style={fieldStyle}>
          <div><label style={labelStyle}>School</label><input className="admin-input" value={resume.education.school} onChange={(e) => setResume((prev) => ({ ...prev, education: { ...prev.education, school: e.target.value } }))} /></div>
          <div><label style={labelStyle}>Location</label><input className="admin-input" value={resume.education.location} onChange={(e) => setResume((prev) => ({ ...prev, education: { ...prev.education, location: e.target.value } }))} /></div>
          <div><label style={labelStyle}>Period</label><input className="admin-input" value={resume.education.period} onChange={(e) => setResume((prev) => ({ ...prev, education: { ...prev.education, period: e.target.value } }))} /></div>
          <div><label style={labelStyle}>Degree</label><input className="admin-input" value={resume.education.degree} onChange={(e) => setResume((prev) => ({ ...prev, education: { ...prev.education, degree: e.target.value } }))} /></div>
          <div><label style={labelStyle}>Detail</label><input className="admin-input" value={resume.education.detail} onChange={(e) => setResume((prev) => ({ ...prev, education: { ...prev.education, detail: e.target.value } }))} /></div>
        </div>
        <div style={{ marginTop: '14px' }}><label style={labelStyle}>Certifications (one per line)</label><textarea className="admin-textarea" style={{ minHeight: '90px' }} value={resume.certifications.join('\n')} onChange={(e) => setResume((prev) => ({ ...prev, certifications: linesToArray(e.target.value) }))} /></div>
        <div style={{ marginTop: '14px' }}><label style={labelStyle}>Languages (comma separated)</label><input className="admin-input" value={resume.languages.join(', ')} onChange={(e) => setResume((prev) => ({ ...prev, languages: csvToArray(e.target.value) }))} /></div>
      </div>
    </div>
  );
};

export default SkillsManagement;
