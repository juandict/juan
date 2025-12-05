import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 sm:py-32 bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl sm:text-6xl font-bold text-[#181A20] dark:text-white">
          Ready to Elevate Your Team?
        </h2>
        <p className="mt-6 text-lg sm:text-xl text-[#4C4F56] dark:text-gray-300 max-w-3xl mx-auto">
          Stop searching and start building. Access our exclusive network of
          vetted, world-class talent and discover how the right hire can
          transform your business. Let's build your future, together.
        </p>
        <div className="mt-12">
          <a
            href="#"
            className="inline-block px-10 py-4 text-lg font-semibold rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-white dark:hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-xl"
          >
            Get Started
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
