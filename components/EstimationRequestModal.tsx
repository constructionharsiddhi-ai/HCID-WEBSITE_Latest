import React, { useState, useMemo } from 'react';
import OTPVerification from './OTPVerification';

interface EstimationRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    estimationData: {
        inputs: Record<string, any>;
        costs: Record<string, { min: number; max: number }>;
    };
    categories: { id: string, title: string }[];
}

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyC3-3iq7P9zKQBDWDVfOKUMnAwdwl9es1t2HB9AV0e2Iaw4pUx4rZjmGmq20UK_vqG/exec';

const LOCATIONS: Record<string, string[]> = {
    "Chhattisgarh": ["Raipur", "Bhilai", "Durg", "Bilaspur", "Korba", "Raigarh", "Jagdalpur", "Ambikapur", "Rajnandgaon", "Other"],
    "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Other"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Other"],
    "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Sambalpur", "Other"],
    "Other": []
};

const EstimationRequestModal: React.FC<EstimationRequestModalProps> = ({ isOpen, onClose, onSuccess, estimationData, categories }) => {
    const [contactInfo, setContactInfo] = useState({ fullName: '', email: '', phone: '', state: '', city: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showOtpScreen, setShowOtpScreen] = useState(false);
    const [submissionError, setSubmissionError] = useState('');

    const availableCities = useMemo(() => {
        if (!contactInfo.state) return [];
        if (contactInfo.state === 'Other') return [];
        return LOCATIONS[contactInfo.state] || [];
    }, [contactInfo.state]);

    if (!isOpen) return null;

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!contactInfo.fullName.trim()) newErrors.fullName = 'Full Name is required.';
        if (!contactInfo.email.trim()) {
             newErrors.email = 'Email is required.';
        } else if (!/\S+@\S+\.\S+/.test(contactInfo.email)) {
             newErrors.email = 'Email address is invalid.';
        }
        if (!contactInfo.phone.trim()) {
            newErrors.phone = 'Phone number is required.';
        } else if (contactInfo.phone.replace(/\D/g, '').length < 10) {
            newErrors.phone = 'Valid 10-digit number required.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setContactInfo(prev => {
            const updates = { ...prev, [name]: value };
            if (name === 'state') updates.city = '';
            return updates;
        });
    };

    const formatRequirements = () => {
        const { inputs, costs } = estimationData;
        let reqString = "";
        categories.forEach(cat => {
            if (costs[cat.id] && (costs[cat.id].min > 0 || costs[cat.id].max > 0)) {
                reqString += `[${cat.title}]: `;
                const catInputs = Object.keys(inputs)
                    .filter(key => key.startsWith(cat.id))
                    .map(key => `${key.replace(`${cat.id}_`, '')}=${inputs[key]}`)
                    .join(', ');
                reqString += catInputs + "; ";
            }
        });
        return reqString;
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
            const requirements = formatRequirements();
            const locationStr = `Location: ${contactInfo.city}, ${contactInfo.state}`;

            const res = await fetch(`${GOOGLE_SCRIPT_URL}?t=${Date.now()}`, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    action: 'contact_form',
                    fullName: contactInfo.fullName,
                    email: contactInfo.email,
                    phone: contactInfo.phone,
                    subject: 'Estimation Request',
                    message: `${locationStr}\n\nRequirements:\n${requirements}`
                })
            });

            const data = await res.json();
            if (data.success) {
                // TRACK LEAD EVENT FOR META PIXEL
                if ((window as any).fbq) {
                    (window as any).fbq('track', 'Lead', {
                        content_name: 'Construction Estimation',
                        status: 'Requested'
                    });
                }
                onSuccess();
            } else {
                throw new Error(data.message || "Failed to submit estimate request.");
            }
        } catch (error: any) {
            console.error('Estimate Submission Failure:', error);
            setSubmissionError(error.message || 'Failed to submit request. Network or server error.');
            setIsSubmitting(false);
        }
    };
    
    const inputClass = "mt-1 block w-full bg-gray-800/50 backdrop-blur-sm border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-gold";

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300 animate-fade-in" role="dialog" aria-modal="true">
            <div className="bg-gray-900/90 backdrop-blur-xl rounded-lg shadow-2xl w-full max-w-lg overflow-y-auto border border-gray-700">
                <div className="p-6 sm:p-8">
                    <div className="flex justify-between items-start border-b border-gray-700 pb-4 mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-brand-gold">Estimation Details</h2>
                            <p className="text-gray-400 mt-1">Submit your details to receive a professional quote.</p>
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-white" disabled={isSubmitting}>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>

                    {isSubmitting ? (
                        <div className="py-12 text-center animate-fade-in">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-gold mx-auto mb-6"></div>
                            <h3 className="text-xl font-bold text-white mb-2">Finalizing Your Request</h3>
                            <p className="text-gray-400">Verified. Submitting your project requirements securely...</p>
                        </div>
                    ) : showOtpScreen ? (
                        <OTPVerification 
                            phoneNumber={contactInfo.phone} 
                            onVerified={handleFinalSubmit} 
                            onCancel={() => setShowOtpScreen(false)} 
                        />
                    ) : (
                        <form onSubmit={startVerification} noValidate>
                            {submissionError && <p className="text-red-500 text-sm mb-4 text-center">{submissionError}</p>}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300">Full Name *</label>
                                    <input type="text" name="fullName" value={contactInfo.fullName} onChange={handleChange} className={inputClass} placeholder="Your Name" required />
                                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300">Email *</label>
                                        <input type="email" name="email" value={contactInfo.email} onChange={handleChange} className={inputClass} placeholder="john@example.com" required />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300">Phone *</label>
                                        <input type="tel" name="phone" value={contactInfo.phone} onChange={handleChange} className={inputClass} placeholder="+91..." required />
                                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300">State</label>
                                        <select name="state" value={contactInfo.state} onChange={handleChange} className={inputClass}>
                                            <option value="">Select State</option>
                                            {Object.keys(LOCATIONS).map(state => <option key={state} value={state} className="bg-gray-800">{state}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300">City</label>
                                        <select name="city" value={contactInfo.city} onChange={handleChange} className={inputClass} disabled={!contactInfo.state}>
                                            <option value="">Select City</option>
                                            {availableCities.map(city => <option key={city} value={city} className="bg-gray-800">{city}</option>)}
                                            {contactInfo.state && <option value="Other" className="bg-gray-800">Other</option>}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-700 flex justify-end gap-4">
                                <button type="button" onClick={onClose} className="bg-gray-700 text-white font-bold py-3 px-6 rounded-md hover:bg-gray-600">Cancel</button>
                                <button type="submit" className="bg-brand-gold text-brand-dark font-bold py-3 px-6 rounded-md hover:bg-yellow-400">
                                    Verify & Get Quote
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EstimationRequestModal;