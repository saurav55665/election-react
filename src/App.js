import React, { useState, useEffect } from 'react';
import image from "./IMG.JPG";
import './App.css';

export default function BeautifulCampaign() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); 

  return (
    <div className="font-sans">
      {/* First Section - Hero */}
      <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-900 to-orange-900">
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,107,53,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,46,46,0.2),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_80%,rgba(255,140,66,0.1),transparent_50%)]"></div>
          
          {[...Array(80)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 3 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                opacity: Math.random() * 0.3 + 0.1,
                animation: `float ${Math.random() * 15 + 10}s ease-in-out infinite`,
                animationDelay: Math.random() * 5 + 's'
              }}
            />
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-yellow-500/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 border-2 border-orange-500/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="relative z-10 w-full max-w-md px-6 py-12">
          {/* Badge */}
          <div className="mb-12 flex justify-center animate-fadeIn">
            <div className="relative bg-gradient-to-b from-red-600 via-red-700 to-red-900 rounded-b-[2rem] px-10 py-8 shadow-2xl border-[3px] border-yellow-400 backdrop-blur-sm">
              <div className="absolute -top-3 left-8 w-5 h-5 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full shadow-lg"></div>
              <div className="absolute -top-3 right-8 w-5 h-5 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full shadow-lg"></div>
              <div className="text-center">
                <div className="text-white font-bold text-3xl mb-1 tracking-wide text-shadow">
                  प्रभाग
                </div>
                <div className="text-white font-bold text-3xl mb-3 tracking-wide text-shadow">
                  क्रमांक
                </div>
                <div className="text-yellow-300 font-black text-7xl tracking-wider text-shadow-lg">
                  17
                </div>
              </div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mb-12 flex justify-center animate-fadeIn">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="relative w-80 h-[420px] rounded-3xl overflow-hidden shadow-2xl border-4 border-yellow-400/50 transform transition-transform duration-500 group-hover:scale-105">
                <img 
                  src={image}
                  alt="मुकेश उर्फ पंकज ठाकरे"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-red-900/30 via-transparent to-red-950/50"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>
          </div>

          {/* Main Slogan */}
          <div className="text-center mb-10 space-y-3 px-4">
            <h1 className="text-6xl md:text-7xl font-black text-white leading-none animate-slideInUp text-shadow-lg">जनतेचा</h1>
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-slideInUp delay-100">आवाज,</h1>
            <h1 className="text-6xl md:text-7xl font-black text-white leading-none animate-slideInUp delay-200 text-shadow-lg">विकासाचा</h1>
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-slideInUp delay-300">ध्यास!</h1>
          </div>

          {/* Name */}
          <div className="flex justify-center animate-fadeIn delay-500">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full blur opacity-50 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative bg-gradient-to-r from-red-800 via-red-900 to-red-950 px-10 py-5 rounded-full border-3 border-yellow-400 shadow-2xl">
                <p className="text-2xl md:text-3xl font-bold text-white text-center whitespace-nowrap text-shadow">
                  मुकेश उर्फ पंकज ठाकरे
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/70 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Second Section */}
      <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-yellow-200/30 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 w-full max-w-md px-6 py-12">
          <div className="text-center mb-6 animate-slideInUp">
            <h2 className="text-5xl font-bold text-gray-800 mb-2 text-shadow-sm">नव्या पिढीचा</h2>
          </div>

          <div className="text-center mb-8 space-y-2">
            <h1 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent leading-none animate-slideInUp">स्वाभिमानी</h1>
            <h1 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent leading-none animate-slideInUp delay-200">आवाज</h1>
          </div>

          <div className="text-center animate-fadeIn delay-500">
            <p className="relative text-4xl md:text-5xl font-black text-transparent bg-gradient-to-r from-orange-700 via-orange-600 to-orange-500 bg-clip-text leading-tight px-6 py-2">
              मुकेश उर्फ<br />पंकज ठाकरे
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
