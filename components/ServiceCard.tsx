
import React from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <Link to={`/services/${service.id}`} className="block group bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img src={service.imageUrl} alt={service.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mt-2 mb-2 group-hover:text-brand-gold transition-colors duration-300">{service.title}</h3>
        <p className="text-gray-400 text-sm">{service.shortDescription}</p>
         <span className="inline-block mt-4 text-brand-gold font-semibold group-hover:translate-x-1 transition-transform duration-300">
          Learn More &rarr;
        </span>
      </div>
    </Link>
  );
};

export default ServiceCard;
