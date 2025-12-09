import React, { useState } from 'react'
import { FaUser, FaLaptopCode } from "react-icons/fa";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const closeMobileMenu = () => setMobileMenuOpen(false);

    const handleWhatsapp = () => {
        window.open(
            "https://wa.me/7510197959?text=Hello%20Yadhu",
            "_blank"
        );
    }
    return (
        <header className="w-full fixed top-0 left-0 z-50 bg-emerald-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">

                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-400 rounded-full flex items-center justify-center text-white">
                        <FaUser className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-base sm:text-lg font-semibold text-gray-900">YADHU</span>
                </div>

                <nav className="hidden md:flex items-center gap-6 lg:gap-10 text-gray-700 font-medium">
                    <a href="#hello" className="hover:text-emerald-500 transition">Hello</a>
                    <a href="#about" className="hover:text-emerald-500 transition">About</a>
                    <a href="#services" className="hover:text-emerald-500 transition">Services</a>
                    <a href="#portfolio" className="hover:text-emerald-500 transition">Work</a>
                    <a href="#contact" className="hover:text-emerald-500 transition">Contact</a>
                </nav>

                <button className="hidden md:flex items-center gap-2 border-2 border-emerald-400 text-emerald-500 px-4 lg:px-6 py-2 rounded-full font-semibold hover:bg-emerald-400 hover:text-white transition text-sm"
                    onClick={handleWhatsapp}
                >
                    <IoChatbubbleEllipsesOutline className="text-lg" />
                    LET'S TALK
                </button>

                <button
                    className="md:hidden text-gray-700"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <IoClose className="w-7 h-7" /> : <HiMenuAlt3 className="w-7 h-7" />}
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
                    <nav className="flex flex-col px-4 py-4 gap-4">
                        <a href="#hello" onClick={closeMobileMenu} className="text-gray-700 font-medium hover:text-emerald-500 transition py-2">Hello</a>
                        <a href="#about" onClick={closeMobileMenu} className="text-gray-700 font-medium hover:text-emerald-500 transition py-2">About</a>
                        <a href="#services" onClick={closeMobileMenu} className="text-gray-700 font-medium hover:text-emerald-500 transition py-2">Services</a>
                        <a href="#portfolio" onClick={closeMobileMenu} className="text-gray-700 font-medium hover:text-emerald-500 transition py-2">Work</a>
                        <a href="#contact" onClick={closeMobileMenu} className="text-gray-700 font-medium hover:text-emerald-500 transition py-2">Contact</a>
                        <button className="flex items-center justify-center gap-2 border-2 border-emerald-400 text-emerald-500 px-6 py-2 rounded-full font-semibold hover:bg-emerald-400 hover:text-white transition mt-2"  onClick={handleWhatsapp}>
                            <IoChatbubbleEllipsesOutline className="text-lg" />
                            LET'S TALK
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
}

export default Header