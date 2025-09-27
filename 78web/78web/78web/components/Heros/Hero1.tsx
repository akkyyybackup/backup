
"use client"

import { useState } from "react"
// import { Instagram, Twitter, Linkedin, Menu, X } from "lucide-react"
import { FAQComponent } from "../FAQComponent"
import { Footer } from "../Footer"
import CTA from "../CTA"
//uncomment the icons

export default function StartupSprintLanding() {
  const [email, setEmail] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSubmit = (e: any) => {
    e.preventDefault()
    // Handle email submission
    console.log("Email submitted:", email)
  }

  return (
    <>
      <div
        className="min-h-screen text-white relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.postimg.cc/vHqJkv1Q/Chat-GPT-Image-Aug-24-2025-01-01-36-PM.png')" }}
      >

        {/* Navbar */}
        <nav className="flex max-h-screen overflow-hidden items-center justify-between px-6 pt-7 relative max-w-7xl mx-auto z-10">
          <div className="text-4xl font-sans">
            <span className="font-serif italic">78 Art Corner</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-300/60 hover:text-white font-light transition-colors text-lg">
              Features
            </a>
            <a href="#" className="text-gray-300/60 hover:text-white font-light transition-colors text-lg">
              About
            </a>
            <a href="#" className="text-gray-300/60 hover:text-white font-light transition-colors text-lg">
              Portfolio
            </a>
            <a href="#" className="text-gray-300/60 hover:text-white font-light transition-colors text-lg">
              Contact
            </a>
          </div>


          <button className="hidden md:block bg-white text-black hover:bg-gray-200 rounded-[20px] px-6 py-3 font-medium transition-colors">
            Join The Waitlist
          </button>

          <button
            className="md:hidden w-10 h-10 bg-black/80 backdrop-blur-sm border border-gray-700 rounded-full flex items-center justify-center hover:bg-gray-900/80 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {/* {isMobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />} */}
          </button>
        </nav>

        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-black/90 backdrop-blur-sm z-20">
            <div className="flex flex-col items-center justify-center min-h-screen space-y-8">
              <a
                href="#"
                className="text-white text-2xl hover:text-gray-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Features
              </a>
              <a
                href="#"
                className="text-white text-2xl hover:text-gray-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#"
                className="text-white text-2xl hover:text-gray-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Newsletter
              </a>
              <a
                href="#"
                className="text-white text-2xl hover:text-gray-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
              <button
                className="bg-white text-black hover:bg-gray-200 rounded-full px-8 py-3 font-medium transition-colors mt-8"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Join The Waitlist
              </button>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <div className=" font-bold h-40 text-5xl mt-10 flex flex-col justify-center items-center">
          <span className="font-jersey10">
            Where Imagination Meets Paper
          </span>
          <span className="text-6xl"> Discover Original <span
            className=" bg-[#A02E07] w-40 h-20  mx-auto  font-serif italic ">Art & Sketches</span></span>
        </div>
        <div className="  w-full translate-y-30 h-96 flex justify-center items-center">
          <section className="flex justify-center items-center py-12  gap-40">
            <div className=" -translate-y-10  w-50 h-30"><img src="https://static.thenounproject.com/png/fullscreen-icon-1507372-512.png" alt="" /></div>
            <div className="flex gap-[-40px] md:gap-[-60px] lg:gap-[-80px] relative">
              {/* Card Images */}
              <div className="flex gap-[-40px]">
                {/* Card 1 */}
                <img
                  src="/image2.png"

                  className="w-48 md:w-56 lg:w-64 rounded-3xl shadow-xl transform -rotate-6"
                  style={{ zIndex: 1 }}
                />
                {/* Card 2 (center, on top) */}
                <img
                  src="/image1.png"
                  className="w-70 h-[120%] -translate-y-20 md:w-66 lg:w-70 rounded-3xl shadow-xl mx-[-20px] md:mx-[-28px] lg:mx-[-32px] transform"
                  style={{ zIndex: 2 }}
                />
                {/* Card 3 */}
                <img
                  src="/image3.png"

                  className="w-48 md:w-56 lg:w-64 rounded-3xl shadow-xl transform rotate-6"
                  style={{ zIndex: 1 }}
                />
              </div>
            </div>
            <div className=" w-30 h-20"></div>
          </section>

        </div>

      </div>
      <FAQComponent />



      <div className="main absolute flex items-center justify-center w-full mb-30 h-auto   o ">
       <div className="main ">
       <CTA />
       </div>
      </div>

      <Footer />
    </>
  )
}