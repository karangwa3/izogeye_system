import React from 'react';

export default function StatsSection() {
  const stats = [
    { value: '500+', label: 'Events Completed' },
    { value: '50+', label: 'Skilled Performers' },
    { value: '10+', label: 'Years Experience' },
    { value: '1000+', label: 'Happy Clients' },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-amber-800 to-amber-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-300 mb-2">{stat.value}</div>
              <div className="text-amber-100 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
