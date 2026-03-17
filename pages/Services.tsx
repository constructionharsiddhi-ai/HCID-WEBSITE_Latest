import React, { useEffect } from 'react';
import { services } from '../data/mockData';
import ServiceCard from '../components/ServiceCard';
import { servicesHeroUrl } from '../assets/images';

const Services: React.FC = () => {
  useEffect(() => {
    document.title = "Building Contractors & Interior Design Services Raipur Bhilai";
  }, []);

  return (
    <div>
        {/* Hero Section */}
        <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('${servicesHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter text-center px-4">
                    Expert Civil & Interior <span className="text-brand-gold">Solutions</span>
                </h1>
            </div>
        </div>

        {/* Services Grid */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                        Top-rated <strong>construction contractors in Bhilai</strong> and <strong>interior decorators in Raipur</strong>. Our pricing is transparent and based on local Chhattisgarh market rates.
                    </p>
                    <p className="mt-2 text-brand-gold font-black uppercase tracking-widest text-xs sm:text-sm">
                        Turnkey Projects • Architectural Plans • Interior Design • Legal Approvals
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </div>
        </section>

        {/* Local Area Content */}
        <section className="py-16 bg-brand-dark border-t border-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-6">Service Areas in Chhattisgarh</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["Bhilai", "Raipur", "Durg", "Bilaspur", "Korba", "Raigarh", "Jagdalpur", "Ambikapur"].map(city => (
                        <div key={city} className="bg-gray-900 p-4 rounded-xl border border-white/5 text-center">
                            <span className="text-xs font-black uppercase tracking-widest text-brand-gold">Construction in {city}</span>
                        </div>
                    ))}
                </div>
                <p className="mt-10 text-gray-500 text-sm leading-relaxed text-center">
                    Harsiddhi Construction (Innovior Institute of Design) is dedicated to elevating the structural landscape of Chhattisgarh. Whether you need a <strong>house builder in Raipur</strong> or a <strong>renovation specialist in Bhilai</strong>, we are your local experts.
                </p>
            </div>
        </section>
    </div>
  );
};

export default Services;