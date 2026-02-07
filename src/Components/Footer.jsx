import React from 'react';
import { Link } from 'react-router-dom';
import { Hexagon, Mail, MapPin, Phone } from 'lucide-react';

import logo from "../assets/logo.png"

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#050505] text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* COLUMN 1: Brand & Description */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2 group w-fit">
                            <img src={logo} className='h-12' alt="" />
                            <div className="flex flex-col">
                                <span className="text-xl font-bold tracking-wide text-white">TESSOVANTE</span>
                                <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em]">Solution Pvt. Ltd.</span>
                            </div>
                        </Link>

                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                            A builder-driven technology startup focused on building modern software systems
                            that combine strong engineering practices with intelligent, AI-assisted workflows.
                        </p>
                    </div>

                    {/* COLUMN 2: Quick Links */}
                    <div>
                        <h4 className="font-bold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li>
                                <Link to="/about" className="hover:text-blue-400 transition-colors">Who We Are</Link>
                            </li>
                            <li>
                                <Link to="/capabilities" className="hover:text-blue-400 transition-colors">Capabilities</Link>
                            </li>
                            <li>
                                <Link to="/products" className="hover:text-blue-400 transition-colors">Our Products</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link>
                            </li>
                        </ul>
                    </div>

                    {/* COLUMN 3: Contact Info (Address & Email) */}
                    <div>
                        <h4 className="font-bold text-white mb-6">Contact Information</h4>
                        <ul className="space-y-6 text-sm text-gray-400">

                            {/* Address */}
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <span className="leading-relaxed">
                                    2-5-269/a, Indranagar, Yousufguda,<br />
                                    Hyderabad, Khairatabad,<br />
                                    Telangana, India - 500045
                                </span>
                            </li>

                            {/* Email */}
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                <a href="mailto:Info@tessovantesol.in" className="hover:text-white transition-colors">
                                    Info@tessovantesol.in
                                </a>
                            </li>

                        </ul>
                    </div>

                </div>

                {/* BOTTOM BAR: Copyright & Legal Links */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">

                    <p>© {currentYear} Tessovante Solution Pvt. Ltd. All rights reserved.</p>

                    <div className="flex gap-8">
                        <Link to="/privacy-policy" className="hover:text-gray-300 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link to="/terms-conditions" className="hover:text-gray-300 transition-colors">
                            Terms & Conditions
                        </Link>
                        <Link to="/refund" className="hover:text-gray-300 transition-colors">
                            Refund Policy
                        </Link>
                    </div>

                </div>

            </div>
        </footer>
    );
}