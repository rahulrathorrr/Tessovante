import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, ArrowLeft, Scale } from 'lucide-react';

export default function TermsConditions() {
  const currentDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="bg-white min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors mb-8 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-gray-100 pb-8 mb-8"
        >
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold uppercase tracking-wider mb-4">
            <FileText className="w-3 h-3" /> Terms of Service
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">TESSOVANTE SOLUTION PRIVATE LIMITED</h1>
          <p className="text-gray-500 text-sm">Last Updated: {currentDate}</p>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 space-y-8"
        >
          {/* Section 1 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">1. Website Usage</h3>
            <p>Content is provided for informational purposes only and must not be misused.</p>
          </section>

          {/* Section 2 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">2. Intellectual Property</h3>
            <p>All website content is the property of TESSOVANTE SOLUTION PRIVATE LIMITED unless stated otherwise.</p>
          </section>

          {/* Section 3 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">3. Product & Service Information</h3>
            <p>Details may change as products evolve. Availability is not guaranteed.</p>
          </section>

          {/* Section 4 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">4. User Responsibilities</h3>
            <p>Users must not engage in illegal, harmful, or unauthorized activities while using our platform.</p>
          </section>

          {/* Section 5 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">5. Limitation of Liability</h3>
            <p>We are not liable for indirect damages, data loss, or service interruptions.</p>
          </section>

          {/* Section 6 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">6. External Links</h3>
            <p>We are not responsible for third-party content or policies linked from our website.</p>
          </section>

          {/* Section 7 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">7. Termination</h3>
            <p>Access may be restricted if terms are violated.</p>
          </section>

          {/* Section 8 */}
          <section>
            <div className="flex items-center gap-2 mb-2">
                <Scale className="w-5 h-5 text-gray-400" />
                <h3 className="text-lg font-bold text-gray-900">8. Governing Law</h3>
            </div>
            <p>These terms are governed by the laws of India.</p>
          </section>

          {/* Section 9 */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-2">9. Changes to Terms</h3>
            <p>Continued use implies acceptance of updated terms.</p>
          </section>

          {/* Section 10 */}
          <section className="bg-gray-50 p-6 rounded-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2">10. Contact</h3>
            <p className="font-semibold">TESSOVANTE SOLUTION PRIVATE LIMITED</p>
            <p>Hyderabad, Telangana, India</p>
          </section>

        </motion.div>
      </div>
    </div>
  );
}