import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, ArrowLeft, Lock } from 'lucide-react';

export default function PrivacyPolicy() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 text-xs font-bold uppercase tracking-wider mb-4">
            <Shield className="w-3 h-3" /> Privacy Policy
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">TESSOVANTE SOLUTION PRIVATE LIMITED</h1>
          <p className="text-gray-500 text-sm">Last Updated: {currentDate}</p>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-blue max-w-none text-gray-600 space-y-8"
        >
          <p className="lead text-lg">
            <strong>TESSOVANTE SOLUTION PRIVATE LIMITED</strong> ("we", "our", "us") is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, and safeguard information shared through our website.
          </p>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">1. Information We Collect</h3>
            
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">a) Personal Information</h4>
              <ul className="list-disc pl-5 mb-4 space-y-1">
                <li>Name</li>
                <li>Email address</li>
                <li>Contact details</li>
                <li>Any information voluntarily submitted via forms</li>
              </ul>

              <h4 className="font-semibold text-gray-900 mb-2">b) Technical Information</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>IP address</li>
                <li>Browser and device details</li>
                <li>Pages visited and interaction data</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Information</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Respond to inquiries</li>
              <li>Improve website functionality</li>
              <li>Maintain internal records</li>
              <li>Ensure security and prevent misuse</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">3. Data Sharing</h3>
            <p>We do not sell or rent personal information. Data may be shared only when legally required or for essential operational purposes.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">4. Data Security</h3>
            <div className="flex items-start gap-3 p-4 bg-blue-50 text-blue-800 rounded-lg">
              <Lock className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="text-sm">We apply reasonable technical and organizational safeguards. However, absolute security cannot be guaranteed.</p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">5. Cookies</h3>
            <p>Basic cookies may be used to enhance website performance. Users may manage cookies through browser settings.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">6. Third-Party Links</h3>
            <p>We are not responsible for external websites linked from our platform.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">7. User Rights</h3>
            <p>Users may request access, correction, or deletion of personal data.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">8. Policy Updates</h3>
            <p>Updates will be reflected on this page with a revised date.</p>
          </section>

          <section className="border-t border-gray-100 pt-8 mt-12">
            <h3 className="text-xl font-bold text-gray-900 mb-2">9. Contact</h3>
            <p className="text-gray-900 font-medium">TESSOVANTE SOLUTION PRIVATE LIMITED</p>
            <p>Hyderabad, Telangana, India</p>
            <p>Email: <a href="mailto:Info@tessovantesol.in" className="text-blue-600 hover:underline">Info@tessovantesol.in</a></p>
          </section>

        </motion.div>
      </div>
    </div>
  );
}