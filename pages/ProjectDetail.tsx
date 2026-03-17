import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/mockData';
import NotFound from './NotFound';
import ImageCarousel from '../components/ImageCarousel';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === Number(id));

  if (!project) {
    return <NotFound />;
  }

  return (
    <div className="text-white">
      {/* Hero Section */}
      <div className="relative bg-cover bg-center h-[60vh]" style={{ backgroundImage: `url(${project.imageUrl})` }}>
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-center p-4">
          <p className="text-brand-gold font-semibold uppercase tracking-widest">{project.category}</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-2">{project.title}</h1>
        </div>
      </div>

      {/* Project Details */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-brand-gold mb-4">Project Overview</h2>
            <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300">
              <p>{project.description}</p>
            </div>
          </div>
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-brand-gold border-b border-gray-700 pb-3 mb-4">Project Details</h3>
              <ul className="space-y-3 text-gray-300">
                {project.details.map((detail, index) => (
                  <li key={index} className="flex items-center">
                    <svg className="h-5 w-5 text-brand-gold mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-brand-gold mb-8 text-center">Gallery</h2>
          <ImageCarousel images={project.gallery} />
        </div>
        
        <div className="mt-16 text-center">
             <Link to="/projects" className="text-brand-gold font-semibold hover:text-yellow-300 transition-colors">
              &larr; Back to All Projects
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;