import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { services, projects, testimonials } from '../data/mockData';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import { heroBannerUrl } from '../assets/images';

const Home: React.FC = () => {
  useEffect(() => {
    document.title = "Construction Company Bhilai | Best Builders in Raipur Chhattisgarh";
  }, []);

  return (
    <div className="text-white w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:h-[85vh] flex items-center justify-center text-center bg-cover bg-center z-0 overflow-hidden" style={{ backgroundImage: `url('${heroBannerUrl}')` }}>
        <div className="absolute inset-0 bg-black/85"></div>
        <div className="relative z-10 p-4 sm:p-6 animate-fade-in w-full max-w-4xl overflow-hidden">
          <div className="space-y-1 sm:space-y-4">
            <h1 className="text-xl xs:text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-none">
                #1 Construction <span className="text-brand-gold">Company in City</span>
            </h1>
            <h2 className="text-lg xs:text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-gray-200 uppercase leading-none">
                Trusted House Builders in Raipur & Durg
            </h2>
          </div>
          <p className="mt-4 sm:mt-8 max-w-2xl mx-auto text-[10px] xs:text-xs sm:text-lg md:text-xl text-gray-400 leading-relaxed font-medium px-4">
            Building premium residential and commercial projects across Chhattisgarh. Get a <strong>Free Construction Estimate</strong> today from the experts at Innovior Institute of Design.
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
                    <h3 className="text-xl font-black text-white mb-4">Construction Cost in Bhilai 2025</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        Construction rates in Chhattisgarh typically range from <strong>₹1,400 to ₹1,800 per sq. ft.</strong> depending on material quality.
                    </p>
                    <Link to="/estimator" className="text-brand-gold text-xs font-black uppercase tracking-widest hover:underline">Calculate Your Exact Budget &rarr;</Link>
                </div>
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

      {/* Local Projects (Social Proof) */}
      <section className="py-16 sm:py-24 bg-black/30 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-black text-brand-gold sm:text-4xl uppercase tracking-wider">Completed Projects in Chhattisgarh</h2>
            <p className="mt-4 max-w-2xl mx-auto text-base sm:text-xl text-gray-400 font-medium">
              View our portfolio of luxury residences and commercial spaces in Bhilai and Raipur.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-900/60 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-xl border border-white/5 flex flex-col hover:-translate-y-2 transition-all duration-300">
                <div className="flex-grow">
                   <svg className="h-8 w-8 text-brand-gold/30 mb-6" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M9.333 22.667h-4c-1.473 0-2.667-1.194-2.667-2.667v-8c0-1.473 1.194-2.667 2.667-2.667h6.667v8c0 2.667-2.667 5.333-5.333 5.333zM26.667 22.667h-4c-1.473 0-2.667-1.194-2.667-2.667v-8c0-1.473 1.194-2.667 2.667-2.667h6.667v8c0 2.667-2.667 5.333-5.333 5.333z" />
                  </svg>
                  <p className="text-gray-300 italic text-base sm:text-lg leading-relaxed">"{testimonial.quote}"</p>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5">
                  <p className="font-bold text-white text-lg">{testimonial.clientName}</p>
                  <p className="text-xs text-brand-gold font-black uppercase tracking-widest mt-1">{testimonial.company}</p>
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