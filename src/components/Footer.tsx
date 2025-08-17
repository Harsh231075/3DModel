/*
 * Classic Footer Component
 * Made By Harsh Singh Baghel
 */

'use client';

import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/features', label: 'Features' },
    { href: '/contact', label: 'Contact' },
  ];

  const services = [
    { href: '/services/web-design', label: 'Web Design' },
    { href: '/services/development', label: 'Development' },
    { href: '/services/consulting', label: 'Consulting' },
    { href: '/services/support', label: 'Support' },
  ];

  const legal = [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/cookies', label: 'Cookie Policy' },
    { href: '/disclaimer', label: 'Disclaimer' },
  ];

  const socialLinks = [
    { href: '#', label: 'Facebook', icon: 'facebook' },
    { href: '#', label: 'Twitter', icon: 'twitter' },
    { href: '#', label: 'LinkedIn', icon: 'linkedin' },
    { href: '#', label: 'Instagram', icon: 'instagram' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 border-t-4 border-gray-700">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-2xl font-serif font-bold text-white tracking-wide">
              MyLogo
            </div>
            <p className="text-gray-400 leading-relaxed">
              Creating exceptional digital experiences with timeless design and cutting-edge technology.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center">
                <span className="font-medium text-gray-300">Email:</span>
                <span className="ml-2">contact@mylogo.com</span>
              </p>
              <p className="flex items-center">
                <span className="font-medium text-gray-300">Phone:</span>
                <span className="ml-2">+1 (555) 123-4567</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-semibold text-white uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-semibold text-white uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-semibold text-white uppercase tracking-wider">
                Legal
              </h3>
              <ul className="space-y-2">
                {legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 block text-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-semibold text-white uppercase tracking-wider">
                Follow Us
              </h3>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 hover:border-gray-600 transition-all duration-300"
                    aria-label={social.label}
                  >
                    {social.icon === 'facebook' && 'f'}
                    {social.icon === 'twitter' && 't'}
                    {social.icon === 'linkedin' && 'in'}
                    {social.icon === 'instagram' && 'ig'}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © {currentYear} MyLogo. All rights reserved.
            </div>
            <div className="text-sm text-gray-400">
              Made By{' '}
              <span className="text-white font-medium">Harsh Singh Baghel</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors duration-300">
                Sitemap
              </Link>
              <Link href="/rss" className="text-gray-400 hover:text-white transition-colors duration-300">
                RSS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;