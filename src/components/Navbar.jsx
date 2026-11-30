import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navItems = [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About' },
        { to: '/projects', label: 'Projects' },
        { to: '/contact', label: 'Contact' },
    ];

    const linkClass = ({ isActive }) =>
        `block px-3 py-2 rounded-md text-sm font-medium transition ${isActive
            ? 'bg-indigo-600 text-white'
            : 'text-slate-700 hover:bg-slate-100 hover:text-indigo-600'
        }`;

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-lg font-bold text-slate-900 tracking-tight">
                        Joeshua<span className="text-indigo-600">.dev</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav aria-label="Main Navigation" className="hidden md:flex space-x-2">
                        {navItems.map((item) => (
                            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-expanded={menuOpen}
                        aria-label="Toggle navigation menu"
                        className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Nav */}
                {menuOpen && (
                    <nav aria-label="Mobile Navigation" className="md:hidden pb-4 space-y-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === '/'}
                                onClick={() => setMenuOpen(false)}
                                className={linkClass}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
}