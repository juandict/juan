import React from 'react';
import { Stat } from '../types';

const stats: Stat[] = [
  { value: '6x', label: 'Business Growth', icon: 'trending_up' },
  { value: '$46k', label: 'Annual Overhead Savings', icon: 'savings' },
  { value: '2', label: 'Successful Placements', icon: 'groups' },
];

const Stats: React.FC = () => {
  return (
    <section className="py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="glassmorphism p-8 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col">
                <span className="font-display text-5xl font-bold text-[#181A20] dark:text-white">
                  {stat.value}
                </span>
                <span className="mt-2 text-sm font-medium text-[#4C4F56] dark:text-gray-400 uppercase tracking-wide">
                  {stat.label}
                </span>
              </div>
              <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                <span className="material-icons-outlined text-primary text-3xl">
                    {stat.icon}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
