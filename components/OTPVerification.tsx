
import React, { useState, useEffect } from 'react';

interface OTPVerificationProps {
  phoneNumber: string;
  onVerified: () => void;
  onCancel: () => void;
}

// --- 2FACTOR.IN CONFIGURATION ---
const TWO_FACTOR_API_KEY = '6e4ed42d-dbdc-11f0-a6b2-0200cd936042';

const OTPVerification: React.FC<OTPVerificationProps> = ({ phoneNumber, onVerified, onCancel }) => {
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'send' | 'verify'>('send');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(0);
  const [sessionId, setSessionId] = useState('');

  // 2Factor.in requires country code (91 for India) without '+'
  const getFormattedPhone = () => {
    const raw = phoneNumber.replace(/\D/g, '');
    if (raw.length === 10) return `91${raw}`;
    return raw;
  };

  const cleanPhone = getFormattedPhone();

  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const sendOTP = async () => {
    setLoading(true);
    setError('');
    try {
      // 2Factor Send OTP Endpoint
      // Note: Without DLT, this service typically triggers a fallback voice call automatically
      const response = await fetch(`https://2factor.in/API/V1/${TWO_FACTOR_API_KEY}/SMS/${cleanPhone}/AUTOGEN`, {
        method: 'GET'
      });
      const data = await response.json();
      
      if (data.Status === 'Success') {
        setSessionId(data.Details);
        setStep('verify');
        setTimer(60);
      } else {
        setError(data.Details || 'Failed to initiate call. Please check the number.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    if (otp.length < 4) {
      setError('Please enter the 6-digit code provided on the call.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`https://2factor.in/API/V1/${TWO_FACTOR_API_KEY}/SMS/VERIFY/${sessionId}/${otp}`, {
        method: 'GET'
      });
      const data = await response.json();

      if (data.Status === 'Success' && data.Details === 'OTP Matched') {
        onVerified();
      } else {
        setError(data.Details || 'Invalid code. Please try again.');
      }
    } catch (err) {
      setError('Verification failed. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "block w-full bg-gray-800 border-gray-700 rounded-md py-3 px-4 text-white text-center text-3xl tracking-widest placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-gold font-mono";

  return (
    <div className="bg-gray-900/80 p-6 rounded-lg border border-brand-gold/30 backdrop-blur-xl animate-scale-in shadow-2xl">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold mb-3">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white tracking-tight">Identity Verification</h3>
        <p className="text-sm text-gray-400 mt-1">Via Automated Voice Call</p>
      </div>

      {step === 'send' ? (
        <div className="space-y-4">
          <div className="bg-brand-gold/5 border border-brand-gold/10 p-4 rounded-md text-center">
            <p className="text-gray-300 text-sm leading-relaxed">
              To verify your request, we will initiate an <span className="text-white font-bold underline decoration-brand-gold/50">automated voice call</span> to:
            </p>
            <p className="text-white font-bold text-lg mt-1 tracking-wider">{phoneNumber}</p>
          </div>
          
          <div className="text-xs text-gray-500 italic text-center px-2">
            "Please answer the call and listen for the 6-digit code."
          </div>

          <button
            onClick={sendOTP}
            disabled={loading}
            className="w-full bg-brand-gold text-brand-dark font-black py-4 px-6 rounded-md hover:bg-yellow-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-brand-dark border-t-transparent rounded-full animate-spin"></div>
                Calling...
              </>
            ) : 'Call me with OTP'}
          </button>
          
          <button onClick={onCancel} className="w-full text-gray-500 text-xs hover:text-white transition-colors uppercase tracking-widest font-semibold">
            Change Phone Number
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="text-center">
            <p className="text-brand-gold font-bold text-sm animate-pulse mb-1">Incoming Call Scheduled</p>
            <p className="text-gray-400 text-xs">Enter the 6-digit code from the call below</p>
          </div>
          
          <div>
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className={inputClass}
              placeholder="000000"
              autoFocus
            />
            {error && (
              <div className="bg-red-900/20 border border-red-500/50 rounded p-2 mt-3 animate-shake">
                <p className="text-red-400 text-center text-xs font-bold">{error}</p>
              </div>
            )}
          </div>
          
          <button
            onClick={verifyOTP}
            disabled={loading}
            className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-md hover:bg-green-500 transition-all shadow-lg shadow-green-900/20 disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify & Continue'}
          </button>

          <div className="flex flex-col items-center gap-3 pt-2">
            <button 
              onClick={sendOTP} 
              disabled={timer > 0 || loading}
              className="text-brand-gold text-sm disabled:text-gray-600 hover:text-white transition-colors"
            >
              {timer > 0 ? `Request new call in ${timer}s` : 'Did not receive call? Request again'}
            </button>
            <button onClick={onCancel} className="text-gray-500 text-xs hover:text-white uppercase tracking-tighter">
              Cancel Verification
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OTPVerification;
