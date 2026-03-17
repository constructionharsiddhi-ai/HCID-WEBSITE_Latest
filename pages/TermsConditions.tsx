
import React from 'react';
import { contactHeroUrl } from '../assets/images';

const TermsConditions: React.FC = () => {
  return (
    <div className="text-white">
       {/* Hero Section */}
       <div className="relative bg-cover bg-center h-64" style={{ backgroundImage: `url('${contactHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
                <h1 className="text-3xl md:text-4xl font-extrabold text-white">Terms & Conditions</h1>
            </div>
        </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto prose prose-invert prose-lg text-gray-300">
            <p className="text-sm text-gray-500 mb-8">Last Updated: {new Date().toLocaleDateString()}</p>

            <h3 className="text-brand-gold">1. Introduction</h3>
            <p>
                Welcome to Harsiddhi Construction (A brand of <strong>Innovior Institute of Design</strong>). These Terms and Conditions govern your use of our website and services. By accessing or using our services, you agree to be bound by these terms. If you do not agree with any part of these terms, you must not use our services.
            </p>

            <h3 className="text-brand-gold">2. Services</h3>
            <p>
                Innovior Institute of Design provides construction, interior design, architectural planning, and consultancy services via the Harsiddhi Construction brand. All services are subject to a separate written contract or agreement specific to the project.
            </p>

            <h3 className="text-brand-gold">3. Payment Terms</h3>
            <p>
                Payments for our services must be made in accordance with the schedule agreed upon in your specific project contract. We accept payments via bank transfer, UPI, and other secure payment methods as indicated on our invoices or secure gateway.
            </p>

            <h3 className="text-brand-gold">4. No Refund Policy</h3>
            <p className="font-bold text-white bg-red-900/20 p-4 border-l-4 border-red-500 rounded-r-md">
                Please note that Innovior Institute of Design operates under a strict No Refund Policy. All booking amounts, consultancy fees, and advance payments are non-refundable and non-transferable under any circumstances. If any refund approved by the company it will take 7 working days to credit to your original source account.
            </p>

            <h3 className="text-brand-gold">5. Intellectual Property</h3>
            <p>
                All content, designs, architectural plans, and images displayed on this website or provided during service delivery are the intellectual property of Innovior Institute of Design unless otherwise stated. You may not use, reproduce, or distribute our content without prior written permission.
            </p>

            <h3 className="text-brand-gold">6. Limitation of Liability</h3>
            <p>
                Innovior Institute of Design shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of, or inability to access or use, the services or any content on the website.
            </p>

            <h3 className="text-brand-gold">7. Changes to Terms</h3>
            <p>
                We reserve the right to modify these terms at any time. We will provide notice of any significant changes by posting the new terms on this page.
            </p>

            <h3 className="text-brand-gold">8. Contact Us</h3>
            <p>
                If you have any questions about these Terms, please contact us at:<br/>
                Email: harsiddhiconstruction@gmail.com<br/>
                Phone: +91 91091 71402
            </p>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
