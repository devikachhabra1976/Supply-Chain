import React from 'react';
import { Palette, Mail, MapPin, Phone, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: 'Features', href: '#features' },
      { label: 'How it Works', href: '#how-it-works' },
      { label: 'Modules', href: '#modules' },
      { label: 'Pricing', href: '#pricing' },
    ],
    company: [
      { label: 'About', href: '#about' },
      { label: 'Blog', href: '#blog' },
      { label: 'Careers', href: '#careers' },
      { label: 'Contact', href: '#contact' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Cookies', href: '#cookies' },
      { label: 'Sitemap', href: '#sitemap' },
    ],
  };

  const socialLinks = [
    { icon: 'linkedin', href: '#', label: 'LinkedIn' },
    { icon: 'twitter', href: '#', label: 'Twitter' },
    { icon: 'facebook', href: '#', label: 'Facebook' },
  ];

  const getSocialIcon = (iconName) => {
    const baseProps = {
      size: 20,
      'aria-hidden': 'true',
      className: 'text-slate-400 hover:text-slate-600 transition-colors',
    };

    switch (iconName) {
      case 'linkedin':
        return <Linkedin {...baseProps} />;
      case 'twitter':
        return <Twitter {...baseProps} />;
      case 'facebook':
        return <Facebook {...baseProps} />;
      default:
        return null;
    }
  };

  return (
    <footer
      className="w-full bg-slate-950 text-slate-300"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Palette size={18} className="text-white" />
              </div>
              <span className="font-bold text-lg text-white">Modern Colours</span>
            </div>

            <p className="text-sm text-slate-400 mb-6">
              Smart supply chain management for the paint industry.
            </p>

            {/* Contact */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-teal-500" />
                <a href="mailto:hello@moderncolours.com" className="hover:text-white">
                  hello@moderncolours.com
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-teal-500" />
                <a href="tel:+919876543210" className="hover:text-white">
                  +91 98765 43210
                </a>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-teal-500 mt-0.5" />
                <div>
                  <p>Sector 35, Chandigarh</p>
                  <p>Punjab, India 160035</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="p-2 hover:bg-slate-800 rounded-lg"
                >
                  {getSocialIcon(link.icon)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} Modern Colours Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-sm text-slate-500">
              Built for dealer–distributor–retailer workflows in India.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 text-center">
            <p className="text-xs text-slate-600 mb-4">
              Made with ❤️ for the paint supply chain
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-xs text-slate-500">
              {['ISO 27001 Certified', 'GDPR Compliant', 'SOC 2 Verified'].map((item) => (
                <span key={item} className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
