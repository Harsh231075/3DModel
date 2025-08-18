

'use client';

import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-0">

          {/* Company Info */}
          <div className="text-center md:flex-1">
            <div className="flex items-center justify-center mb-2">
              <Image
                src="/logo/vignamlabs_logo.jpeg"
                alt="Vignam Labs"
                width={32}
                height={32}
                className="rounded-lg object-cover mr-2"
              />
              <div className="text-xl md:text-2xl font-bold text-blue-400">
                Vignam Labs
              </div>
            </div>
            <p className="text-sm text-gray-300 max-w-xs mx-auto">
              Precision CNC Parts • Fast Delivery
            </p>
          </div>

          {/* Founder */}
          <div className="text-center md:flex-1">
            <h4 className="text-sm font-semibold text-blue-400 mb-1">Founder</h4>
            <p className="text-sm text-gray-300">Vibhanshu Sharma</p>
          </div>

          {/* Contact */}
          <div className="text-center md:flex-1">
            <h4 className="text-sm font-semibold text-blue-400 mb-1">Contact</h4>
            <div className="text-sm text-gray-300">
              <p>vibhanshu@vignam.in</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-xs md:text-sm text-gray-400">
            <div>
              © {currentYear} Vignam Labs. All rights reserved.
            </div>
            <div>
              Created by ❤️ <span className="text-blue-400 font-medium">Harsh Singh Baghel</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;