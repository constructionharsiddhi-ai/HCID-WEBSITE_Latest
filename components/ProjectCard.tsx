
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Link to={`/projects/${project.id}`} className="block group bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
      </div>
      <div className="p-6">
        <p className="text-sm text-brand-gold font-semibold uppercase tracking-wider">{project.category}</p>
        <h3 className="text-xl font-bold text-white mt-2 mb-2 group-hover:text-brand-gold transition-colors duration-300">{project.title}</h3>
        <p className="text-gray-400 text-sm">{project.description}</p>
      </div>
    </Link>
  );
};

export default ProjectCard;
