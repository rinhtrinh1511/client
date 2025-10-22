import React, { useState, useEffect } from "react";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slides = [
    {
      title: (
        <>
          Chào mừng đến với <span className="text-amber-300">Xã Giao Thủy</span>
        </>
      ),
      subtitle: "Thực hiện thủ tục hành chính nhanh chóng, tiện lợi ngay tại nhà với dịch vụ trực tuyến hiện đại",
      background: "from-blue-700 via-blue-500 to-indigo-700",
      // image: "https://cdn.vietnammoi.vn/1881912202208777/images/2024/5/22/0-20240522131727488.jpg?width=1000",
      stats: [
        { icon: "📋", value: "1,234", label: "Hồ sơ đã xử lý" },
        { icon: "⚡", value: "98%", label: "Tỷ lệ hài lòng" },
        { icon: "🕐", value: "24/7", label: "Phục vụ trực tuyến" },
      ],
    },
    {
      title: "Dịch vụ công trực tuyến",
      subtitle: "Tiết kiệm thời gian và chi phí với các dịch vụ hành chính được số hóa hoàn toàn",
      background: "from-green-600 via-emerald-700 to-teal-800",
      // image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
      stats: [
        { icon: "💻", value: "150+", label: "Dịch vụ trực tuyến" },
        { icon: "🎯", value: "100%", label: "Tiến độ minh bạch" },
        { icon: "✅", value: "2-3 ngày", label: "Thời gian giải quyết" },
      ],
    },
    {
      title: "Phục vụ nhân dân tận tình",
      subtitle: "Cam kết mang đến trải nghiệm dịch vụ tốt nhất với tinh thần trách nhiệm cao",
      background: "from-purple-400 via-violet-500 to-indigo-600",
      // image: "https://media.thuonghieucongluan.vn/uploads/2024/03/18/xa-giao-phong-2-1710761274.jpg",
      stats: [
        { icon: "🏆", value: "A+", label: "Xếp hạng dịch vụ" },
        { icon: "👥", value: "50+", label: "Cán bộ chuyên nghiệp" },
        { icon: "💡", value: "24h", label: "Hỗ trợ nhanh chóng" },
      ],
    },
  ];

  useEffect(() => {
    if (!isHovered) {
      const timer = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [slides.length, isHovered]);

  return (
    <section className="relative h-[480px] rounded-2xl overflow-hidden shadow-2xl" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      {/* Slides Container */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div key={index} className={`absolute inset-0 transition-all duration-1000 ${index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}>
            {/* Background Image with Parallax Effect */}
            <div
              className="absolute inset-0 bg-cover bg-center transform transition-transform duration-[2000ms]"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform: index === currentSlide ? "scale(1.1)" : "scale(1)",
              }}
            ></div>

            {/* Animated Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.background} opacity-85 animate-gradient-shift`}></div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-float"></div>
              <div className="absolute bottom-20 left-10 w-60 h-60 bg-white/5 rounded-full blur-3xl animate-float-delayed"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
              <div className="max-w-4xl">
                {/* Title with enhanced animation */}
                <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight text-white drop-shadow-2xl animate-slide-up">{slide.title}</h1>

                {/* Subtitle with glass effect */}
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 mb-6 animate-slide-up-delay">
                  <p className="text-base md:text-lg text-white/95">{slide.subtitle}</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-3 mb-6 animate-slide-up-delay-2">
                  {slide.stats.map((stat, idx) => (
                    <div key={idx} className="bg-white/15 backdrop-blur-md border border-white/25 rounded-xl p-3 hover:bg-white/25 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                      <div className="text-2xl mb-1">{stat.icon}</div>
                      <div className="text-xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-[10px] text-white/80">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up-delay-3">
                  <button className="group relative px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-full font-bold text-base overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                    <span className="relative z-10 flex items-center gap-2">
                      Bắt đầu ngay
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-300 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </button>

                  <button className="px-6 py-3 bg-white/20 backdrop-blur-md border-2 border-white/50 hover:bg-white/30 text-white rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-xl">
                    Tìm hiểu thêm
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-3 bg-black/30 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
          {slides.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`transition-all duration-300 rounded-full ${index === currentSlide ? "w-8 h-3 bg-amber-400" : "w-3 h-3 bg-white/50 hover:bg-white/75"}`}></button>
          ))}
        </div>
      </div>

      {/* Stylish Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 group bg-white/20 backdrop-blur-md hover:bg-white/30 border border-white/30 p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <svg className="w-6 h-6 text-white group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={() => setCurrentSlide(prev => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 group bg-white/20 backdrop-blur-md hover:bg-white/30 border border-white/30 p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <svg className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(-10px); }
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animate-slide-up-delay {
          animation: slide-up 0.8s ease-out 0.2s both;
        }

        .animate-slide-up-delay-2 {
          animation: slide-up 0.8s ease-out 0.4s both;
        }

        .animate-slide-up-delay-3 {
          animation: slide-up 0.8s ease-out 0.6s both;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 15s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
