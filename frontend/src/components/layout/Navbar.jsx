import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Trash2 } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' },
    { path: '/dashboard', label: 'Dashboard' },
  ];

  const adminLinks = [
    { path: '/admin/services', label: 'Manage Services' },
    { path: '/admin/applications', label: 'Manage Applications' },
    { path: '/admin/reports', label: 'Reports & Analytics' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0099CC] to-[#00BCD4] rounded-full flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#0099CC] leading-tight">MODERN</span>
              <span className="text-xs text-gray-600 leading-tight">SANITATION SERVICES</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#0099CC] ${isActive(link.path) ? 'text-[#0099CC]' : 'text-gray-700'
                  }`}
              >
                {link.label}
              </Link>
            ))}


            {/* Admin Dropdown */}
            <div className="relative group">
              <button className="text-sm font-medium text-gray-700 hover:text-[#0099CC] flex items-center gap-1 transition-colors">
                Admin
              </button>
              <div className="absolute top-full right-0 w-48 bg-white rounded-xl shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
                {adminLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0099CC]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/apply"
              className="px-6 py-2 bg-[#0099CC] text-white rounded-full text-sm font-medium hover:bg-[#0088BB] transition-colors"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-[#0099CC]"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium transition-colors hover:text-[#0099CC] ${isActive(link.path) ? 'text-[#0099CC]' : 'text-gray-700'
                    }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="border-t pt-4 mt-2">
                <p className="px-4 text-xs font-semibold text-gray-400 uppercase mb-2">Admin Portal</p>
                {adminLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 text-sm font-medium transition-colors hover:text-[#0099CC] ${isActive(link.path) ? 'text-[#0099CC]' : 'text-gray-700'
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <Link
                to="/apply"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2 bg-[#0099CC] text-white rounded-full text-sm font-medium hover:bg-[#0088BB] transition-colors text-center"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}