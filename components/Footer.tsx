
import React from 'react';

interface FooterProps {
  companyName?: string;
  year?: number;
}

const Footer: React.FC<FooterProps> = ({ companyName = 'FLUX', year = new Date().getFullYear() }) => {
  return (
    <footer className="w-full bg-black border-t border-[#383737] py-12 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg tracking-widest mb-4">{companyName}</h3>
            <p className="text-gray-500 text-sm">Premium design templates & components for modern web</p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="/components" className="text-gray-500 text-sm hover:text-white transition-colors">Components</a></li>
              <li><a href="/templates" className="text-gray-500 text-sm hover:text-white transition-colors">Templates</a></li>
              <li><a href="/docs" className="text-gray-500 text-sm hover:text-white transition-colors">Documentation</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="/blog" className="text-gray-500 text-sm hover:text-white transition-colors">Blog</a></li>
              <li><a href="/guides" className="text-gray-500 text-sm hover:text-white transition-colors">Guides</a></li>
              <li><a href="/community" className="text-gray-500 text-sm hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/privacy" className="text-gray-500 text-sm hover:text-white transition-colors">Privacy</a></li>
              <li><a href="/terms" className="text-gray-500 text-sm hover:text-white transition-colors">Terms</a></li>
              <li><a href="/license" className="text-gray-500 text-sm hover:text-white transition-colors">License</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#383737] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© {year} {companyName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter" className="text-gray-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-0.25 11-4.5a17.86 17.86 0 01-6 2c.15-1 2-4 4-4.5 0-4.5-4.2-8.5-9.5-8.5z" /></svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="Github" className="text-gray-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.547 2.914 1.182.092-.916.35-1.546.636-1.903-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
