import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { heroBannerUrl } from '../assets/images';

const PaymentStatus: React.FC = () => {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState<'loading' | 'success' | 'failure'>('loading');
    
    // Razorpay callback params
    const code = searchParams.get('code'); 
    const transactionId = searchParams.get('transactionId');
    const orderId = searchParams.get('orderId');

    useEffect(() => {
        if (code === 'PAYMENT_SUCCESS') {
            setStatus('success');
            // TRACK PURCHASE EVENT FOR META PIXEL
            if ((window as any).fbq) {
                (window as any).fbq('track', 'Purchase', {
                    currency: 'INR',
                    transaction_id: transactionId,
                    value: 0 // Ideally passed from URL but defaulting to 0 for generic tracking
                });
            }
        } else {
            if (code) setStatus('failure');
            else setStatus('loading');
        }
    }, [code, transactionId]);

    return (
        <div className="text-white">
            <div className="relative bg-cover bg-center h-64" style={{ backgroundImage: `url('${heroBannerUrl}')` }}>
                <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white">Transaction Status</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 text-center">
                <div className="max-w-lg mx-auto bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl">
                    
                    {status === 'success' && (
                        <div className="animate-scale-in">
                            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-900/30 mb-6 border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                                <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-black text-white mb-2">Payment Confirmed!</h2>
                            <p className="text-gray-400 mb-6">
                                Your payment has been processed successfully through the secure gateway.
                            </p>
                            
                            <div className="bg-gray-800/50 backdrop-blur-sm p-5 rounded-xl mb-6 text-sm text-left border border-white/5 space-y-3">
                                <div>
                                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Payment ID</p>
                                    <p className="text-white font-mono break-all mt-1">{transactionId || 'N/A'}</p>
                                </div>
                                {orderId && (
                                    <div>
                                        <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Order ID</p>
                                        <p className="text-white font-mono break-all mt-1">{orderId}</p>
                                    </div>
                                )}
                            </div>

                            <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                                Our team from <strong className="text-brand-gold">Harsiddhi Construction</strong> has received your booking. You will receive a confirmation on your WhatsApp shortly.
                            </p>
                            
                            <Link to="/" className="block w-full bg-brand-gold text-brand-dark font-black py-4 px-8 rounded-xl hover:bg-yellow-400 transition-all shadow-xl shadow-brand-gold/10 uppercase tracking-widest text-sm">
                                Return to Dashboard
                            </Link>
                        </div>
                    )}

                    {status === 'failure' && (
                        <div className="animate-scale-in">
                             <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-900/30 mb-6 border-2 border-red-500">
                                <svg className="h-10 w-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-black text-white mb-2">Payment Declined</h2>
                            <p className="text-gray-400 mb-6">
                                The transaction was canceled or declined by the bank.
                            </p>
                            <div className="flex flex-col gap-3">
                                <button onClick={() => window.history.back()} className="w-full bg-gray-800 text-white font-bold py-4 rounded-xl hover:bg-gray-700 transition-all uppercase tracking-widest text-sm">
                                    Retry Payment
                                </button>
                                <a href="https://wa.me/919109171402" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white text-xs uppercase tracking-widest font-bold mt-4">
                                    Need Help? WhatsApp Support
                                </a>
                            </div>
                        </div>
                    )}

                    {status === 'loading' && (
                        <div className="py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-gold mx-auto mb-4"></div>
                            <p className="text-gray-400 font-bold uppercase text-xs tracking-[0.3em]">Verifying Receipt...</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default PaymentStatus;