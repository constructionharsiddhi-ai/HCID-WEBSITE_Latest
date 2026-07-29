import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { services, testimonials } from '../data/mockData';
import { corePackages, locationData } from '../data/locationData';
import ServiceCard from '../components/ServiceCard';
import { heroBannerUrl } from '../assets/images';

const Home: React.FC = () => {
  useEffect(() => {
    document.title = "Harsiddhi Construction & Interiors - Builders & Design Studio | Bhilai, Raipur, Durg";
  }, []);

  return (
    <div className="text-white w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:h-[85vh] flex items-center justify-center text-center bg-cover bg-center z-0 overflow-hidden" style={{ backgroundImage: `url('${heroBannerUrl}')` }}>
        <div className="absolute inset-0 bg-black/85"></div>
        <div className="relative z-10 p-4 sm:p-6 animate-fade-in w-full max-w-4xl overflow-hidden">
          <div className="space-y-1 sm:space-y-4">
            <h1 className="text-xl xs:text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-none">
                #1 Construction <span className="text-brand-gold">& Design Studio</span>
            </h1>
            <h2 className="text-lg xs:text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-gray-200 uppercase leading-none">
                Top Builders in Raipur, Bhilai & Durg
            </h2>
          </div>
          <p className="mt-4 sm:mt-8 max-w-2xl mx-auto text-[10px] xs:text-xs sm:text-lg md:text-xl text-gray-400 leading-relaxed font-medium px-4">
            Building turnkey custom homes, luxury villas, and modern interiors across Chhattisgarh. Get a <strong>Free Construction Estimate</strong> today from Harsiddhi Construction & Interiors.
          </p>
          <div className="mt-8 sm:mt-14 flex flex-col sm:flex-row justify-center gap-3 px-8">
             <Link to="/estimator" className="bg-brand-gold text-brand-dark font-black py-3.5 px-8 rounded-xl hover:bg-yellow-400 transition-all duration-300 shadow-xl text-[10px] sm:text-sm uppercase tracking-widest active:scale-95">
              Get Cost Estimate
            </Link>
            <Link to="/architectural-planner" className="bg-transparent border-2 border-white/20 text-white font-black py-3.5 px-8 rounded-xl hover:bg-white hover:text-brand-dark transition-all duration-300 text-[10px] sm:text-sm uppercase tracking-widest active:scale-95">
              Design My House Plan
            </Link>
          </div>
        </div>
      </section>

      {/* Local SEO Signal Section (FAQ Style) */}
      <section className="py-16 bg-gray-900/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-2xl font-black text-brand-gold uppercase tracking-wider mb-4">Building Your Dream Home in Chhattisgarh?</h2>
                    <p className="text-gray-400 leading-relaxed mb-6">
                        Searching for the <strong>best building contractors in Raipur</strong> or <strong>reliable civil engineers in Bhilai</strong>? Harsiddhi Construction and Interior provides end-to-end solutions, including:
                    </p>
                    <ul className="space-y-3 text-sm font-bold text-gray-300 uppercase tracking-widest">
                        <li className="flex items-center gap-3"><span className="text-brand-gold">✦</span> Accurate Construction Cost Estimates</li>
                        <li className="flex items-center gap-3"><span className="text-brand-gold">✦</span> Property Valuation & Bank Reports</li>
                        <li className="flex items-center gap-3"><span className="text-brand-gold">✦</span> Nagar Nigam Building Permissions</li>
                        <li className="flex items-center gap-3"><span className="text-brand-gold">✦</span> Vastu-Compliant 2D/3D Elevations</li>
                        <li className="flex items-center gap-3"><span className="text-brand-gold">✦</span> Premium Interior Design & Finishing</li>
                    </ul>
                </div>
                <div className="bg-black/50 p-8 rounded-[2rem] border border-brand-gold/20">
                    <h3 className="text-xl font-black text-white mb-4">Construction Cost in Bhilai & Raipur 2026</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        Turnkey construction rates in Chhattisgarh typically range from <strong>₹1,400 to ₹1,850 per sq. ft.</strong> depending on structural engineering and material grade.
                    </p>
                    <Link to="/estimator" className="text-brand-gold text-xs font-black uppercase tracking-widest hover:underline">Calculate Your Exact Budget &rarr;</Link>
                </div>
            </div>
        </div>
      </section>

      {/* 4 Core GBP Signature Packages */}
      <section className="py-16 sm:py-24 bg-brand-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs text-brand-gold font-black uppercase tracking-widest bg-brand-gold/10 px-4 py-1.5 rounded-full border border-brand-gold/20">
              Core Services & Categories
            </span>
            <h2 className="text-2xl font-black text-white sm:text-4xl uppercase tracking-wider mt-3">
              4 Signature Service Packages
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-gray-400">
              Custom home building, luxury interior design, commercial steel structures, and architectural engineering across Chhattisgarh.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {corePackages.map((pkg) => (
              <div key={pkg.id} className="bg-gray-900/60 p-6 rounded-3xl border border-white/5 hover:border-brand-gold/40 transition-all flex flex-col justify-between group shadow-xl hover:-translate-y-1">
                <div>
                  <span className="text-[10px] text-brand-gold font-black uppercase tracking-widest block mb-2">
                    {pkg.category}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-gold transition-colors">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    {pkg.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {pkg.keyServices.slice(0, 3).map((ks, i) => (
                      <li key={i} className="text-[11px] text-gray-300 flex items-center gap-1.5">
                        <span className="text-brand-gold font-bold">✓</span> {ks}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400 font-bold">{pkg.priceEstimate}</span>
                  <Link to="/estimator" className="text-xs text-brand-gold font-black uppercase tracking-wider hover:underline">
                    Estimate &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localized City Service Hubs Grid */}
      <section className="py-16 bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs text-brand-gold font-black uppercase tracking-widest">Local Service Network</span>
            <h2 className="text-2xl font-black text-white sm:text-4xl uppercase tracking-wider mt-1">
              Top Builders & Designers Near You
            </h2>
            <p className="mt-2 text-gray-400 text-sm max-w-2xl mx-auto">
              Select your location in Chhattisgarh for dedicated civil team support, site visits, and instant cost calculations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Link
              to="/construction-company-in-raipur"
              className="bg-black/60 p-6 rounded-3xl border border-white/10 hover:border-brand-gold transition-all group shadow-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black text-brand-gold uppercase tracking-widest">Raipur Region</span>
                <span className="text-[10px] bg-brand-gold/10 text-brand-gold px-2.5 py-0.5 rounded-full border border-brand-gold/20">Active Hub</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                Construction Company in Raipur
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                VIP Road, Shankar Nagar, Civil Lines & Greater Raipur. Luxury villa construction & turnkey interior design.
              </p>
              <span className="inline-block mt-4 text-xs font-black text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Explore Raipur Page &rarr;
              </span>
            </Link>

            <Link
              to="/interior-designers-in-bhilai"
              className="bg-black/60 p-6 rounded-3xl border border-white/10 hover:border-brand-gold transition-all group shadow-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black text-brand-gold uppercase tracking-widest">Bhilai Steel City</span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/20">Headquarters</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                Interior Designers in Bhilai
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                Smriti Nagar, Civic Center, Nehru Nagar & Junwani. Residential house maps, civil work & modular kitchen remodels.
              </p>
              <span className="inline-block mt-4 text-xs font-black text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Explore Bhilai Page &rarr;
              </span>
            </Link>

            <Link
              to="/architects-in-durg"
              className="bg-black/60 p-6 rounded-3xl border border-white/10 hover:border-brand-gold transition-all group shadow-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black text-brand-gold uppercase tracking-widest">Durg Region</span>
                <span className="text-[10px] bg-brand-gold/10 text-brand-gold px-2.5 py-0.5 rounded-full border border-brand-gold/20">Active Hub</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                Architects & Engineers in Durg
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                Station Road, Padmanabhpur & Durg. Vastu house maps, structural calculations & bank loan valuation reports.
              </p>
              <span className="inline-block mt-4 text-xs font-black text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Explore Durg Page &rarr;
              </span>
            </Link>

            <Link
              to="/builders-in-rajnandgaon"
              className="bg-black/60 p-6 rounded-3xl border border-white/10 hover:border-brand-gold transition-all group shadow-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black text-brand-gold uppercase tracking-widest">Rajnandgaon</span>
                <span className="text-[10px] bg-white/5 text-gray-400 px-2.5 py-0.5 rounded-full">District Hub</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                Builders in Rajnandgaon
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                Gaurav Path & Rajnandgaon City Center. Turnkey residential civil contracting & commercial steel structures.
              </p>
              <span className="inline-block mt-4 text-xs font-black text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Explore Rajnandgaon Page &rarr;
              </span>
            </Link>

            <Link
              to="/construction-in-mahasamund"
              className="bg-black/60 p-6 rounded-3xl border border-white/10 hover:border-brand-gold transition-all group shadow-xl md:col-span-2 lg:col-span-2"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black text-brand-gold uppercase tracking-widest">Mahasamund District</span>
                <span className="text-[10px] bg-white/5 text-gray-400 px-2.5 py-0.5 rounded-full">District Hub</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                Civil Contractors & Custom Builders in Mahasamund
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                Residential home construction, hydrogeological boring surveys, and 3D architectural plan drafting.
              </p>
              <span className="inline-block mt-4 text-xs font-black text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Explore Mahasamund Page &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-black text-brand-gold sm:text-4xl uppercase tracking-wider">Our Specialized Services</h2>
            <p className="mt-4 max-w-2xl mx-auto text-base sm:text-xl text-gray-400 font-medium">
              Top-tier architecture and civil engineering services tailored for Raipur, Bhilai, and Durg.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Link to="/services" className="text-brand-gold font-black uppercase tracking-widest text-xs sm:text-sm hover:text-yellow-300 transition-colors">
              Explore All Services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Local Projects & Verified Local Reviews */}
      <section className="py-16 sm:py-24 bg-black/30 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-black text-brand-gold sm:text-4xl uppercase tracking-wider">Verified Customer Feedback</h2>
            <p className="mt-4 max-w-2xl mx-auto text-base sm:text-xl text-gray-400 font-medium">
              Real testimonials from homeowners and business clients across Bhilai & Raipur with official owner responses.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-900/60 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-xl border border-white/5 flex flex-col justify-between hover:-translate-y-2 transition-all duration-300">
                <div>
                   <div className="flex text-brand-gold text-sm mb-4">
                     ★★★★★
                   </div>
                  <p className="text-gray-300 italic text-sm sm:text-base leading-relaxed">"{testimonial.quote}"</p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="font-bold text-white text-base">{testimonial.clientName}</p>
                  <p className="text-xs text-brand-gold font-black uppercase tracking-widest mt-1">{testimonial.company}</p>

                  <div className="mt-4 bg-brand-gold/5 p-3 rounded-xl border border-brand-gold/15 text-[11px] text-gray-400 italic">
                    <strong className="text-brand-gold not-italic block mb-0.5">Harsiddhi Response:</strong>
                    "Thank you for trusting Harsiddhi Construction & Interiors for your project in Chhattisgarh!"
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;