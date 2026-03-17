
import React from 'react';

const WhatsAppButton: React.FC = () => {
  // 10-digit number is 9109171402, adding country code 91 for the link
  const whatsappNumber = "919109171402";
  const message = "Hello, I'm interested in your construction services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-3 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all duration-300 transform hover:scale-110 z-50 flex items-center justify-center border-2 border-white/20"
      aria-label="Chat on WhatsApp"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="32" 
        height="32" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0" 
        className="drop-shadow-md"
      >
        <path 
          fill="currentColor" 
          d="M19.05 4.91A10.01 10.01 0 0 0 11.97 2c-5.52 0-10 4.48-10 10c0 1.77.46 3.49 1.33 5.01L2 22l5.13-1.34c1.47.8 3.12 1.22 4.81 1.22c5.52 0 10-4.48 10-10c0-2.66-1.04-5.16-2.91-7.03M12.01 20.32c-1.57 0-3.11-.42-4.46-1.21l-.32-.19l-3.32.87l.88-3.23l-.21-.33c-.87-1.38-1.32-2.99-1.32-4.64c0-4.64 3.77-8.41 8.41-8.41c2.25 0 4.36.88 5.95 2.46c1.59 1.58 2.47 3.69 2.47 5.94c-.01 4.65-3.79 8.42-8.43 8.42m4.63-6.33c-.25-.13-1.5-.74-1.73-.82c-.23-.08-.4-.13-.56.12c-.17.25-.66.82-.81.99c-.15.17-.29.19-.55.06c-.25-.13-1.07-.39-2.03-1.25c-.75-.67-1.25-1.5-1.4-1.75c-.15-.25-.02-.39.11-.51c.11-.11.25-.29.38-.44c.12-.14.16-.25.25-.41c.08-.17.04-.31-.02-.44c-.06-.13-.56-1.35-.77-1.85c-.2-.49-.4-.42-.56-.43c-.14 0-.31-.01-.47-.01c-.17 0-.44.06-.67.31c-.23.25-.86.84-.86 2.06c0 1.22.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.6.19 1.14.16 1.57.1c.48-.07 1.48-.61 1.69-1.2c.2-.59.2-1.09.14-1.2c-.06-.11-.22-.17-.47-.3"
        />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
