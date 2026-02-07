import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, Phone, MessageSquare, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    requestType: 'Custom Software Development', // Default Value
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', requestType: 'Custom Software Development', message: '' });
      
      // Hide success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* 1. HERO / HEADER SECTION */}
      <section className="bg-blue-600 py-16 lg:py-24 text-center text-white relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Let's Build Together</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you have a specific project in mind or just want to explore technical possibilities, 
              our engineering team is ready to listen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. MAIN CONTENT (INFO & FORM) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 mb-20 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
          
          {/* LEFT: Contact Information */}
          <div className="lg:w-1/3 bg-gray-50 p-10 border-r border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-8">Contact Information</h3>
            
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 text-blue-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Our Office</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    2-5-269/a, Indranagar, Yousufguda,<br />
                    Hyderabad, Khairatabad,<br />
                    Telangana, India - 500045
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 text-blue-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Email Us</h4>
                  <a href="mailto:Info@tessovantesol.in" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
                    Info@tessovantesol.in
                  </a>
                  <p className="text-xs text-gray-400 mt-1">We usually reply within 24 hours.</p>
                </div>
              </div>

              {/* Call / Support */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 text-blue-600">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Support</h4>
                  <p className="text-gray-600 text-sm">
                    Have technical questions? Our team is here to help clarify your requirements.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote Card */}
            <div className="mt-12 p-6 bg-blue-600 rounded-xl text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <MessageSquare size={64} />
               </div>
               <p className="italic text-blue-100 text-sm relative z-10">
                 "Great engineering starts with a clear conversation. Tell us what you want to build."
               </p>
            </div>
          </div>


          {/* RIGHT: Contact Form */}
          <div className="lg:w-2/3 p-10 lg:p-16">
            
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h2>
              <p className="text-gray-500 text-sm">Fill out the form below and we'll get back to you shortly.</p>
            </div>

            {/* Custom Success Message (No Browser Alert) */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, mb: 0 }}
                  animate={{ opacity: 1, height: 'auto', mb: 24 }}
                  exit={{ opacity: 0, height: 0, mb: 0 }}
                  className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3 overflow-hidden"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-green-800 text-sm">Message Sent Successfully!</h4>
                    <p className="text-green-700 text-sm mt-1">
                      Thank you for reaching out. Our team will review your request and contact you at {formData.email}.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              {/* Request Type (Context) */}
              <div className="space-y-2">
                <label htmlFor="requestType" className="text-sm font-semibold text-gray-700">What is this regarding?</label>
                <div className="relative">
                  <select 
                    id="requestType" 
                    name="requestType" 
                    value={formData.requestType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all outline-none appearance-none cursor-pointer"
                  >
                    <option>Custom Software Development</option>
                    <option>Product Inquiry (InsightAI / LeadFlow)</option>
                    <option>Technical Consultation</option>
                    <option>Partnership Proposal</option>
                    <option>Careers / Hiring</option>
                    <option>Other</option>
                  </select>
                  {/* Custom Arrow for Select */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Helping us understand your request allows us to route it to the right engineer.</p>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-gray-700">Project Details / Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all outline-none resize-none"
                  placeholder="Tell us a bit about what you are looking to build or solve..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 shadow-lg ${
                  isSubmitting 
                    ? 'bg-blue-400 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-900/20 active:scale-[0.99]'
                }`}
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>Send Message <Send className="w-4 h-4" /></>
                )}
              </button>

            </form>
          </div>

        </div>
      </section>
    </div>
  );
}