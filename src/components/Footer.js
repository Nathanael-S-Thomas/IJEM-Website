import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Facebook', icon: 'f', url: '#' },
    { name: 'Twitter', icon: 't', url: '#' },
    { name: 'Instagram', icon: 'i', url: '#' },
    { name: 'YouTube', icon: 'y', url: '#' },
  ];

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/ministries', label: 'Ministries' },
    { path: '/events', label: 'Events' },
    { path: '/donation', label: 'Donation' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-ijem-blue text-white">
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Ministry Info */}
            <div className="space-y-4">
              {/* Logo */}
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-ijem-gold rounded-lg flex items-center justify-center shadow-lg">
                  <img 
                    src="/images/logo/ijem-logo.png" 
                    alt="IJEM Logo" 
                    className="w-10 h-10 object-contain"
                    onError={(e) => {
                      // Fallback to text if image not found
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <span className="text-ijem-blue font-bold text-xl hidden" style={{display: 'none'}}>
                    IJEM
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold">In Jesus Ever Ministries</h3>
                  <p className="text-ijem-gold text-sm">Raising a fruitful generation</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                To nurture and empower young individuals to grow as devoted disciples and manifest God's kingdom on Earth.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-ijem-gold">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-gray-300 hover:text-ijem-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-ijem-gold">Contact Us</h4>
              <div className="space-y-2 text-gray-300">
                <p className="flex items-center space-x-2">
                  <span className="text-ijem-gold">📞</span>
                  <span>+91 9946333012</span>
                </p>
                <p className="flex items-center space-x-2">
                  <span className="text-ijem-gold">✉️</span>
                  <span>ijemfornations@gmail.com</span>
                </p>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-4 pt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="w-10 h-10 bg-ijem-gold text-ijem-blue rounded-full flex items-center justify-center hover:bg-yellow-400 transition-colors duration-300"
                    aria-label={social.name}
                  >
                    <span className="font-bold uppercase">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 py-4">
        <div className="container-custom text-center">
          <p className="text-gray-400">
            © {currentYear} In Jesus Ever Ministries (IJEM). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
