
import React from 'react';
import { contactHeroUrl } from '../assets/images';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="text-white">
       {/* Hero Section */}
       <div className="relative bg-cover bg-center h-64" style={{ backgroundImage: `url('${contactHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
                <h1 className="text-3xl md:text-4xl font-extrabold text-white">Privacy Policy</h1>
            </div>
        </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto prose prose-invert prose-lg text-gray-300">
            <p className="text-sm text-gray-500 mb-8">Last Updated: {new Date().toLocaleDateString()}</p>

            <p>
                This Privacy Policy applies to Harsiddhi Construction, a brand name of <strong>Innovior Institute of Design</strong>.
            </p>

            <h3 className="text-brand-gold">1. Information We Collect</h3>
            <p>
                We collect information that you voluntarily provide to us when you fill out forms on our website (such as the Cost Estimator, Contact Form, or Payment Form). This may include:
            </p>
            <ul className="list-disc pl-5 space-y-2">
                <li>Name, Email Address, and Phone Number.</li>
                <li>Project details, location, and specific construction requirements.</li>
                <li>Payment details (processed securely via third-party gateways like PhonePe).</li>
            </ul>

            <h3 className="text-brand-gold">2. How We Use Your Information</h3>
            <p>
                We use the information we collect to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
                <li>Provide, operate, and maintain our services.</li>
                <li>Process your transactions and manage your orders.</li>
                <li>Communicate with you, including responding to your inquiries and providing updates on your projects.</li>
                <li>Improve our website and customer service.</li>
            </ul>

            <h3 className="text-brand-gold">3. Data Security</h3>
            <p>
                We implement a variety of security measures to maintain the safety of your personal information. However, please remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure.
            </p>

            <h3 className="text-brand-gold">4. Third-Party Disclosure</h3>
            <p>
                We do not sell, trade, or otherwise transfer your Personally Identifiable Information to outside parties unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
            </p>

            <h3 className="text-brand-gold">5. Third-Party Links</h3>
            <p>
                Our website may contain links to other websites (e.g., social media, payment gateways). We are not responsible for the privacy practices or the content of such third-party websites.
            </p>

            <h3 className="text-brand-gold">6. Consent</h3>
            <p>
                By using our website, you hereby consent to our Privacy Policy and agree to its terms with Innovior Institute of Design.
            </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
