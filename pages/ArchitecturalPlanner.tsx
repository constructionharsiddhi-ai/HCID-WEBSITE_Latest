import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { heroBannerUrl, logoUrl } from '../assets/images';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyC3-3iq7P9zKQBDWDVfOKUMnAwdwl9es1t2HB9AV0e2Iaw4pUx4rZjmGmq20UK_vqG/exec';

const PLANNING_STEPS = [
    { id: 'land', title: 'Land & Soil Type', desc: 'Tell us about your plot size and the type of ground' },
    { id: 'structure', title: 'Building Height', desc: 'How many floors and how much ceiling height do you want?' },
    { id: 'living', title: 'Bedrooms & Baths', desc: 'Select the core room requirements for your family' },
    { id: 'premium', title: 'Extra Rooms', desc: 'Select any extra spaces you would like to include' },
    { id: 'vastu', title: 'Home Harmony', desc: 'Direction facing and Vastu rule preferences' },
    { id: 'technical', title: 'Modern Features', desc: 'Choices for solar, lifts, and electric vehicle charging' },
    { id: 'parking', title: 'Parking Needs', desc: 'How many cars and bikes need to be parked?' },
    { id: 'style', title: 'Building Look', desc: 'The architectural style you prefer for the elevation' },
    { id: 'review', title: 'Final Review', desc: 'Check your details and proceed to secure payment' }
];

const ArchitecturalPlanner: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        plotLength: '',
        plotWidth: '',
        plotNature: 'Plain Ground', 
        floors: '1',
        ceilingHeight: '10ft', 
        bhk: '3',
        bathrooms: '3',
        additionalSpaces: [] as string[], 
        facing: 'North',
        vastuCompliance: 'strict', 
        liftRequired: 'No',
        solarProvision: 'No',
        evCharging: 'No',
        parking4W: '1',
        parking2W: '2',
        designStyle: 'Modern', 
        specialReqs: ''
    });

    const totalArea = useMemo(() => {
        const l = parseFloat(formData.plotLength) || 0;
        const w = parseFloat(formData.plotWidth) || 0;
        return l * w;
    }, [formData.plotLength, formData.plotWidth]);

    const totalAmount = useMemo(() => {
        const floors = parseInt(formData.floors) || 1;
        const calculated = totalArea * floors;
        return Math.max(Math.round(calculated), 100); 
    }, [totalArea, formData.floors]);

    const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSelect = (name: string, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toggleMultiSelect = (space: string) => {
        setFormData(prev => {
            const current = [...prev.additionalSpaces];
            if (current.includes(space)) {
                return { ...prev, additionalSpaces: current.filter(s => s !== space) };
            } else {
                return { ...prev, additionalSpaces: [...current, space] };
            }
        });
    };

    const handlePayment = async (e: React.MouseEvent) => {
        e.preventDefault();
        const cleanPhone = formData.phone.replace(/\D/g, '');
        if (!formData.fullName || cleanPhone.length < 10 || !formData.email) {
            alert('Please provide Full Name, 10-digit Phone, and Email to continue.');
            return;
        }

        if (!(window as any).Razorpay) {
            alert('Payment security module (Razorpay) failed to load. Please refresh.');
            return;
        }

        setIsSubmitting(true);
        try {
            // TRACK INITIATE CHECKOUT FOR META PIXEL
            if ((window as any).fbq) {
                (window as any).fbq('track', 'InitiateCheckout', {
                    value: Number(totalAmount),
                    currency: 'INR',
                    content_name: 'Architectural Plan - ' + formData.designStyle
                });
            }

            const payload = {
                action: "initiate_razorpay",
                amount: Number(totalAmount),
                fullName: formData.fullName,
                email: formData.email,
                phone: cleanPhone.slice(-10),
                metaData: {
                    planType: "Architectural MCQ Plan",
                    plotDimensions: `${formData.plotLength}x${formData.plotWidth}`,
                    totalBuiltup: totalArea * parseInt(formData.floors),
                    style: formData.designStyle,
                    spaces: formData.additionalSpaces.join(', ')
                }
            };
            
            const res = await fetch(`${GOOGLE_SCRIPT_URL}?t=${Date.now()}`, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            const options = {
                key: data.key_id, 
                amount: data.amount_paise, 
                currency: "INR",
                name: "Harsiddhi Construction",
                description: "Professional Engineering Design Plan",
                image: logoUrl,
                order_id: data.order_id,
                handler: function (response: any) {
                    navigate(`/payment-status?code=PAYMENT_SUCCESS&transactionId=${response.razorpay_payment_id}&orderId=${response.razorpay_order_id}&signature=${response.razorpay_signature}`);
                },
                prefill: {
                    name: formData.fullName,
                    email: formData.email,
                    contact: cleanPhone.slice(-10)
                },
                theme: { color: "#d4af37" },
                modal: { ondismiss: () => setIsSubmitting(false) }
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error: any) {
            console.error("Payment Handshake Error:", error);
            alert(`Payment Gateway Error: ${error.message}`);
            setIsSubmitting(false);
        }
    };

    const inputClass = "block w-full bg-gray-900 border-2 border-gray-800 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/10 transition-all text-lg font-medium shadow-inner";
    const labelClass = "block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-3 ml-2";
    
    const MCQCard = ({ label, value, current, onClick, icon }: any) => {
        const active = current === value;
        return (
            <button 
                onClick={() => onClick(value)}
                className={`group relative p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 overflow-hidden ${
                    active 
                    ? 'border-brand-gold bg-brand-gold/10 scale-[1.02] shadow-[0_0_20px_rgba(212,175,55,0.15)]' 
                    : 'border-gray-800 bg-gray-900/30 hover:border-gray-700'
                }`}
            >
                {active && <div className="absolute top-2 right-2 w-2 h-2 bg-brand-gold rounded-full shadow-[0_0_10px_#d4af37]"></div>}
                {icon && <div className={`text-2xl mb-1 transition-transform group-hover:scale-110 ${active ? 'text-brand-gold' : 'text-gray-500'}`}>{icon}</div>}
                <span className={`text-[10px] font-black uppercase tracking-widest leading-tight ${active ? 'text-white' : 'text-gray-500'}`}>{label}</span>
            </button>
        );
    };

    const MultiCard = ({ label, value, list, onClick, icon }: any) => {
        const active = list.includes(value);
        return (
            <button 
                onClick={() => onClick(value)}
                className={`group relative p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 overflow-hidden ${
                    active 
                    ? 'border-brand-gold bg-brand-gold/10 scale-[1.02] shadow-[0_0_20px_rgba(212,175,55,0.15)]' 
                    : 'border-gray-800 bg-gray-900/30 hover:border-gray-700'
                }`}
            >
                <div className={`text-2xl mb-1 ${active ? 'text-brand-gold' : 'text-gray-500'}`}>{icon}</div>
                <span className={`text-[10px] font-black uppercase tracking-widest leading-tight ${active ? 'text-white' : 'text-gray-500'}`}>{label}</span>
                {active && <div className="absolute top-2 right-2 text-brand-gold"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg></div>}
            </button>
        );
    };

    const renderStepContent = () => {
        switch (step) {
            case 0: return (
                <div className="space-y-8 animate-fade-in">
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className={labelClass}>Length (Ft)</label><input type="number" name="plotLength" value={formData.plotLength} onChange={handleInput} className={inputClass} placeholder="50" /></div>
                        <div><label className={labelClass}>Width (Ft)</label><input type="number" name="plotWidth" value={formData.plotWidth} onChange={handleInput} className={inputClass} placeholder="30" /></div>
                    </div>
                    <div>
                        <label className={labelClass}>Soil & Land Type</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <MCQCard label="Plain Ground" value="Plain Ground" current={formData.plotNature} onClick={(v: string) => handleSelect('plotNature', v)} icon="🧱" />
                            <MCQCard label="Sloped Land" value="Sloped Terrain" current={formData.plotNature} onClick={(v: string) => handleSelect('plotNature', v)} icon="📉" />
                            <MCQCard label="Rocky Land" value="Rocky Land" current={formData.plotNature} onClick={(v: string) => handleSelect('plotNature', v)} icon="🪨" />
                            <MCQCard label="Low Lying" value="Low Lying" current={formData.plotNature} onClick={(v: string) => handleSelect('plotNature', v)} icon="🌊" />
                        </div>
                    </div>
                </div>
            );
            case 1: return (
                <div className="space-y-8 animate-fade-in">
                    <div>
                        <label className={labelClass}>Planned Floors</label>
                        <div className="grid grid-cols-4 gap-3">
                            {['1', '2', '3', '4'].map(f => (
                                <MCQCard key={f} label={f === '1' ? 'Ground' : `G+${parseInt(f)-1}`} value={f} current={formData.floors} onClick={(v: string) => handleSelect('floors', v)} icon="🏢" />
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Ceiling Height</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <MCQCard label="Normal (10ft)" value="10ft" current={formData.ceilingHeight} onClick={(v: string) => handleSelect('ceilingHeight', v)} icon="📐" />
                            <MCQCard label="High (12ft)" value="12ft" current={formData.ceilingHeight} onClick={(v: string) => handleSelect('ceilingHeight', v)} icon="📏" />
                            <MCQCard label="Double Height" value="double" current={formData.ceilingHeight} onClick={(v: string) => handleSelect('ceilingHeight', v)} icon="🏰" />
                        </div>
                    </div>
                </div>
            );
            case 2: return (
                <div className="space-y-8 animate-fade-in">
                    <div>
                        <label className={labelClass}>Bedrooms (BHK)</label>
                        <div className="grid grid-cols-4 gap-3">
                            {['1', '2', '3', '4', '5'].map(n => (
                                <MCQCard key={n} label={`${n} BHK`} value={n} current={formData.bhk} onClick={(v: string) => handleSelect('bhk', v)} icon="🛏️" />
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Bathrooms</label>
                        <div className="grid grid-cols-4 gap-3">
                            {['1', '2', '3', '4', '5'].map(n => (
                                <MCQCard key={n} label={`${n} Bath`} value={n} current={formData.bathrooms} onClick={(v: string) => handleSelect('bathrooms', v)} icon="🚿" />
                            ))}
                        </div>
                    </div>
                </div>
            );
            case 3: return (
                <div className="space-y-8 animate-fade-in">
                    <label className={labelClass}>Select Extra Rooms</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <MultiCard label="Pooja Room" value="Pooja" list={formData.additionalSpaces} onClick={toggleMultiSelect} icon="🪔" />
                        <MultiCard label="Home Office" value="Office" list={formData.additionalSpaces} onClick={toggleMultiSelect} icon="💻" />
                        <MultiCard label="Home Theater" value="Theater" list={formData.additionalSpaces} onClick={toggleMultiSelect} icon="🍿" />
                        <MultiCard label="Personal Gym" value="Gym" list={formData.additionalSpaces} onClick={toggleMultiSelect} icon="🏋️" />
                        <MultiCard label="Store Room" value="Store" list={formData.additionalSpaces} onClick={toggleMultiSelect} icon="📦" />
                        <MultiCard label="Servant Room" value="Servant" list={formData.additionalSpaces} onClick={toggleMultiSelect} icon="🚪" />
                    </div>
                </div>
            );
            case 4: return (
                <div className="space-y-8 animate-fade-in">
                    <div>
                        <label className={labelClass}>Building Facing</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {['North', 'South', 'East', 'West'].map(d => (
                                <MCQCard key={d} label={d} value={d} current={formData.facing} onClick={(v: string) => handleSelect('facing', v)} icon="🧭" />
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Vastu Rules Preference</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <MCQCard label="Strict Vastu" value="strict" current={formData.vastuCompliance} onClick={(v: string) => handleSelect('vastuCompliance', v)} icon="🧭" />
                            <MCQCard label="Simple Balance" value="moderate" current={formData.vastuCompliance} onClick={(v: string) => handleSelect('vastuCompliance', v)} icon="⚖️" />
                            <MCQCard label="Living First" value="basic" current={formData.vastuCompliance} onClick={(v: string) => handleSelect('vastuCompliance', v)} icon="🏠" />
                        </div>
                    </div>
                </div>
            );
            case 5: return (
                <div className="space-y-8 animate-fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div>
                            <label className={labelClass}>Lift Needed?</label>
                            <div className="flex gap-2">
                                <MCQCard label="Yes" value="Yes" current={formData.liftRequired} onClick={(v: string) => handleSelect('liftRequired', v)} icon="↕️" />
                                <MCQCard label="No" value="No" current={formData.liftRequired} onClick={(v: string) => handleSelect('liftRequired', v)} />
                            </div>
                        </div>
                        <div>
                            <label className={labelClass}>Solar Power?</label>
                            <div className="flex gap-2">
                                <MCQCard label="Yes" value="Yes" current={formData.solarProvision} onClick={(v: string) => handleSelect('solarProvision', v)} icon="☀️" />
                                <MCQCard label="No" value="No" current={formData.solarProvision} onClick={(v: string) => handleSelect('solarProvision', v)} />
                            </div>
                        </div>
                        <div>
                            <label className={labelClass}>EV Charging?</label>
                            <div className="flex gap-2">
                                <MCQCard label="Yes" value="Yes" current={formData.evCharging} onClick={(v: string) => handleSelect('evCharging', v)} icon="⚡" />
                                <MCQCard label="No" value="No" current={formData.evCharging} onClick={(v: string) => handleSelect('evCharging', v)} />
                            </div>
                        </div>
                    </div>
                </div>
            );
            case 6: return (
                <div className="space-y-8 animate-fade-in">
                    <div>
                        <label className={labelClass}>Car Parking</label>
                        <div className="grid grid-cols-4 gap-3">
                            {['0', '1', '2', '3+'].map(n => (
                                <MCQCard key={n} label={`${n} Cars`} value={n} current={formData.parking4W} onClick={(v: string) => handleSelect('parking4W', v)} icon="🚗" />
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Bike Parking</label>
                        <div className="grid grid-cols-4 gap-3">
                            {['1', '2', '3', '4+'].map(n => (
                                <MCQCard key={n} label={`${n} Bikes`} value={n} current={formData.parking2W} onClick={(v: string) => handleSelect('parking2W', v)} icon="🏍️" />
                            ))}
                        </div>
                    </div>
                </div>
            );
            case 7: return (
                <div className="space-y-8 animate-fade-in">
                    <label className={labelClass}>Building Style</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <MCQCard label="Ultra Modern" value="Modern" current={formData.designStyle} onClick={(v: string) => handleSelect('designStyle', v)} icon="🏗️" />
                        <MCQCard label="Classical" value="Classical" current={formData.designStyle} onClick={(v: string) => handleSelect('designStyle', v)} icon="🏛️" />
                        <MCQCard label="Minimalist" value="Minimalist" current={formData.designStyle} onClick={(v: string) => handleSelect('designStyle', v)} icon="⬜" />
                        <MCQCard label="Industrial" value="Industrial" current={formData.designStyle} onClick={(v: string) => handleSelect('designStyle', v)} icon="🏭" />
                        <MCQCard label="Art Deco" value="Art Deco" current={formData.designStyle} onClick={(v: string) => handleSelect('designStyle', v)} icon="🏢" />
                    </div>
                </div>
            );
            case 8: return (
                <div className="animate-fade-in">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em]">Step 9 of 9</span>
                            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-tight">Final Review</h2>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Plan Total</span>
                            <p className="text-3xl md:text-4xl font-black text-brand-gold">₹{totalAmount.toLocaleString()}</p>
                        </div>
                    </div>
                    
                    <div className="h-1.5 w-full bg-brand-gold rounded-full mb-8 shadow-[0_0_15px_rgba(212,175,55,0.3)]"></div>

                    <div className="border-l-4 border-brand-gold pl-6 py-4 bg-gray-800/20 rounded-r-2xl mb-10">
                        <p className="text-gray-400 font-black uppercase text-xs tracking-[0.2em] leading-relaxed">
                            Review details and proceed to secure payment
                        </p>
                    </div>

                    <div className="bg-gray-900/60 p-8 rounded-[2rem] border border-white/5 space-y-8 mb-10">
                        <div><label className={labelClass}>Client Name</label><input name="fullName" value={formData.fullName} onChange={handleInput} className={inputClass} placeholder="Full Name" /></div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div><label className={labelClass}>WhatsApp Number</label><input type="tel" name="phone" value={formData.phone} onChange={handleInput} className={inputClass} placeholder="10 Digits" /></div>
                            <div><label className={labelClass}>Email Address</label><input type="email" name="email" value={formData.email} onChange={handleInput} className={inputClass} placeholder="For PDF delivery" /></div>
                        </div>
                    </div>

                    <div className="bg-brand-gold p-8 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="text-center md:text-left">
                            <div className="inline-flex items-center gap-2 bg-brand-dark/20 text-brand-dark px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest mb-3 border border-brand-dark/10">
                                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                SECURE TRANSACTION
                            </div>
                            <span className="text-3xl font-black text-brand-dark uppercase tracking-tighter block">Plan Generation</span>
                        </div>
                        <div className="flex flex-col items-center md:items-end">
                            <div className="flex items-center gap-2 mb-2">
                                <svg className="h-5 w-5 text-brand-dark/60" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                                <span className="text-[10px] font-black text-brand-dark uppercase tracking-widest">LIVE Gateway Verified</span>
                            </div>
                            <p className="text-[10px] text-brand-dark/70 font-black uppercase tracking-widest">Encrypted Checkout</p>
                        </div>
                    </div>
                </div>
            );
            default: return null;
        }
    };

    return (
        <div className="min-h-screen bg-brand-dark flex flex-col relative overflow-hidden pb-24">
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] animate-blueprint-pan" style={{ backgroundImage: "linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)", backgroundSize: "60px 60px" }}></div>
            
            <div className="relative h-48 md:h-64 overflow-hidden shadow-2xl border-b border-white/5">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${heroBannerUrl}')` }}>
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
                         <h1 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter">Design Plan</h1>
                         <p className="text-brand-gold text-[10px] md:text-xs font-black uppercase tracking-[0.5em] mt-4">Professional Design Engineering</p>
                    </div>
                </div>
            </div>

            <section className="flex-grow pt-12 md:pt-20">
                <div className="container mx-auto px-4 md:px-8 max-w-4xl flex-grow flex flex-col">
                    {step < 8 && (
                        <div className="mb-14 px-2">
                            <div className="flex justify-between items-end mb-5">
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] mb-2">Step {step + 1} of {PLANNING_STEPS.length}</span>
                                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">{PLANNING_STEPS[step].title}</h3>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-[10px] text-gray-500 font-black uppercase mb-1">Plan Total</span>
                                    <span className="text-2xl font-black text-brand-gold">₹{totalAmount.toLocaleString()}</span>
                                </div>
                            </div>
                            <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden p-0.5 shadow-inner">
                                <div 
                                    className="bg-brand-gold h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(212,175,55,0.4)]" 
                                    style={{ width: `${((step + 1) / PLANNING_STEPS.length) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    <div className="flex-grow bg-gray-900/40 border-2 border-white/5 rounded-[3rem] p-8 md:p-14 shadow-2xl backdrop-blur-3xl mb-8">
                        {step < 8 && (
                            <div className="mb-12 border-l-4 border-brand-gold pl-6">
                                <p className="text-gray-400 font-bold uppercase text-xs tracking-widest leading-relaxed">{PLANNING_STEPS[step].desc}</p>
                            </div>
                        )}
                        {renderStepContent()}
                    </div>

                    <div className="max-w-4xl mx-auto w-full flex items-center justify-between gap-4 pt-4 pb-12">
                        {step > 0 ? (
                            <button onClick={() => setStep(s => s - 1)} className="h-16 w-16 md:w-auto md:px-10 rounded-full bg-gray-800 text-white flex items-center justify-center gap-3 hover:bg-gray-700 active:scale-90 transition-all border border-white/5 uppercase font-black text-[10px] tracking-widest">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M15 19l-7-7 7-7" strokeWidth="3" /></svg>
                                <span className="hidden md:inline">Back</span>
                            </button>
                        ) : (<div className="h-16 w-16 invisible"></div>)}
                        
                        {step < PLANNING_STEPS.length - 1 ? (
                            <button 
                                disabled={step === 0 && (!formData.plotLength || !formData.plotWidth)} 
                                onClick={() => setStep(s => s + 1)} 
                                className="flex-grow md:flex-grow-0 h-16 md:px-16 rounded-full bg-brand-gold text-brand-dark font-black uppercase tracking-[0.2em] disabled:opacity-10 hover:bg-yellow-400 active:scale-95 transition-all shadow-xl shadow-brand-gold/20 flex items-center justify-center gap-3"
                            >
                                Next Phase <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth="3" /></svg>
                            </button>
                        ) : (
                            <button 
                                disabled={isSubmitting || !formData.fullName || !formData.phone} 
                                onClick={handlePayment} 
                                className="flex-grow md:flex-grow-0 h-16 md:px-20 rounded-full bg-brand-gold text-brand-dark font-black uppercase tracking-[0.2em] active:scale-95 transition-all shadow-2xl shadow-brand-gold/30 disabled:opacity-20 flex items-center justify-center gap-3"
                            >
                                {isSubmitting ? 'Verifying Gateway...' : 'Pay & Confirm'} <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            </button>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ArchitecturalPlanner;