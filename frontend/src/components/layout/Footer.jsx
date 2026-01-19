import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Trash2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0099CC] to-[#00BCD4] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Trash2 className="w-6 h-6 text-[#0099CC]" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">MODERN</span>
                <span className="text-xs leading-tight">SANITATION SERVICES</span>
              </div>
            </div>
            <p className="text-sm text-white/90">
              Bringing Sanitation Closer to the Community
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-white/90 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-white/90 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-white/90 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-white/90 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-white/90">
                  <div>+265 (0) 884 226 573</div>
                  <div>+265 (0) 882 242 344</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:modernsanitationservices@gmail.com" className="text-sm text-white/90 hover:text-white">
                  modernsanitationservices@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-bold mb-4">Physical Address</h3>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <address className="text-sm text-white/90 not-italic">
                Area 4, Modern Sanitation Services,<br />
                Off Chilambula Road,<br />
                Royal Tiles Building,<br />
                Plot # 4/330, Lilongwe
              </address>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-sm text-white/90">
            © {new Date().getFullYear()} Modern Sanitation Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}