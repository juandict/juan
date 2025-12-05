import React from 'react';

const steps = [
  {
    title: "Discovery & Sourcing",
    description: "We deeply understand your needs, culture, and goals to source candidates that are a perfect technical and cultural fit.",
    icon: "person_search"
  },
  {
    title: "Rigorous Vetting",
    description: "Our multi-stage screening process includes technical assessments, portfolio reviews, and behavioral interviews.",
    icon: "verified_user"
  },
  {
    title: "Seamless Integration",
    description: "We facilitate a smooth onboarding process, ensuring your new team member is set up for success from day one.",
    icon: "handshake"
  }
];

const Process: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-gray-900 relative overflow-hidden">
        {/* Decorative background element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-50/50 dark:bg-indigo-900/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#181A20] dark:text-white">
            Our Meticulous Process
          </h2>
          <p className="mt-4 text-lg text-[#4C4F56] dark:text-gray-300">
            We connect you with the world's top talent through a refined,
            efficient, and transparent process designed for your success.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="flex items-center justify-center h-20 w-20 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-icons-outlined text-4xl text-primary group-hover:text-white transition-colors duration-300">
                  {step.icon}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#181A20] dark:text-white mb-3">
                {index + 1}. {step.title}
              </h3>
              <p className="text-[#4C4F56] dark:text-gray-300 leading-relaxed px-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
