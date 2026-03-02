import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AuthNavBar() {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center">
          {/* Logo */}
          <div

            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Icon Box */}
            <div className="w-11 h-11 bg-blue-500/50 rounded-lg flex items-center justify-center backdrop-blur-sm transition-transform group-hover:scale-105">
              <span className="text-white font-bold text-xl">S</span>
            </div>

            {/* Text */}
            <span className="text-white text-xl font-semibold">
              SocialHub
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}