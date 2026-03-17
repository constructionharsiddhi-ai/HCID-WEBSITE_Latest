
import React from 'react';
import { contactHeroUrl } from '../assets/images';

const RefundPolicy: React.FC = () => {
  return (
    <div className="text-white">
       {/* Hero Section */}
       <div className="relative bg-cover bg-center h-64" style={{ backgroundImage: `url('${contactHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
                <h1 className="text-3xl md:text-4xl font-extrabold text-white">Refund Policy</h1>
            </div>
        </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto prose prose-invert prose-lg text-gray-300">
            <div className="bg-red-900/30 border border-red-700 p-6 rounded-lg mb-10 text-center">
                <h2 className="text-2xl font-bold text-white m-0">No Refund Policy</h2>
                <p className="text-gray-300 mt-2">
                    Please read this policy carefully before making any payments to Innovior Institute of Design (Harsiddhi Construction).
                </p>
            </div>

            <h3 className="text-brand-gold">1. General Policy</h3>
            <p>
                At Harsiddhi Construction, we are committed to providing exceptional service and expertise. Due to the nature of our business—which involves significant upfront allocation of resources, manpower planning, and time investment—we maintain a strict <strong>No Refund Policy</strong>.
            </p>

            <h3 className="text-brand-gold">2. Non-Refundable Payments</h3>
            <p>The following payments are strictly non-refundable:</p>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Booking Amounts / Token Money:</strong> Payments made to reserve a slot, schedule a service, or book a consultation.</li>
                <li><strong>Consultancy Fees:</strong> Fees paid for site visits, architectural drawings, Vastu consultation, or cost estimation services.</li>
                <li><strong>Advance Payments:</strong> Mobilization advances paid for construction or interior projects.</li>
            </ul>

            <h3 className="text-brand-gold">3. Project Cancellations</h3>
            <p>
                If a client chooses to cancel a project after the agreement has been signed or work has commenced, no refunds will be issued for amounts already paid. In certain cases, depending on the stage of the project, the client may be liable for additional costs incurred by Harsiddhi Construction up to the point of cancellation.
            </p>

            <h3 className="text-brand-gold">4. Exceptions & Processing</h3>
            <p>
                Exceptions to this policy are rare and will only be considered if explicitly stated in a specific written contract signed by both Harsiddhi Construction and the client. <strong>If any refund approved by the company it will take 7 working days to credit to your original source account.</strong>
            </p>

            <h3 className="text-brand-gold">5. Contact</h3>
            <p>
                If you have any concerns regarding a payment, please contact our accounts team immediately before proceeding with the transaction.<br/>
                Phone: +91 91091 71402
            </p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
