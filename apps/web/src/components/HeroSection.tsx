'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export function HeroSection() {
  const { isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      window.location.href = `/register?email=${encodeURIComponent(email)}`;
    }
  };

  return (
    <div className="relative z-10 text-center px-6 py-20">
      {/* App Store Badge */}
      <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 mb-8 animate-fade-in">
        <div className="flex items-center gap-2">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm4.95-4.95l-2.27-2.27L17.95 3H6.05l11.49 11.49-2.27 2.27zm-4.95 4.95l2.27-2.27L17.95 21H6.05l4.54-4.54z"/>
          </svg>
        </div>
        <div className="flex items-center gap-1 text-white/90">
          <span className="text-sm">★★★★★</span>
          <span className="text-xs text-white/70">5.0 rating</span>
        </div>
      </div>

      {/* Main Heading */}
      <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-slide-up">
        The complete
        <br />
        <span className="bg-gradient-to-r from-golden-yellow-400 to-golden-yellow-600 bg-clip-text text-transparent">
          community platform
        </span>
      </h1>

      {/* Subheading */}
      <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto animate-slide-up-delay">
        Build a home for your community, events, and courses — all under your own brand.
      </p>

      {/* CTA Section */}
      {!isAuthenticated ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto animate-fade-in-delay"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 w-full sm:w-auto px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-golden-yellow-500 focus:border-transparent transition-all"
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 bg-golden-yellow-500 text-black font-semibold rounded-xl hover:bg-golden-yellow-600 transition-all transform hover:scale-105 shadow-lg shadow-golden-yellow-500/30"
          >
            Start for free
          </button>
        </form>
      ) : (
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay">
          <Link
            href="/spaces"
            className="px-8 py-4 bg-golden-yellow-500 text-black font-semibold rounded-xl hover:bg-golden-yellow-600 transition-all transform hover:scale-105 shadow-lg shadow-golden-yellow-500/30"
          >
            Browse Spaces
          </Link>
          <Link
            href="/spaces/new"
            className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all transform hover:scale-105"
          >
            Create Space
          </Link>
        </div>
      )}
    </div>
  );
}

