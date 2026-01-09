import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-tr from-[#004a99] to-[#0072bc] rounded-xl flex items-center justify-center">
                        <Users className="text-white" size={24} />
                    </div>
                    <span className="text-2xl font-extrabold text-[#004a99] tracking-tight">AgileOrbit</span>
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <Link href="/" className="pill-button pill-button-primary flex items-center gap-2">
                        Elevate Standup
                    </Link>
                    <Link href="/dashboard" className="pill-button pill-button-outline flex items-center gap-2">
                        <LayoutDashboard size={18} />
                        Intelligence Dashboard
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
