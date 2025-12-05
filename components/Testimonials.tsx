import React from 'react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Pearl Talent is in a league of their own. The quality of candidates and the speed of the process were beyond our expectations. A true partner in growth.",
    author: "Sarah Johnson",
    role: "CTO, Innovate Solutions",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAywGxNtbP7lkyMy79-J9YMHujrvtaVfA1fBxJakuPEk1Ti2ljQxG4Jd1RqgTcD0pUPKynCRRCJIdwpvAeO1Unm8pX4K7HyJWhMe4sRWxhmOgJiilCibdIQua6QWLrKSYByl7yCrqsf97_4uDfdvWhOyjm9mJfg-fxmkIrhcyIcUHTO1Dtx4CaKhJErKoGkkiCmV-1J0aKbmv6bHD4neeW8reWYUKca86QMrrWz4dsVbm6_Y0OcNT_wEVNIfIuLTMCm5Z3EsOWIqjE"
  },
  {
    id: 2,
    quote: "We filled a critical senior role in three weeks that had been open for five months. The impact on our roadmap was immediate and immense.",
    author: "Michael Chen",
    role: "VP of Engineering, QuantumLeap",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCM1qoK2kslPmtTi23Bv-gS79tR2LOqOoFmgsiQgo1gySPM0UnmA2zuujaFtO_MDj28AaxxV0ilni1tBHzDb87OX4kzYCz7wBul62Ko5gNZeN-ncpkOIeGOLZ-uCin8i3uDD_U6c7DES39QaEH0KY1CFvxhhDUneWr8uxvJs-bEMNPH7fVRXxmvd-vQSADniJ6BpA1W-069k-gRVXl8g6NDttPUa1V3n43As83OpjKtwvOQcrOzZVf26j8TFC-2XMib1XbF5T-ng70"
  },
  {
    id: 3,
    quote: "The process was incredibly professional and efficient. Their network is clearly top-tier, and they understood our nuanced requirements perfectly.",
    author: "Emily Rodriguez",
    role: "Head of People, NextGen SaaS",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiIL0mWwX4ZDQYFd3LSm_tS1cex2nn-UsFvWnOGoB47RYJcAcsMHdeOOs_jer7il1gKnvQ1V3cEhM6ElwZeEYNM5R-ICvqBd8D4Kgu1bnbZCe-yndanOQ1dGG1OBaMV2DhFfSeb43b6v8Gu8Pt_6YG3TINc84pmkwJn8AFnUoeIgyL0bqpGrcoKhQ2yjMMeUpC1DIbpY45dTK0DNQCD1NDudZ0OOykDz9V5QvIFxTUnNvAv7zQrBhb97YMwOE5-tomgpeCbsrnx0g"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-white/50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#181A20] dark:text-white">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-[#4C4F56] dark:text-gray-300">
            Trusted by innovative companies worldwide to build world-class teams.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white dark:bg-gray-800/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col hover:shadow-lg transition-shadow duration-300"
            >
              <span className="material-icons-outlined text-4xl text-primary/20 mb-4">format_quote</span>
              <p className="text-lg text-[#181A20] dark:text-white font-display italic flex-grow leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={`Photo of ${testimonial.author}`}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-indigo-50 dark:ring-indigo-900"
                />
                <div>
                  <p className="font-semibold text-[#181A20] dark:text-white">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-[#4C4F56] dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
