
import React from 'react';
import { projects } from '../data/mockData';
import ProjectCard from '../components/ProjectCard';
import { projectsHeroUrl } from '../assets/images';

const Projects: React.FC = () => {
  return (
    <div>
        {/* Hero Section */}
        <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('${projectsHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white">Our Work</h1>
            </div>
        </div>

        {/* Projects Grid */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                        Explore a selection of our projects that showcase our dedication to quality, innovation, and client satisfaction.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    </div>
  );
};

export default Projects;
