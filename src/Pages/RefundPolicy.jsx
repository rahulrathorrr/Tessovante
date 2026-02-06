import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, ArrowLeft, RefreshCcw, CheckCircle2, XCircle } from 'lucide-react';

export default function RefundPolicy() {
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
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold uppercase tracking-wider mb-4">
            <RefreshCcw className="w-3 h-3" /> Refund Policy
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">TESSOVANTE SOLUTION PRIVATE LIMITED</h1>
          <p className="text-gray-500 text-sm">Last Updated: {currentDate}</p>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 space-y-10"
        >
          {/* Section 1 */}
          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">1. Digital Products & Services</h3>
            <p>Refunds are generally not guaranteed once access or work has started due to the nature of digital goods and services.</p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Section 2: Eligible */}
            <section className="bg-green-50 p-6 rounded-xl border border-green-100">
              <h3 className="text-lg font-bold text-green-900 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> 2. Eligible Refund Cases
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-green-800">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></span>
                  Duplicate payments
                </li>
                <li className="flex items-start gap-2 text-sm text-green-800">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></span>
                  Service not initiated after payment
                </li>
                <li className="flex items-start gap-2 text-sm text-green-800">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></span>
                  Unresolvable technical access issues
                </li>
              </ul>
            </section>

            {/* Section 3: Non-Refundable */}
            <section className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h3 className="text-lg font-bold text-red-900 mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5" /> 3. Non-Refundable Cases
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-red-800">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></span>
                  Services already delivered
                </li>
                <li className="flex items-start gap-2 text-sm text-red-800">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></span>
                  Change of mind after initiation
                </li>
                <li className="flex items-start gap-2 text-sm text-red-800">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></span>
                  Delays due to incomplete client input
                </li>
              </ul>
            </section>
          </div>

          {/* Section 4 */}
          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">4. Refund Requests</h3>
            <p>Requests must include transaction details and justification. Please contact our support team to initiate a request.</p>
          </section>

          {/* Section 5 */}
          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">5. Processing</h3>
            <div className="flex items-center gap-3 p-4 border border-gray-100 rounded-lg">
                <CreditCard className="w-5 h-5 text-indigo-500" />
                <p>Approved refunds are processed via the original payment method.</p>
            </div>
          </section>

          {/* Section 6 */}
          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-3">6. Policy Updates</h3>
            <p>Policy changes will be posted on this page.</p>
          </section>

          {/* Section 7 */}
          <section className="border-t border-gray-100 pt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">7. Contact</h3>
            <p className="font-semibold">TESSOVANTE SOLUTION PRIVATE LIMITED</p>
            <p>Hyderabad, Telangana, India</p>
          </section>

        </motion.div>
      </div>
    </div>
  );
}