import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import InfoModal from '../components/InfoModal';
import OTPVerification from '../components/OTPVerification';
import { contactHeroUrl } from '../assets/images';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyC3-3iq7P9zKQBDWDVfOKUMnAwdwl9es1t2HB9AV0e2Iaw4pUx4rZjmGmq20UK_vqG/exec';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const subjectFromUrl = params.get('subject');
    if (subjectFromUrl) {
      setFormData(prev => ({ ...prev, subject: subjectFromUrl }));
    }
  }, [location]);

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
        newErrors.phone = 'Please enter a valid 10-digit number.';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';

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
    setSubmissionError('');
    setShowOtpScreen(false);
    
    try {
      // Use text/plain for Google Apps Script to bypass CORS preflight
      // Added cache-buster to ensure we get the latest script response
      const res = await fetch(`${GOOGLE_SCRIPT_URL}?t=${Date.now()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'contact_form',
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message
        })
      });

      const data = await res.json();

      if (data.success) {
        setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
        setErrors({});
        setIsModalOpen(true);
      } else {
        throw new Error(data.message || "Submission failed. Server reported an error.");
      }

    } catch (error: any) {
      console.error('Submission failed:', error);
      setSubmissionError(error.message || 'Submission failed. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const inputClass = "block w-full bg-gray-800 border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-shadow duration-300";

  return (
    <div>
        <InfoModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Thank You!"
          >
            <p>Your message has been sent successfully. A member of our team from <strong>Harsiddhi Construction and Interior</strong> will get back to you within 24-48 business hours.</p>
        </InfoModal>
        {/* Hero Section */}
        <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('${contactHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white">Get In Touch</h1>
            </div>
        </div>

        {/* Contact Info and Form */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {submissionError && (
                    <div className="bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded-lg relative mb-8" role="alert">
                        <strong className="font-bold">Error! </strong>
                        <span className="block sm:inline">{submissionError}</span>
                    </div>
                )}
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Details */}
                    <div className={(showOtpScreen || isSubmitting) ? 'hidden lg:block' : ''}>
                        <h2 className="text-3xl font-extrabold text-brand-gold">Contact Information</h2>
                        <p className="mt-1 text-sm text-gray-500 italic">Harsiddhi Construction and Interior — A brand of Innovior Institute of Design</p>
                        <p className="mt-3 text-lg text-gray-400">
                            We're here to help and answer any question you might have. We look forward to hearing from you.
                        </p>
                        <div className="mt-8 space-y-6">
                            <div className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-brand-gold mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-white">Our Address</h3>
                                    <p className="text-gray-400"><strong>H.O:</strong> Shakuntala Complex, Above PNB, Smriti Nagar</p>
                                    <p className="text-gray-400"><strong>B.O:</strong> Tatyapara Raipur</p>
                                </div>
                            </div>
                             <div className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-brand-gold mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-white">Phone Numbers</h3>
                                    <p className="text-gray-400">+9109171402</p>
                                    <p className="text-gray-400">+919424279262</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form / OTP Screen / Submission Status */}
                    <div className="bg-gray-900 p-8 rounded-lg shadow-lg min-h-[400px] flex flex-col justify-center">
                        {isSubmitting ? (
                            <div className="text-center animate-fade-in py-12">
                                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-gold mx-auto mb-6"></div>
                                <h2 className="text-2xl font-bold text-white mb-2">Submitting Details</h2>
                                <p className="text-gray-400">Verified successfully. Sending your message to our team...</p>
                            </div>
                        ) : showOtpScreen ? (
                            <OTPVerification 
                                phoneNumber={formData.phone} 
                                onVerified={handleFinalSubmit} 
                                onCancel={() => setShowOtpScreen(false)} 
                            />
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold text-brand-gold mb-6">Send Us a Message</h2>
                                <form onSubmit={startVerification} noValidate className="space-y-6">
                                    <div>
                                        <label htmlFor="fullName" className="sr-only">Full name</label>
                                        <input type="text" name="fullName" id="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" className={inputClass} placeholder="Full name *" required />
                                        {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="sr-only">Email</label>
                                        <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} autoComplete="email" className={inputClass} placeholder="Email *" required />
                                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="sr-only">Phone Number</label>
                                        <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" className={inputClass} placeholder="Phone Number *" required/>
                                        {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="sr-only">Subject</label>
                                        <input type="text" name="subject" id="subject" value={formData.subject} onChange={handleChange} className={inputClass} placeholder="Subject *" required/>
                                        {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="sr-only">Message</label>
                                        <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className={inputClass} placeholder="Message *" required></textarea>
                                        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                                    </div>
                                    <div>
                                        <button type="submit" className="w-full bg-brand-gold text-brand-dark font-bold py-3 px-6 rounded-md hover:bg-yellow-400 transition-colors duration-300">
                                            Submit Message
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
};

export default Contact;