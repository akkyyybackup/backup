import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  GraduationCap,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-[#1976D2] text-white overflow-hidden">
      {/* Wave Shape */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
  <svg
    className="relative block w-full h-16 "
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
  >
    <path
      fill="#ffffff"
      d="
        M0,80 
        C240,0 480,160 720,60 
        C960,-40 1200,160 1440,80 
        V0 H0 Z"
    />
  </svg>
</div>




      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* School Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-white p-2 rounded-full">
                <GraduationCap className="h-7 w-7 text-[#1976D2]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Om Sai Vidya Mandir</h3>
                <p className="text-blue-100">Excellence in Education</p>
              </div>
            </div>
            <p className="text-blue-100 mb-6 max-w-md leading-relaxed">
              Nurturing young minds with quality education, moral values, and
              holistic development to create future leaders and responsible
              citizens.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-[#1976D2] transition"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-[#1976D2] transition"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-[#1976D2] transition"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-blue-100 hover:text-white transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-blue-100 hover:text-white transition"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/admissions"
                  className="text-blue-100 hover:text-white transition"
                >
                  Admissions
                </Link>
              </li>
              <li>
                <Link
                  to="/facilities"
                  className="text-blue-100 hover:text-white transition"
                >
                  Facilities
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="text-blue-100 hover:text-white transition"
                >
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-4 text-blue-100">
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-yellow-300" />
                <span>+91-XXXXX-XXXXX</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-yellow-300" />
                <span>info@omsaividyamandir.edu</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-yellow-300 mt-1" />
                <span>
                  123 Education Street, Knowledge City, State - 123456
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/20 pt-6 text-center">
          <p className="text-blue-100 text-sm">
            © {new Date().getFullYear()} Om Sai Vidya Mandir. All rights
            reserved. | Building Future Leaders with Knowledge & Values
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
