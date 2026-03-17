
import React, { useState } from 'react';
import { jobOpenings } from '../data/mockData';
import { JobOpening } from '../types';
import JobApplicationModal from '../components/JobApplicationModal';
import { careersHeroUrl } from '../assets/images';

const JobOpeningCard: React.FC<{ job: JobOpening, onApply: (job: JobOpening) => void }> = ({ job, onApply }) => (
    <div className="bg-gray-900 p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-brand-gold/20 hover:-translate-y-1">
        <h3 className="text-xl font-bold text-brand-gold">{job.title}</h3>
        <p className="text-gray-400 mt-1">{job.location}</p>
        <p className="mt-4 text-gray-300 text-sm">{job.description}</p>
        <button onClick={() => onApply(job)} className="mt-6 bg-brand-gold text-brand-dark font-bold py-2 px-6 rounded-md hover:bg-yellow-400 transition-colors duration-300">
            Apply Now
        </button>
    </div>
);


const Careers: React.FC = () => {
    const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    const handleApplyClick = (job: JobOpening) => {
        setSelectedJob(job);
    };

    const handleCloseModal = () => {
        setSelectedJob(null);
    };

    // Mock submission handler
    const handleFormSubmit = async (formData: FormData) => {
        // In a real application, you would send this data to a server or email service.
        console.log('Submitting application...');
        for (let [key, value] of formData.entries()) {
            console.log(`${key}:`, value instanceof File ? `${value.name} (${value.size} bytes)` : value);
        }

        // Simulate network request
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log('Application submitted successfully!');
        handleCloseModal();
        setShowSuccessMessage(true);
        // Hide success message after a few seconds
        setTimeout(() => setShowSuccessMessage(false), 5000);
    };

  return (
    <div>
        {/* Hero Section */}
        <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('${careersHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center">Join Our Team</h1>
            </div>
        </div>

        {/* Why Join Us Section */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-brand-gold sm:text-4xl">Build Your Future With Us</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-400">
                        At Harsiddhi Construction, we believe our people are our greatest asset. We foster a collaborative environment where innovation, growth, and excellence are at the core of everything we do.
                    </p>
                </div>
            </div>
        </section>

        {showSuccessMessage && (
            <div className="fixed top-24 right-6 bg-green-600 text-white py-3 px-6 rounded-lg shadow-lg z-[100] animate-fade-in-out">
                Application submitted successfully!
            </div>
        )}

        {selectedJob && (
            <JobApplicationModal job={selectedJob} onClose={handleCloseModal} onSubmit={handleFormSubmit} />
        )}

        {/* Job Openings Section */}
        <section className="py-16 sm:py-24 bg-gray-900/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-brand-gold sm:text-4xl">Current Openings</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                        Find your next career opportunity with a team that's building the future.
                    </p>
                </div>
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {jobOpenings.map(job => <JobOpeningCard key={job.id} job={job} onApply={handleApplyClick} />)}
                </div>
            </div>
        </section>
    </div>
  );
};

export default Careers;
