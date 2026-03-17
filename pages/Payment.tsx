import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactHeroUrl, logoUrl } from '../assets/images';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyC3-3iq7P9zKQBDWDVfOKUMnAwdwl9es1t2HB9AV0e2Iaw4pUx4rZjmGmq20UK_vqG/exec';

const Payment: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        amount: '',
        purpose: 'General Booking'
    });
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const numericAmount = Number(formData.amount);
        const cleanPhone = formData.phone.replace(/\D/g, '');

        if (!formData.name || cleanPhone.length < 10 || !formData.amount || isNaN(numericAmount)) {
            setSubmissionError('Validation Error: Required Full Name, 10-digit Phone, and valid Amount.');
            return;
        }

        if (!(window as any).Razorpay) {
            setSubmissionError('Security Alert: Razorpay library not detected. Please refresh or check your connection.');
            return;
        }

        setIsSubmitting(true);
        setSubmissionError('');
        
        try {
            // TRACK INITIATE CHECKOUT FOR META PIXEL
            if ((window as any).fbq) {
                (window as any).fbq('track', 'InitiateCheckout', {
                    value: numericAmount,
                    currency: 'INR',
                    content_name: formData.purpose
                });
            }

            const payload = {
                action: "initiate_razorpay",
                amount: numericAmount,
                fullName: formData.name,
                phone: cleanPhone.slice(-10),
                email: formData.email
            };
            
            const res = await fetch(`${GOOGLE_SCRIPT_URL}?t=${Date.now()}`, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            const isSuccess = data.success === true || data.result === "success" || data.Status === "Success";

            if (!isSuccess) {
                throw new Error(data.message || "Gateway Error: Server failed to initialize order.");
            }

            const options = {
                key: data.key_id,
                amount: data.amount_paise,
                currency: "INR",
                name: "Harsiddhi Construction",
                description: formData.purpose,
                image: logoUrl,
                order_id: data.order_id,
                handler: function (response: any) {
                    navigate(`/payment-status?code=PAYMENT_SUCCESS&transactionId=${response.razorpay_payment_id}&orderId=${response.razorpay_order_id}&signature=${response.razorpay_signature}`);
                },
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: cleanPhone.slice(-10)
                },
                theme: { color: "#d4af37" },
                modal: {
                    ondismiss: () => setIsSubmitting(false)
                }
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();

        } catch (error: any) {
             console.error("Payment Submission Error:", error);
             setSubmissionError(`System Communication Failure: ${error.message}`);
             setIsSubmitting(false);
        }
    };
    
    const inputClass = "block w-full bg-gray-800 border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-shadow duration-300";

    return (
        <div>
            <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('${contactHeroUrl}')` }}>
                <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white">Secure Payment</h1>
                </div>
            </div>

            <section className="py-16 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-xl mx-auto bg-gray-900 rounded-xl shadow-2xl overflow-hidden border border-gray-800">
                        <div className="p-8">
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 border border-green-500/20">
                                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944a11.954 11.954 0 007.834 3.055 1.158 1.158 0 01.829 1.15v5.03c0 5.038-3.082 9.516-7.834 11.455a1.16 1.16 0 01-.829 0C5.248 20.75 2.166 16.27 2.166 11.234v-5.03c0-.528.36-1.011.829-1.15zM10 5a1 1 0 10-2 0v3H5a1 1 0 100 2h3v4a1 1 0 102 0v-4h3a1 1 0 100-2h-3V5z" clipRule="evenodd" /></svg>
                                    Secure Live Environment
                                </div>
                                <h2 className="text-2xl font-bold text-brand-gold">Pay Online</h2>
                                <p className="text-gray-400 mt-2">Instant payment for bookings & consultancy.</p>
                            </div>
                            
                            {submissionError && (
                                <div className="mb-6 bg-red-900/40 border border-red-700/50 p-4 rounded text-red-200 text-sm animate-fade-in">
                                    <strong>Payment Error:</strong> {submissionError}
                                </div>
                            )}

                            <form onSubmit={handlePayment} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} className={inputClass} placeholder="Enter your name" required />
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="10 Digits" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Amount (INR)</label>
                                        <input type="number" name="amount" value={formData.amount} onChange={handleChange} className={`${inputClass} font-bold`} placeholder="Min. 1" required min="1" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Email (Optional)</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} placeholder="For digital receipt" />
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="w-full bg-brand-gold text-brand-dark font-black py-4 px-6 rounded-xl hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl shadow-brand-gold/20 active:scale-95 disabled:opacity-50 uppercase tracking-widest text-sm"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-3 border-brand-dark border-t-transparent rounded-full animate-spin"></div>
                                            Processing...
                                        </>
                                    ) : (
                                        <>
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                            Secure Checkout
                                        </>
                                    )}
                                </button>
                                
                                <div className="flex flex-col items-center gap-4 mt-8 pt-6 border-t border-white/5">
                                    <div className="flex items-center gap-6 opacity-30">
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Razorpay_logo.svg" alt="Razorpay" className="h-4 grayscale invert" />
                                        <div className="w-px h-4 bg-white/20"></div>
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest">256-Bit SSL</span>
                                    </div>
                                    <p className="text-[9px] text-gray-600 font-bold uppercase tracking-[0.2em]">UPI • Cards • Netbanking • Wallets</p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Payment;