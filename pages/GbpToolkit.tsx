import React, { useState } from 'react';

const GbpToolkit: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Review responder state
  const [reviewName, setReviewName] = useState('Rahul Verma');
  const [reviewLocation, setReviewLocation] = useState('Bhilai');
  const [reviewService, setReviewService] = useState('Luxury Villa Construction');
  const [generatedResponse, setGeneratedResponse] = useState('');

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleGenerateResponse = () => {
    const resp = `Thank you ${reviewName} for trusting Harsiddhi Construction & Interiors for your ${reviewService.toLowerCase()} project in ${reviewLocation}! We're proud to bring modern architectural planning, quality civil execution, and premium interior design to Chhattisgarh. Feel free to contact our team anytime at +919109171402 for future extensions!`;
    setGeneratedResponse(resp);
  };

  return (
    <div className="text-white w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-brand-dark">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-gold/20 via-black to-brand-gold/20 p-8 rounded-3xl border border-brand-gold/30 shadow-2xl mb-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs text-brand-gold font-black uppercase tracking-[0.2em] bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20">
              Internal Growth Tool
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mt-3">
              Google Business Profile (GBP) & Local SEO Studio
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-2 max-w-2xl">
              Optimize Harsiddhi Construction's Google Map 3-Pack rankings across Bhilai, Raipur, Durg, Rajnandgaon, and Mahasamund.
            </p>
          </div>
          <a
            href="https://business.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-brand-gold text-brand-dark font-black py-3.5 px-6 rounded-xl hover:bg-yellow-400 text-xs uppercase tracking-widest shadow-xl"
          >
            Open Google Business Profile ↗
          </a>
        </div>

        {/* 1. Title & Categories Optimization */}
        <div className="bg-gray-900/60 p-8 rounded-3xl border border-white/10 mb-10 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-xl bg-brand-gold/20 text-brand-gold font-bold flex items-center justify-center">1</span>
            <div>
              <h2 className="text-xl font-bold text-white">GBP Profile Title & Category Configuration</h2>
              <p className="text-xs text-gray-400">Align exact primary/secondary categories for Google Map 3-Pack indexing.</p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div className="bg-black/50 p-4 rounded-2xl border border-white/5 flex items-center justify-between gap-4">
              <div>
                <span className="text-gray-400 font-bold block mb-1">Recommended Optimized Business Title:</span>
                <span className="text-brand-gold font-black text-sm">Harsiddhi Construction & Interiors - Builders & Design Studio</span>
              </div>
              <button
                onClick={() => copyToClipboard('Harsiddhi Construction & Interiors - Builders & Design Studio', 'title')}
                className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-white font-bold transition-all shrink-0"
              >
                {copiedKey === 'title' ? '✓ Copied' : 'Copy Title'}
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
                <span className="text-emerald-400 font-bold block mb-1">Primary Category (Pick Highest Revenue):</span>
                <p className="text-white font-bold">Construction Company <span className="text-gray-400 text-[10px]">(or Interior Designer)</span></p>
              </div>

              <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
                <span className="text-brand-gold font-bold block mb-1">Secondary Categories (Must Add All):</span>
                <p className="text-gray-300 font-medium">Custom Home Builder, Architectural Designer, Civil Engineer, Commercial Real Estate Developer</p>
                <button
                  onClick={() => copyToClipboard('Custom Home Builder, Architectural Designer, Civil Engineer, Commercial Real Estate Developer', 'cats')}
                  className="mt-2 text-[10px] text-brand-gold font-bold hover:underline"
                >
                  {copiedKey === 'cats' ? '✓ Copied All Categories' : 'Copy Category List'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Direct Action Links for GBP */}
        <div className="bg-gray-900/60 p-8 rounded-3xl border border-white/10 mb-10 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-xl bg-brand-gold/20 text-brand-gold font-bold flex items-center justify-center">2</span>
            <div>
              <h2 className="text-xl font-bold text-white">GBP Direct Action Links</h2>
              <p className="text-xs text-gray-400">Add these URLs into your Google Business Profile "Action Links" to boost conversions.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="bg-black/50 p-4 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-brand-gold font-bold block mb-1">Cost Estimator Action Link:</span>
                <code className="text-gray-300 text-[10px] break-all">https://www.harsiddhiconstruction.in/#/estimator</code>
              </div>
              <button
                onClick={() => copyToClipboard('https://www.harsiddhiconstruction.in/#/estimator', 'act1')}
                className="mt-3 bg-white/10 hover:bg-white/20 py-2 rounded-xl text-white font-bold text-[11px]"
              >
                {copiedKey === 'act1' ? '✓ Copied' : 'Copy Link'}
              </button>
            </div>

            <div className="bg-black/50 p-4 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-emerald-400 font-bold block mb-1">WhatsApp Consultation Link:</span>
                <code className="text-gray-300 text-[10px] break-all">https://wa.me/919109171402</code>
              </div>
              <button
                onClick={() => copyToClipboard('https://wa.me/919109171402', 'act2')}
                className="mt-3 bg-white/10 hover:bg-white/20 py-2 rounded-xl text-white font-bold text-[11px]"
              >
                {copiedKey === 'act2' ? '✓ Copied' : 'Copy Link'}
              </button>
            </div>

            <div className="bg-black/50 p-4 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-brand-gold font-bold block mb-1">House Plan Designer Link:</span>
                <code className="text-gray-300 text-[10px] break-all">https://www.harsiddhiconstruction.in/#/architectural-planner</code>
              </div>
              <button
                onClick={() => copyToClipboard('https://www.harsiddhiconstruction.in/#/architectural-planner', 'act3')}
                className="mt-3 bg-white/10 hover:bg-white/20 py-2 rounded-xl text-white font-bold text-[11px]"
              >
                {copiedKey === 'act3' ? '✓ Copied' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>

        {/* 3. Review Strategy & Local SEO Reply Generator */}
        <div className="bg-gray-900/60 p-8 rounded-3xl border border-white/10 mb-10 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-xl bg-brand-gold/20 text-brand-gold font-bold flex items-center justify-center">3</span>
            <div>
              <h2 className="text-xl font-bold text-white">Review Responder & Local SEO Generator</h2>
              <p className="text-xs text-gray-400">Generate keyword-rich Google review responses within 24 hours to signal local authority to Google algorithms.</p>
            </div>
          </div>

          <div className="bg-black/50 p-6 rounded-2xl border border-white/5 space-y-4 text-xs">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-gray-400 font-bold block mb-1">Client Name</label>
                <input
                  type="text"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-brand-gold"
                />
              </div>

              <div>
                <label className="text-gray-400 font-bold block mb-1">City / Location</label>
                <select
                  value={reviewLocation}
                  onChange={(e) => setReviewLocation(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-brand-gold"
                >
                  <option value="Raipur">Raipur (VIP Road / Shankar Nagar)</option>
                  <option value="Bhilai">Bhilai (Smriti Nagar / Civic Center)</option>
                  <option value="Durg">Durg (Padmanabhpur / Station Road)</option>
                  <option value="Rajnandgaon">Rajnandgaon</option>
                  <option value="Mahasamund">Mahasamund</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 font-bold block mb-1">Service Delivered</label>
                <select
                  value={reviewService}
                  onChange={(e) => setReviewService(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-brand-gold"
                >
                  <option value="Turnkey Villa Construction">Turnkey Villa Construction</option>
                  <option value="Modular Kitchen & Interior Design">Modular Kitchen & Interior Design</option>
                  <option value="Vastu House Plan & 3D Elevation">Vastu House Plan & 3D Elevation</option>
                  <option value="Commercial Steel Building">Commercial Steel Building</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerateResponse}
              className="w-full bg-brand-gold text-brand-dark font-black py-3 rounded-xl hover:bg-yellow-400 transition-all uppercase tracking-widest text-xs"
            >
              Generate Local SEO Reply
            </button>

            {generatedResponse && (
              <div className="mt-4 p-4 bg-brand-gold/10 border border-brand-gold/30 rounded-xl relative">
                <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider block mb-1">Generated Reply:</span>
                <p className="text-gray-200 text-xs italic">{generatedResponse}</p>
                <button
                  onClick={() => copyToClipboard(generatedResponse, 'gen_reply')}
                  className="mt-3 bg-brand-gold text-brand-dark font-bold px-4 py-1.5 rounded-lg text-[10px] uppercase tracking-wider"
                >
                  {copiedKey === 'gen_reply' ? '✓ Copied Reply' : 'Copy Generated Reply'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4. Localized Coordinates & Geotag Helper */}
        <div className="bg-gray-900/60 p-8 rounded-3xl border border-white/10 mb-10 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-xl bg-brand-gold/20 text-brand-gold font-bold flex items-center justify-center">4</span>
            <div>
              <h2 className="text-xl font-bold text-white">Location Coordinates & Service Area Geotags</h2>
              <p className="text-xs text-gray-400">Attach these coordinates when tagging project photos for Google Business updates.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
              <span className="text-brand-gold font-bold block mb-1">Bhilai Head Office (Smriti Nagar):</span>
              <p className="text-gray-300">Lat: 21.2185 | Long: 81.3031</p>
              <span className="text-[10px] text-gray-500">Code: 490020</span>
            </div>

            <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
              <span className="text-brand-gold font-bold block mb-1">Raipur Branch Office (Tatyapara):</span>
              <p className="text-gray-300">Lat: 21.2514 | Long: 81.6296</p>
              <span className="text-[10px] text-gray-500">Code: 492001</span>
            </div>

            <div className="bg-black/50 p-4 rounded-2xl border border-white/5">
              <span className="text-brand-gold font-bold block mb-1">Durg District Service Center:</span>
              <p className="text-gray-300">Lat: 21.1904 | Long: 81.2849</p>
              <span className="text-[10px] text-gray-500">Code: 491001</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GbpToolkit;
