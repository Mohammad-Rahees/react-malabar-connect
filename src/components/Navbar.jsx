import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const baseClasses = "text-text-muted hover:text-primary transition-colors duration-300 font-medium no-underline";
    const activeClasses = "text-primary relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary after:rounded-sm";

    return (
        <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border px-8 py-4">
            <div className="max-w-[1200px] mx-auto flex justify-between items-center">
                <NavLink to="/" className="text-2xl font-bold text-primary no-underline">
                    Malabar Connect
                </NavLink>
                <div className="flex gap-8">
                    <NavLink
                        to="/"
                        className={({ isActive }) => (isActive ? `${baseClasses} ${activeClasses}` : baseClasses)}
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => (isActive ? `${baseClasses} ${activeClasses}` : baseClasses)}
                    >
                        About
                    </NavLink>
                    <NavLink
                        to="/users"
                        className={({ isActive }) => (isActive ? `${baseClasses} ${activeClasses}` : baseClasses)}
                    >
                        Users
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
