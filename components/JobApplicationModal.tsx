
import React, { useState, useEffect } from 'react';
import { JobOpening } from '../types';
import OTPVerification from './OTPVerification';

interface JobApplicationModalProps {
  job: JobOpening | null;
  onClose: () => void;
  onSubmit: (formData: FormData) => Promise<void>;
}

const JobApplicationModal: React.FC<JobApplicationModalProps> = ({ job, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    coverLetter: '',
  });
  const [resume, setResume] = useState<File | null>(null);
  const [portfolio, setPortfolio] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOtpScreen, setShowOtpScreen] = useState(false);

  useEffect(() => {
    setFormData({ fullName: '', email: '', phone: '', coverLetter: '' });
    setResume(null);
    setPortfolio(null);
    setErrors({});
    setIsSubmitting(false);
    setShowOtpScreen(false);
  }, [job]);

  if (!job) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid.';
    }
    if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required.';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
        newErrors.phone = 'Phone number must be at least 10 digits.';
    }
    if (!resume) newErrors.resume = 'Resume is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const startVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setShowOtpScreen(true);
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setShowOtpScreen(false);
    const submissionData = new FormData();
    submissionData.append('fullName', formData.fullName);
    submissionData.append('email', formData.email);
    submissionData.append('phone', formData.phone);
    submissionData.append('position', job.title);
    submissionData.append('coverLetter', formData.coverLetter);
    if (resume) submissionData.append('resume', resume);
    if (portfolio) submissionData.append('portfolio', portfolio);
    
    await onSubmit(submissionData);
    setIsSubmitting(false);
  };

  const inputClass = "mt-1 block w-full bg-gray-800/50 backdrop-blur-sm border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-gold";
  const fileInputClass = "mt-1 block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-brand-gold file:text-brand-dark hover:file:bg-yellow-400 cursor-pointer";

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300" role="dialog" aria-modal="true">
      <div className="bg-gray-900/90 backdrop-blur-xl rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-start border-b border-gray-700 pb-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-brand-gold">Apply For Position</h2>
              <p className="text-gray-400 mt-1">{job.title}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white" disabled={isSubmitting}>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          
          {isSubmitting ? (
             <div className="py-16 text-center animate-fade-in">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-gold mx-auto mb-6"></div>
                <h3 className="text-xl font-bold text-white mb-2">Processing Application</h3>
                <p className="text-gray-400">Verified. Uploading your documents and submitting your application...</p>
             </div>
          ) : showOtpScreen ? (
            <div className="max-w-md mx-auto py-8">
                <OTPVerification 
                    phoneNumber={formData.phone} 
                    onVerified={handleFinalSubmit} 
                    onCancel={() => setShowOtpScreen(false)} 
                />
            </div>
          ) : (
            <form onSubmit={startVerification} noValidate>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300">Full Name *</label>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className={inputClass} required />
                  {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <label className="block text-sm font-medium text-gray-300">Email Address *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} required />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-300">Phone Number *</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} required />
                      {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300">Cover Letter / Message</label>
                  <textarea name="coverLetter" rows={4} value={formData.coverLetter} onChange={handleChange} className={inputClass}></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300">Resume (PDF, DOC) *</label>
                  <input type="file" name="resume" onChange={(e) => setResume(e.target.files?.[0] || null)} accept=".pdf,.doc,.docx" className={fileInputClass} required />
                  {resume && <p className="mt-1 text-sm text-gray-400">Selected: {resume.name}</p>}
                  {errors.resume && <p className="mt-1 text-sm text-red-500">{errors.resume}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300">Portfolio (PDF, DOC)</label>
                  <input type="file" name="portfolio" onChange={(e) => setPortfolio(e.target.files?.[0] || null)} accept=".pdf,.doc,.docx" className={fileInputClass} />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-700 flex justify-end space-x-4">
                <button type="button" onClick={onClose} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 transition-colors">Cancel</button>
                <button type="submit" className="bg-brand-gold text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-yellow-400 transition-colors">
                  Verify & Apply
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobApplicationModal;
