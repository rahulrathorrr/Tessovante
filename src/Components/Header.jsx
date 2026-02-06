import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Hexagon, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


import logo from "../assets/logo.png"


export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Overview', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'What We Create', path: '/whatwebuild' },
        { name: 'Products', path: '/products' },
        { name: 'Capabilities', path: '/capabilities' },
        { name: 'Technology & Engineering', path: '/stack' },
        //{ name: 'Get In Touch', path: '/contact' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 border-b border-gray-200 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2 group">
                        {/* Logo Icon */}
                        <div className="relative flex items-center justify-center w-10 h-10">
                            {/* <div className="absolute inset-0 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors duration-300" /> */}
                            <img src={logo } className='h-12' alt="" />
                        </div>

                        {/* Company Name */}
                        <div className="flex flex-col justify-center">
                            <h1 className="text-gray-900 font-bold text-lg leading-none tracking-wide group-hover:text-blue-700 transition-colors duration-300">
                                TESSOVANTE
                            </h1>
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] leading-tight mt-1">
                                Solution Private Limited
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden xl:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="relative text-sm font-medium text-gray-600 hover:text-blue-700 transition-colors duration-200 group/link"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover/link:w-full" />
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <Link to={"/contact"} className="hidden md:flex items-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-900 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-lg shadow-blue-900/10 transition-all duration-300"
                        >
                            Get In Touch
                        </motion.button>
                    </Link>

                    {/* Mobile Menu Button */}
                    <div className="xl:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-600 hover:text-blue-700 focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="xl:hidden bg-white border-b border-gray-200 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                                >
                                    <div className="flex justify-between items-center">
                                        {link.name}
                                        <ChevronRight size={16} className="text-gray-400" />
                                    </div>
                                </Link>
                            ))}
                            <div className="pt-4 mt-4 border-t border-gray-100">
                                <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md">
                                    Connect With Us
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}