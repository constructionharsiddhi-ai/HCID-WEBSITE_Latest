import React from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import BackgroundAnimation from './BackgroundAnimation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="text-gray-200 min-h-screen flex flex-col font-sans relative selection:bg-brand-gold selection:text-brand-dark w-full overflow-x-hidden">
      <BackgroundAnimation />
      <div className="relative z-10 flex flex-col flex-grow w-full overflow-x-hidden">
        <Header />
        <main className="flex-grow w-full overflow-x-hidden">{children}</main>
        <Footer />
      </div>
      <WhatsAppButton />
    </div>
  );
};

export default Layout;