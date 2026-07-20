'use client';

import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Productivity Coach',
    quote: 'RoutineFlow completely transformed how I manage my day. The analytics alone are worth it — I can see exactly where my time goes and optimize accordingly.',
    initials: 'SM'
  },
  {
    name: 'James K.',
    role: 'Software Engineer',
    quote: 'I\'ve tried dozens of habit trackers, and RoutineFlow is by far the best. The UI is gorgeous, and the streak tracking keeps me motivated every single day.',
    initials: 'JK'
  },
  {
    name: 'Emily R.',
    role: 'Student',
    quote: 'As a student juggling classes, work, and personal goals, RoutineFlow has been a game-changer. The custom routine builder is incredibly flexible.',
    initials: 'ER'
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4 uppercase tracking-wider">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-6 font-['Plus_Jakarta_Sans']">
            Loved by Thousands
          </h2>
          <p className="text-lg text-text-muted">
            See what our users have to say about their experience with RoutineFlow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div 
              key={i}
              className="bg-white/70 backdrop-blur-xl rounded-[20px] p-8 border border-border/50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-text italic leading-relaxed min-h-[120px]">
                "{testimonial.quote}"
              </p>
              
              <div className="h-px bg-border/50 my-6" />
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold shadow-inner">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-semibold text-text">{testimonial.name}</h4>
                  <p className="text-sm text-text-muted">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
