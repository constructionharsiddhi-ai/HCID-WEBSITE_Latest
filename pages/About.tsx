import React from 'react';
import { associates } from '../data/mockData';
import { Associate } from '../types';
import { aboutHeroUrl, ourStoryUrl } from '../assets/images';

const AssociateCard: React.FC<{ associate: Associate }> = ({ associate }) => (
    <div className="text-center bg-gray-800 p-6 rounded-lg shadow-lg border border-white/5 hover:border-brand-gold/30 transition-colors">
        <h3 className="text-xl font-semibold text-white">{associate.name}</h3>
        <p className="text-brand-gold text-sm uppercase tracking-widest mt-1">Valued Partner</p>
    </div>
);

const About: React.FC = () => {
  return (
    <div>
        {/* Hero Section */}
        <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('${aboutHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center">About Harsiddhi</h1>
            </div>
        </div>

        {/* Our Story Section */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
                <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300">
                    <h2 className="text-3xl font-extrabold text-brand-gold">Our Story</h2>
                    <p>
                        <strong>Harsiddhi Construction and Interior</strong> is a premium brand of <strong>Innovior Institute of Design</strong>. Founded with a passion for excellence, we have grown from a small local builder to a respected name in the construction and interior design industry. Our journey is built on a foundation of trust, quality, and an unwavering commitment to our clients' visions.
                    </p>
                    <p>
                        We believe that every structure we build and every space we design is an opportunity to create something lasting and meaningful. Our philosophy is simple: combine innovative techniques with traditional craftsmanship to deliver exceptional results across all Innovior Institute of Design ventures.
                    </p>
                </div>
                <div>
                    <img src={ourStoryUrl} alt="Harsiddhi Construction and Interior Story" className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500 w-full object-cover border border-white/10"/>
                </div>
            </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 sm:py-24 bg-gray-900/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-brand-gold sm:text-4xl uppercase tracking-wider">Why Choose Us?</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-400">
                        Our unwavering commitment to quality and innovation as part of the Innovior family.
                    </p>
                </div>
                <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    <div className="text-center p-4">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark mx-auto mb-4 border-2 border-brand-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                            <svg className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white">Expertise</h3>
                        <p className="mt-2 text-gray-400 text-sm">Decades of combined experience handling complex projects with professionalism.</p>
                    </div>
                    <div className="text-center p-4">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark mx-auto mb-4 border-2 border-brand-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                            <svg className="h-8 w-8 text-brand-gold" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white">Quality</h3>
                        <p className="mt-2 text-gray-400 text-sm">Fine materials and meticulous craftsmanship standards for durable results.</p>
                    </div>
                    <div className="text-center p-4">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark mx-auto mb-4 border-2 border-brand-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                            <svg className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white">Transparency</h3>
                        <p className="mt-2 text-gray-400 text-sm">Your vision is our blueprint. We maintain clear communication at every stage.</p>
                    </div>
                    <div className="text-center p-4">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark mx-auto mb-4 border-2 border-brand-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                           <svg className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white">Innovation</h3>
                        <p className="mt-2 text-gray-400 text-sm">Leveraging technology for efficient, sustainable, and future-proof solutions.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Mission & Vision Section (Replaces Team) */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Mission Card */}
                    <div className="bg-gray-900/40 p-10 rounded-3xl border border-brand-gold/20 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <svg className="h-24 w-24 text-brand-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
                        </div>
                        <h2 className="text-3xl font-black text-brand-gold uppercase tracking-tighter mb-6">Our Mission</h2>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            To deliver high-quality, sustainable, and innovative construction and design solutions that exceed client expectations while building lasting relationships based on integrity and trust. We strive to empower our clients through professional guidance and transparent execution.
                        </p>
                    </div>
                    {/* Vision Card */}
                    <div className="bg-brand-gold/10 p-10 rounded-3xl border border-brand-gold/30 shadow-2xl relative overflow-hidden group">
                         <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <svg className="h-24 w-24 text-brand-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                        </div>
                        <h2 className="text-3xl font-black text-brand-gold uppercase tracking-tighter mb-6">Our Vision</h2>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            To be the most trusted and innovative leader in the construction and interior industry, shaping environments that inspire and endure for generations. Our goal is to set new benchmarks in architectural excellence and customer satisfaction across India.
                        </p>
                    </div>
                </div>
                
                {/* Core Values */}
                <div className="mt-8 bg-gray-900 p-8 rounded-3xl border border-white/5">
                    <h3 className="text-xl font-black text-white uppercase tracking-[0.3em] text-center mb-8">Our Core Values</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {['Integrity', 'Quality', 'Innovation', 'Client-First'].map((value) => (
                            <div key={value} className="text-center">
                                <div className="text-brand-gold font-bold text-2xl mb-2">✦</div>
                                <p className="text-white font-black uppercase tracking-widest text-xs">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Our Associates Section */}
        <section className="py-16 sm:py-24 bg-gray-900/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-brand-gold sm:text-4xl uppercase tracking-wider">Our Associates</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                        Collaborating with trusted partners to achieve the best results.
                    </p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-2 max-w-2xl mx-auto">
                    {associates.map(associate => <AssociateCard key={associate.id} associate={associate} />)}
                </div>
            </div>
        </section>
    </div>
  );
};

export default About;