import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Star,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const slides = ["/hero1.png", "/hero2.png", "/hero3.png", "/hero4.png"];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        {/* ===== Left Content ===== */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">
            Welcome to{" "}
            <span className="text-[#1976D2]">Om Sai Vidya Mandir</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl">
            Where <span className="text-gray-900 font-semibold">excellence</span>{" "}
            meets <span className="text-gray-900 font-semibold">opportunity</span>.  
            Nurturing young minds with strong Gallery, discipline,  
            and values from Pre-Nursery to Class 12th.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/admissions"
              className="bg-[#1976D2] hover:bg-[#f89d69] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 flex items-center justify-center group shadow-md"
            >
              Apply for Admission
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
           
          </div>

          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: <Users className="h-6 w-6" />, value: "500+", label: "Students Enrolled" },
              { icon: <Star className="h-6 w-6" />, value: "95%", label: "Success Rate" },
              { icon: <Award className="h-6 w-6" />, value: "15+", label: "Years of Excellence" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 flex items-center space-x-4 hover:shadow-lg transition"
              >
                <div className="bg-[#1976D2] text-white p-3 rounded-full">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== Right Carousel ===== */}
        <div className="flex-1 relative w-full h-[70vh] rounded-2xl overflow-hidden shadow-2xl">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: `url(${slide})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}

          {/* Gradient Overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow-md hover:bg-white transition z-20"
          >
            <ChevronLeft className="h-6 w-6 text-gray-800" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow-md hover:bg-white transition z-20"
          >
            <ChevronRight className="h-6 w-6 text-gray-800" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2 z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 w-3 rounded-full transition-all ${
                  index === currentSlide ? "bg-[#4571ea] w-6" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
