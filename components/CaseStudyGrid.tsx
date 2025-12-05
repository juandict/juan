import React, { useState } from 'react';
import { CaseStudy } from '../types';

const categories = ['All Industries', 'Fintech', 'HealthTech', 'SaaS', 'E-commerce'];

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    company: 'Ranger',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCd4em-8K6WNqBKp2dEdFVoeYydjTvLTDEQn39Ou1ylZNd6ETFux6MU6xSLEDVHfqpZgt5XPAAWM3_JKLQWxqNZ45-w4k7FlJ6E8fA168UEdu4TvsNC42vlOWZCEVbBFtAFMUwXhM-ZsF92GOTUAcJMPcReDjYHimxTHU7OYttdPxtDfgVuhWrda4Z8cI9uv9O8WovLQTp90pI8uqVFhczAGJFXF4-ZPAME-udqmw6CPsSscLyoIZ4kzhOYBswjevOxAxleGB_eSSM',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsHlowc6N3VSaGQK27NL5rfXB75Iko22jcETqRQn4WGIu7Lo2-WYxGxHElkvZ5XFxEC9_Met-doV158qH8NZubqH9MMEY5YjEYTzdTeauTDt_DYVkKA1wcW_v_ns7uWrZyDOG8w3ABFLggD1HaXn4o8Z_TT2V2DOuJLRHw45VLebeHt3VWun1nuaYA_xXaDmC4dgMeol0DEzcyCmrjlkEMwYdAW17QOnIkp7uqn7Fc8KepaBUXaIaDl1XRQ6lha73HQq5cW4k0rBA',
    title: 'How Ranger Scaled 6x with Expert QA Engineers',
    description: 'Achieved rapid growth and saved $46k annually by integrating top-tier QA talent from Pearl.',
    link: '#'
  },
  {
    id: 2,
    company: 'AposHealth',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHprruWLWAvpsrQSXDparcgVztMZHq7Oj_TL42EEXD4z2WxFmgo48JNjfdVY8QkjVYw28jpdYKNS7y4lHDBPM-iIUlMMlajakJj1eu25lASdIHTFR6dWTbdjkQ4M0tYZDLFVhvzolRDLWXmC-pNwOzDmacknjGPXo2PiLuq3sLzmqfoo-1f7BXV3wNjdXrCMEIg0bZJ3HBP7Bmby5FwWV9u6ShzJgdNGZrrA5MxCcbbK5tbGo5EFoqhAc_mJe7M7Ot3i7WwV-ytsY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdilJJnTqqeTKwrqcIsvXiXplJ9UzYBiLujfkXQ5YnLeOt5IRF9h6M2MeK3jVXPRTwcAFkufLU8hg8eRFp4UcrGFu4CXE98YN00JktiORmNOihsZIe7vI44rUqeBJCozEe33qjCLj0MoEsynrXPZUQWN7mtIuQ8ykxlgzmKvy7oXUGDzqo_T1JRqg3PS1OupF6GwXm2aueGPJ24g41s4xiRV5oVAw5vhnt0pHz2aSTlBGiWmSVqFyNtdJ4b7JM_XpW6yhpgLKlX0Y',
    title: '$156k Saved with Remote Health Specialists',
    description: 'Apos Health enhanced patient care and cut costs by hiring specialized remote healthcare professionals.',
    link: '#'
  },
  {
    id: 3,
    company: 'United Telecom',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTKGZOwpPXB2TR7w2KzIPs-eea1zKdnk_C841UuPdwW1mFsQcZTbgpvk3d7mCi-YCOSahCGs-ORJDLm3p7vswtopxg7FpHwZmTaID0tNQupnD6ScOBIT4xRzDbDMufPZ2xo2fdvWQSUmoojXIgPrDqQ6CbB_89N29tIBlzJy8cTY9HpospKMMqa29rPBSeGlx6kRnwNq67mHH5UvSeAtkJe7-8_9Fmhz2wYITdlmCmmj0Qfkq5kK5Z9Qgx77wlKobOnIgCLOssYDI',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAOLKV5L1ax4IY6XI1SrSQNR6PbS1Ap0_gC6CFGhnuKztzBwOtwe_vOWc2EfOUPJdye0_j1wzKzRPqApNK13XoTIkYHCqr7EIx9PsTEOOnr2bAlM8njPGsM-F4fjf4VSBcukBCmkOHIliw9RewQ-9gXggFDzt7wWzTFpgsPd0WWdHk6M6Ey3UH5R47JZfmLMjniHrUJ_v52DEeEApJq9BSDQXcc1phfb8YQb42k0cJ2sm0J6vEK0Zj2U7lWPoHfw7tPejVyecuTio',
    title: 'Customer Service Dept. Built in Just One Month',
    description: "United Telecom launched a high-performing customer service team in record time with Pearl's rapid placements.",
    link: '#'
  }
];

const CaseStudyGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All Industries');

  return (
    <section className="pt-24 sm:pt-32 pb-16 px-4">
      <div className="flex justify-center mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-[#4C4F56] dark:text-gray-300 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {caseStudies.map((study) => (
          <div
            key={study.id}
            className="bg-white dark:bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out group flex flex-col"
          >
            <div className="relative overflow-hidden">
              <img
                src={study.image}
                alt={study.title}
                className="w-full h-56 object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <img
                src={study.logo}
                alt={`${study.company} logo`}
                className="h-8 w-auto self-start mb-6 filter dark:invert opacity-90"
              />
              <h3 className="font-display text-2xl font-bold text-[#181A20] dark:text-white leading-tight mb-3">
                {study.title}
              </h3>
              <p className="text-sm text-[#4C4F56] dark:text-gray-300 mb-6 flex-grow leading-relaxed">
                {study.description}
              </p>
              <a
                href={study.link}
                className="inline-flex items-center gap-2 font-semibold text-primary group-hover:underline mt-auto"
              >
                Read Story
                <span className="material-icons-outlined transform transition-transform duration-300 group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudyGrid;
