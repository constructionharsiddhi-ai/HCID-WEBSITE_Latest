import React, { useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { locationData, corePackages, LocationInfo } from '../data/locationData';
import NotFound from './NotFound';
import { heroBannerUrl } from '../assets/images';

interface LocationLandingProps {
  forcedSlug?: string;
}

const LocationLanding: React.FC<LocationLandingProps> = ({ forcedSlug }) => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const locationPath = useLocation().pathname;

  // Determine city slug based on path or forced prop
  let slug = forcedSlug || routeSlug;
  
  if (!slug) {
    if (locationPath.includes('raipur')) slug = 'raipur';
    else if (locationPath.includes('bhilai')) slug = 'bhilai';
    else if (locationPath.includes('durg')) slug = 'durg';
    else if (locationPath.includes('rajnandgaon')) slug = 'rajnandgaon';
    else if (locationPath.includes('mahasamund')) slug = 'mahasamund';
    else slug = 'raipur';
  }

  const location: LocationInfo | undefined = locationData[slug.toLowerCase()];

  useEffect(() => {
    if (location) {
      document.title = `${location.title} | Harsiddhi Construction`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', location.metaDescription);
      }
    }
  }, [location]);

  if (!location) {
    return <NotFound />;
  }

  const whatsappMsg = encodeURIComponent(`Hello Harsiddhi Construction team, I am looking for construction/interior design services in ${location.cityName}. Please share details.`);
  const whatsappUrl = `https://wa.me/919109171402?text=${whatsappMsg}`;

  // Local JSON-LD schema injection for this specific city page
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Harsiddhi Construction & Interiors - ${location.cityName}`,
    "image": "https://raw.githubusercontent.com/constructionharsiddhi-ai/Assets/81daa7a089ba6941e22f60e8aaad7dc6fa1553a4/banner.png",
    "@id": `https://www.harsiddhiconstruction.in/#${location.slug}`,
    "url": `https://www.harsiddhiconstruction.in/#/${location.slug}`,
    "telephone": "+919109171402",
    "priceRange": location.constructionCostRange,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Shakuntala Complex, Above PNB, Smriti Nagar",
      "addressLocality": location.cityName,
      "addressRegion": "Chhattisgarh",
      "postalCode": "490020",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": location.geoCoordinates.latitude,
      "longitude": location.geoCoordinates.longitude
    },
    "areaServed": [location.cityName, ...location.neighborhoods, "Chhattisgarh"],
    "makesOffer": corePackages.map(pkg => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": pkg.title,
        "description": pkg.description
      }
    }))
  };

  return (
    <div className="text-white w-full overflow-x-hidden">
      {/* Dynamic Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero Section with Localized Background & H1 */}
      <section
        className="relative min-h-[60vh] md:min-h-[75vh] flex items-center justify-center text-center bg-cover bg-center z-0 overflow-hidden"
        style={{ backgroundImage: `url('${heroBannerUrl}')` }}
      >
        <div className="absolute inset-0 bg-black/85"></div>
        <div className="relative z-10 p-4 sm:p-6 animate-fade-in w-full max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-black uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping"></span>
            Verified Local Hub • {location.cityName}, Chhattisgarh
          </div>

          <h1 className="text-2xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-tight">
            {location.title}
          </h1>

          <p className="mt-4 sm:mt-6 max-w-3xl mx-auto text-sm sm:text-lg md:text-xl text-gray-300 font-medium px-4">
            {location.heroSubtitle}
          </p>

          {/* Neighborhood Badges */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider self-center mr-2">Key Areas:</span>
            {location.neighborhoods.map((nh) => (
              <span key={nh} className="text-[11px] bg-white/5 border border-white/10 px-3 py-1 rounded-full text-brand-gold font-semibold">
                📍 {nh}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-4 px-6 max-w-2xl mx-auto">
            <Link
              to="/estimator"
              className="bg-brand-gold text-brand-dark font-black py-4 px-8 rounded-xl hover:bg-yellow-400 transition-all duration-300 shadow-2xl text-xs sm:text-sm uppercase tracking-widest active:scale-95 text-center"
            >
              Get {location.cityName} Cost Estimate
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 text-white font-black py-4 px-8 rounded-xl hover:bg-emerald-500 transition-all duration-300 text-xs sm:text-sm uppercase tracking-widest active:scale-95 text-center flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Localized Price & Rate Guidance */}
      <section className="py-12 bg-gray-900/60 border-y border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-black/60 p-8 rounded-3xl border border-brand-gold/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <span className="text-xs text-brand-gold font-black uppercase tracking-widest">2026 Building Benchmarks</span>
              <h2 className="text-2xl font-black text-white mt-1">
                House Construction Cost in {location.cityName}
              </h2>
              <p className="text-gray-400 text-sm mt-2 max-w-xl">
                Current turnkey civil construction & material execution rates in {location.cityName} range between{' '}
                <strong className="text-brand-gold">{location.constructionCostRange}</strong> depending on grade (Standard, Premium, Luxury).
              </p>
            </div>
            <div className="shrink-0 text-center md:text-right">
              <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Instant Calculator</span>
              <Link
                to="/estimator"
                className="inline-block bg-brand-gold text-brand-dark text-xs font-black py-3 px-6 rounded-xl hover:bg-yellow-400 uppercase tracking-widest transition-all"
              >
                Estimate My Plot &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Provided in this Location */}
      <section className="py-16 bg-brand-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-brand-gold uppercase tracking-wider">
              Specialized Services in {location.cityName}
            </h2>
            <p className="mt-2 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
              End-to-end civil engineering, custom villa building, vastu house maps, and luxury interior design across {location.cityName}.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {location.keyServices.map((service, idx) => (
              <div key={idx} className="bg-gray-900/50 p-6 rounded-2xl border border-white/5 hover:border-brand-gold/30 transition-all flex items-start gap-4">
                <div className="p-3 bg-brand-gold/10 text-brand-gold rounded-xl shrink-0 font-bold text-lg">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{service}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Delivered with certified materials, strict safety standards, and transparent schedule tracking in {location.cityName}.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core GBP Packages Section */}
      <section className="py-16 bg-gray-900/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs text-brand-gold font-black uppercase tracking-widest">Core Offerings</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-wider mt-1">
              4 Signature Service Packages
            </h2>
            <p className="mt-2 text-gray-400 max-w-2xl mx-auto text-sm">
              Structured to cover every phase of your project in {location.cityName}, from empty land to turnkey luxury keys.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {corePackages.map((pkg) => (
              <div key={pkg.id} className="bg-black/60 p-8 rounded-3xl border border-white/10 hover:border-brand-gold/40 transition-all flex flex-col justify-between group shadow-xl">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-brand-gold font-black uppercase tracking-widest bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20">
                      {pkg.category}
                    </span>
                    <span className="text-xs text-gray-400 font-bold">{pkg.priceEstimate}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-2">
                    {pkg.keyServices.map((ks, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-center gap-2">
                        <span className="text-brand-gold font-bold">✓</span> {ks}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="text-[10px] text-gray-500 font-medium">
                    Search Keyword: <span className="text-gray-400 font-bold">{pkg.popularKeywords[0]}</span>
                  </div>
                  <Link
                    to="/estimator"
                    className="text-xs font-black text-brand-gold hover:underline uppercase tracking-wider"
                  >
                    Select Package &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Customer Reviews with Google Business Profile Responses */}
      <section className="py-16 bg-brand-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs text-brand-gold font-black uppercase tracking-widest">Verified Local Reviews</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-wider mt-1">
              What Clients in {location.cityName} Say
            </h2>
            <p className="mt-2 text-gray-400 text-sm">
              Authentic Google Business Profile feedback from homeowners & businesses in {location.cityName}.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {location.localTestimonials.map((review, i) => (
              <div key={i} className="bg-gray-900/70 p-8 rounded-3xl border border-white/10 relative shadow-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-white text-base">{review.clientName}</h3>
                      <p className="text-xs text-brand-gold font-bold">{review.location} • {review.projectType}</p>
                    </div>
                    <div className="flex text-brand-gold text-sm">
                      {'★'.repeat(review.rating)}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 italic leading-relaxed bg-black/40 p-4 rounded-xl border border-white/5">
                    "{review.quote}"
                  </p>
                </div>

                {/* Google Business Profile Response Block */}
                <div className="mt-6 pt-4 border-t border-white/10 bg-brand-gold/5 p-4 rounded-xl border border-brand-gold/15">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="text-[11px] font-black text-brand-gold uppercase tracking-wider">
                      Harsiddhi Construction (Owner Response):
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed italic">
                    "{review.ownerReply}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localized FAQ Section */}
      <section className="py-16 bg-gray-900/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-black text-brand-gold text-center uppercase tracking-wider mb-8">
              Frequently Asked Questions in {location.cityName}
            </h2>

            <div className="space-y-4">
              {location.localFaqs.map((faq, i) => (
                <div key={i} className="bg-black/60 p-6 rounded-2xl border border-white/10">
                  <h3 className="font-bold text-white text-base mb-2">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Sticky CTA Banner */}
      <section className="py-12 bg-gradient-to-r from-brand-gold/20 via-black to-brand-gold/20 border-t border-brand-gold/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            Planning Construction or Interior Work in {location.cityName}?
          </h2>
          <p className="text-xs sm:text-base text-gray-300 mt-2 max-w-2xl mx-auto">
            Get an instant cost estimate for your plot or book a free 1-on-1 consultation with our civil engineering experts.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/estimator"
              className="bg-brand-gold text-brand-dark font-black py-3.5 px-8 rounded-xl hover:bg-yellow-400 transition-all uppercase tracking-widest text-xs"
            >
              Open Cost Estimator Tool
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 text-white font-black py-3.5 px-8 rounded-xl hover:bg-emerald-500 transition-all uppercase tracking-widest text-xs"
            >
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocationLanding;
