import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { services, projects } from '../data/mockData';
import NotFound from './NotFound';
import ProjectCard from '../components/ProjectCard';
import ImageCarousel from '../components/ImageCarousel';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = services.find(s => s.id === Number(id));

  if (!service) {
    return <NotFound />;
  }

  // WhatsApp link for custom quote
  const whatsappUrl = `https://wa.me/919109171402?text=${encodeURIComponent(`Hello, I'm interested in a custom quote for ${service.title}.`)}`;

  // Projects section hidden temporarily
  const relatedProjects: any[] = []; 

  return (
    <div className="text-white">
        {/* Hero Section */}
        <div className="relative bg-cover bg-center h-96" style={{ backgroundImage: `url(${service.imageUrl})` }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-center text-white p-4">{service.title}</h1>
            </div>
        </div>

        {/* Service Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-4xl mx-auto">
                <div className="bg-gray-900/40 p-6 rounded-lg border border-brand-gold/30 mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                        <h2 className="text-brand-gold font-bold text-lg uppercase tracking-wider">Estimated Cost</h2>
                        <p className="text-2xl font-bold text-white">{service.priceRange}</p>
                    </div>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-brand-gold text-brand-dark font-bold py-2 px-6 rounded-md hover:bg-yellow-400 transition-colors duration-300">
                        Get Custom Quote
                    </a>
                </div>

                <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300 mb-16">
                    <p className="lead text-xl text-gray-300">{service.shortDescription}</p>
                    <p>{service.longDescription}</p>
                    <p className="text-sm italic text-gray-400 mt-4">
                        *Note: Final pricing is determined after a detailed site assessment and requirement analysis. Prices listed are indicative of our standard service range.
                    </p>
                </div>
            </div>
        </div>

        {/* Visual Showcase Section */}
        {(relatedProjects.length > 0 || (service.gallery && service.gallery.length > 0)) && (
            <div className="bg-gray-900/50 backdrop-blur-sm py-16 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-brand-gold sm:text-4xl">Visual Showcase</h2>
                        <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                            See our expertise in action. Explore projects we've completed under this service and browse our gallery for inspiration.
                        </p>
                    </div>
                    {relatedProjects.length > 0 && (
                        <div className="mb-16">
                            <h3 className="text-2xl font-bold text-white mb-8 text-center">Related Projects</h3>
                            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
                                {relatedProjects.map(project => (
                                    <ProjectCard key={project.id} project={project} />
                                ))}
                            </div>
                        </div>
                    )}
                    {service.gallery && service.gallery.length > 0 && (
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-8 text-center">Service Gallery</h3>
                            <ImageCarousel images={service.gallery} />
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* Other Services */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-4xl mx-auto">
                 <div className="pt-8 border-t border-gray-800">
                    <h3 className="text-2xl font-bold text-brand-gold mb-8 text-center">Other Services</h3>
                    <div className="flex overflow-x-auto space-x-6 pb-4">
                        {services.filter(s => s.id !== service.id).map(otherService => (
                            <Link 
                                key={otherService.id} 
                                to={`/services/${otherService.id}`} 
                                className="flex-shrink-0 w-64 sm:w-72 bg-gray-900 p-6 rounded-lg hover:bg-gray-800 transition-all duration-300 text-center flex flex-col justify-center shadow-lg hover:shadow-brand-gold/20 transform hover:-translate-y-1"
                            >
                                <h4 className="font-semibold text-white text-lg">{otherService.title}</h4>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ServiceDetail;