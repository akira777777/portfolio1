import React, { useState } from 'react';

interface ContactWindowProps {
  isMobile?: boolean;
}

export const ContactWindow: React.FC<ContactWindowProps> = ({ isMobile = false }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const windowClass = isMobile
    ? 'w-[358px] h-[691px] px-4 pb-6 gap-6'
    : 'w-[865px] h-[792px]';

  return (
    <div className={`${windowClass} bg-[#181818] border border-[#383737] rounded-[12px] shadow-[0px_19px_30px_rgba(0,0,0,0.2)] flex flex-col items-center justify-center p-0`}>
      {/* Header */}
      <div className="w-full px-8 pt-8 pb-0">
        <h2 className="text-2xl font-bold text-white">Get in Touch</h2>
        <p className="text-gray-500 text-sm mt-2">We'd love to hear from you</p>
      </div>

      {/* Form/Message Content */}
      <div className={`flex-1 w-full px-8 flex flex-col gap-4 ${isSent ? 'justify-center items-center' : 'justify-start'}`}>
        {!isSent ? (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#262626] text-white placeholder-gray-600 rounded-lg p-3 border border-[#383737] focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#262626] text-white placeholder-gray-600 rounded-lg p-3 border border-[#383737] focus:outline-none focus:border-blue-500"
              required
            />
            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-[#262626] text-white placeholder-gray-600 rounded-lg p-3 border border-[#383737] focus:outline-none focus:border-blue-500 resize-none h-24"
              required
            />
            <button
              type="submit"
              className="w-full bg-[#0A84FF] text-white font-semibold rounded-full py-3 hover:bg-blue-600 transition-colors"
            >
              Send Message
            </button>
          </form>
        ) : (
          <div className="text-center">
            <div className="text-4xl mb-4">✓</div>
            <p className="text-white font-semibold mb-2">Message Sent!</p>
            <p className="text-gray-500 text-sm">Thank you for reaching out. We'll get back to you soon.</p>
          </div>
        )}
      </div>
    </div>
  );
};
