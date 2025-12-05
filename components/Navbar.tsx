import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-6 sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between items-center">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center transform transition-transform group-hover:scale-110 duration-300">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <span className="font-bold text-xl text-text dark:text-white tracking-tight">
              pearl talent
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8 text-text dark:text-gray-300 font-medium text-sm">
            {['Industries', 'Hire Talent', 'Resources'].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-primary dark:hover:text-primary transition-colors flex items-center gap-1 group/link"
              >
                {item}
                <span className="material-icons-outlined text-base transform group-hover/link:rotate-180 transition-transform duration-300">
                  expand_more
                </span>
              </a>
            ))}
            <a href="#" className="text-primary dark:text-primary font-semibold">
              Case Studies
            </a>
            <a
              href="#"
              className="hover:text-primary dark:hover:text-primary transition-colors"
            >
              Pricing
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#"
              className="px-5 py-2.5 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-600 text-text dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              For Candidates
            </a>
            <a
              href="#"
              className="px-5 py-2.5 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
            >
              Browse available hires
            </a>
          </div>

          <button
            className="lg:hidden text-text dark:text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="material-icons-outlined">
              {isOpen ? 'close' : 'menu'}
            </span>
          </button>
        </nav>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
         <div className="lg:hidden absolute top-full left-0 w-full bg-background-light dark:bg-background-dark border-b border-gray-200 dark:border-gray-800 shadow-xl py-4 px-4 flex flex-col gap-4">
            {['Industries', 'Hire Talent', 'Resources', 'Case Studies', 'Pricing'].map((item) => (
               <a key={item} href="#" className="text-text dark:text-gray-200 font-medium py-2 hover:text-primary transition-colors">
                  {item}
               </a>
            ))}
            <hr className="border-gray-200 dark:border-gray-700"/>
            <a href="#" className="text-center w-full py-3 rounded-lg border border-gray-300 dark:border-gray-600 font-medium">For Candidates</a>
            <a href="#" className="text-center w-full py-3 rounded-lg bg-primary text-white font-medium">Browse available hires</a>
         </div>
      )}
    </header>
  );
};

export default Navbar;
