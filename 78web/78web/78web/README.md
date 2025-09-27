<!-- import React from 'react';
import { ArrowRight, Star, Users, Award, Zap } from 'lucide-react';
import ServicesSection from "../components/ServicesSection"
import Footer from "../components/Footer"
const HeroSection = () => {
  const clientAvatars = [
    { id: 1, initials: 'JD' },
    { id: 2, initials: 'SM' },
    { id: 3, initials: 'AR' },
    { id: 4, initials: 'KL' },
  ];

  return (
    <div style={{
      background:
        "radial-gradient(circle at top,rgba(214, 184, 107, 0.92) 0%, #FFF7ED 80%)",
      backgroundAttachment: "fixed",
    }}
      className="relative min-h-screen w-full ">

      <div className="  relative z-10   bg-none text-black">
        {/* Navigation */}
        <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center font-bold text-xl">
              78
            </div>
            <span className="text-2xl font-bold text-black">
              web studio
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-gray-600">
            <a href="#about" className="hover:text-black transition-colors font-medium">About us</a>
            <a href="#services" className="hover:text-black transition-colors font-medium">Services</a>
            <a href="#work" className="hover:text-black transition-colors font-medium">Work</a>
            <a href="#team" className="hover:text-black transition-colors font-medium">Team</a>
            <a href="#pricing" className="hover:text-black transition-colors font-medium">Pricing</a>
            <a href="#contact" className="hover:text-black transition-colors font-medium">Contact</a>
          </div>


        </nav>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="text-center">
            {/* Main Headline */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 text-black">
              Building{' '}
              <span className="font-bold">
                bold brands
              </span>{' '}
              with{' '}
              <span className="italic font-light text-gray-600">
                thoughtful
              </span>
              <br />
              <span className="italic font-light text-gray-600">
                design
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              At 78web studio, we help ambitious startups and enterprises create digital experiences
              that captivate audiences and drive growth in today's competitive landscape.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-16">
              <button className="group bg-black hover:bg-gray-800 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Client Avatars & Rating */}

            </div>

            {/* Bottom Section */}
            <div className="text-center">


              {/* Stats */}

            </div>
          </div>

          {/* Floating CTA */}

        </div>

        {/* Second Section */}
        <div className=" py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-8 leading-tight">
                Crafting exceptional, well experienced & technology<br />
                driven strategies to drive impactful results with
              </h2>

              {/* Value Pills */}
              <div className="flex flex-wrap justify-center gap-6 mb-16">
                <div className="bg-purple-100 text-purple-600 px-6 py-3 rounded-full flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                  <span className="font-medium italic text-lg">Creativity</span>
                </div>

                <div className="bg-blue-100 text-blue-600 px-6 py-3 rounded-full flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium italic text-lg">Innovation</span>
                </div>

                <div className="bg-orange-100 text-orange-600 px-6 py-3 rounded-full flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" />
                  </svg>
                  <span className="font-medium italic text-lg">Strategy</span>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="group">
                <div className="text-6xl md:text-7xl font-bold text-black mb-4 group-hover:scale-105 transition-transform">
                  100%
                </div>
                <p className="text-gray-500 text-lg font-medium">Client Satisfaction Rate</p>
              </div>

              <div className="group border-l border-r border-gray-200 md:border-l-0 md:border-r-0 md:border-t-0 md:border-b-0">
                <div className="text-6xl md:text-7xl font-bold text-black mb-4 group-hover:scale-105 transition-transform">
                  24/7
                </div>
                <p className="text-gray-500 text-lg font-medium">Support & Communication</p>
              </div>

              <div className="group">
                <div className="text-6xl md:text-7xl font-bold text-black mb-4 group-hover:scale-105 transition-transform">
                  Modern
                </div>
                <p className="text-gray-500 text-lg font-medium">Innovative Approach</p>
              </div>
            </div>
          </div>
        </div>
        <ServicesSection />
        {/* Project Showcase Section */}
        <div className=" py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 leading-tight">
                How we transformed a small<br />
                business's <span className="italic font-light text-gray-600">online presence</span>
              </h2>
            </div>

            {/* Project Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Mobile Banking App Card */}
              <div className="group cursor-pointer">
                <div className="bg-green-100 rounded-3xl p-8 h-96 flex items-center justify-center relative overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  {/* Mobile Phone Mockup */}
                  <div className="relative">
                    <div className="w-64 h-80 bg-black rounded-3xl p-2 shadow-2xl">
                      <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                        {/* Phone Header */}
                        <div className="bg-gray-50 p-4 border-b">
                          <div className="flex items-center justify-between">
                            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs">◀</span>
                            </div>
                            <span className="text-sm font-medium">Banking App</span>
                            <div className="w-6 h-6"></div>
                          </div>
                        </div>

                        {/* Balance Display */}
                        <div className="p-6 text-center">
                          <div className="text-3xl font-bold text-black mb-2">$2,101.70</div>
                          <div className="text-gray-500 text-sm">Available Balance</div>
                        </div>

                        {/* Keypad */}
                        <div className="px-4 pb-4">
                          <div className="grid grid-cols-3 gap-3">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                              <button key={num} className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center text-lg font-semibold hover:bg-gray-200 transition-colors">
                                {num}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Action */}
                        <div className="px-4 pb-4">
                          <div className="bg-yellow-400 rounded-xl p-3 text-center">
                            <span className="text-black font-medium text-sm">Send Money</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Stats */}
                    <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3">
                      <div className="text-xs text-gray-500">Monthly Stats</div>
                      <div className="flex space-x-4 mt-1">
                        <div>
                          <div className="text-sm font-bold">1,953.00</div>
                          <div className="text-xs text-green-600">+12%</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold">2,174.00</div>
                          <div className="text-xs text-blue-600">+8%</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold">3,564.05</div>
                          <div className="text-xs text-purple-600">+15%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard UI Card */}
              <div className="group cursor-pointer">
                <div className="bg-purple-100 rounded-3xl p-8 h-96 flex items-center justify-center relative overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  {/* Desktop Dashboard Mockup */}
                  <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-gray-50 p-4 border-b flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                          <span className="text-white text-xs font-bold">A</span>
                        </div>
                        <span className="font-semibold">Academy</span>
                      </div>
                      <div className="text-2xl font-bold">Dashboard</div>
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                        <span className="text-sm">Profile</span>
                      </div>
                    </div>

                    {/* Sidebar */}
                    <div className="flex">
                      <div className="w-20 bg-gray-50 p-4 space-y-4">
                        {['Dashboard', 'Courses', 'Chats', 'Grades', 'Schedule', 'Settings'].map((item, index) => (
                          <div key={item} className={`p-2 rounded-lg text-xs text-center ${index === 0 ? 'bg-purple-600 text-white' : 'text-gray-600'}`}>
                            <div className="w-6 h-6 mx-auto mb-1 bg-current opacity-20 rounded"></div>
                            <div className="truncate">{item}</div>
                          </div>
                        ))}
                      </div>

                      {/* Main Content */}
                      <div className="flex-1 p-4">
                        <div className="mb-3">
                          <h3 className="font-bold text-sm mb-2">New Courses</h3>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="bg-orange-200 rounded-lg p-2 aspect-square flex items-center justify-center">
                              <div className="text-center">
                                <div className="w-6 h-6 bg-orange-500 rounded mx-auto mb-1"></div>
                                <div className="text-xs font-medium">Geography</div>
                                <div className="text-xs text-gray-500">12 lessons</div>
                              </div>
                            </div>
                            <div className="bg-purple-200 rounded-lg p-2 aspect-square flex items-center justify-center">
                              <div className="text-center">
                                <div className="w-6 h-6 bg-purple-500 rounded mx-auto mb-1 flex items-center justify-center text-white text-xs">
                                  &lt;/&gt;
                                </div>
                                <div className="text-xs font-medium">JavaScript Course</div>
                                <div className="text-xs text-gray-500">8 lessons</div>
                              </div>
                            </div>
                            <div className="bg-blue-200 rounded-lg p-2 aspect-square flex items-center justify-center">
                              <div className="text-center">
                                <div className="w-6 h-6 bg-blue-500 rounded mx-auto mb-1"></div>
                                <div className="text-xs font-medium">Photography Course</div>
                                <div className="text-xs text-gray-500">6 lessons</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Student Avatars */}
                        <div className="flex -space-x-2 mt-4">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className={`w-8 h-8 rounded-full border-2 border-white ${i === 1 ? 'bg-orange-400' : i === 2 ? 'bg-purple-400' : i === 3 ? 'bg-blue-400' : 'bg-green-400'}`}></div>
                          ))}
                          <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                            <span className="text-xs text-gray-600">+</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* View All Projects Button */}
            <div className="text-center mt-12">
              <button className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2">
                <span>View All Projects</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 leading-tight">
                Meet the creative minds<br />
                behind <span className="italic font-light text-gray-600">our success</span>
              </h2>
            </div>

            {/* Team Members Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Team Member 1 */}
                <div className="group text-center">

                  <img className='h-76 rounded-xl' src="/1.png" alt="" />

                </div>
                <div className="group text-center">

                  <img className='h-76 rounded-xl' src="/1.png" alt="" />

                </div> <div className="group text-center">

                  <img className='h-76 rounded-xl' src="/1.png" alt="" />

                </div> <div className="group text-center">

                  <img className='h-76 rounded-xl' src="/1.png" alt="" />

                </div>

                {/* Team Member 2 */}

              </div>

            {/* Join Team CTA */}
            <div className="text-center mt-16">
              <div className="inline-block">
                <p className="text-gray-600 mb-4">Want to join our amazing team?</p>
                <button className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2">
                  <span>View Open Positions</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className=" py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 leading-tight">
                Pick the plan that<br />
                fits your <span className="italic font-light text-gray-600">start-up</span>
              </h2>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {/* Starter Plan */}
              <div className="bg-yellow-300 rounded-3xl p-8 relative overflow-hidden">
                <div className="grid grid-cols-2 gap-8 h-full">
                  {/* Left Side - Plan Info */}
                  <div className="flex flex-col">
                    <div className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold inline-block mb-4 w-fit">
                      Starter
                    </div>
                    <p className="text-gray-800 text-base leading-relaxed mb-8">
                      For companies who need design support. One request at a time
                    </p>

                    <div className="mt-auto">
                      <div className="text-6xl font-bold text-black mb-2">
                        <span className="text-3xl">$</span>50
                        <span className="text-lg font-normal text-gray-700 ml-2">/ ₹4500</span>
                      </div>

                      <button className="bg-white text-black px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2 mt-6">
                        <span>Let's Collaborate</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right Side - Features */}
                  <div>
                    <div className="text-black font-bold text-sm mb-4">Features</div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-black text-sm">Design Updates Every 2 Days</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-black text-sm">Mid-level Designer</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-black text-sm">SEO optimization</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-black text-sm">Monthly analytics</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-black text-sm">2x Calls Per Month</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-black text-sm">License free assets</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pro Plan */}
              <div className="bg-blue-600 text-white rounded-3xl p-8 relative overflow-hidden">
                <div className="grid grid-cols-2 gap-8 h-full">
                  {/* Left Side - Plan Info */}
                  <div className="flex flex-col">
                    <div className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold inline-block mb-4 w-fit">
                      Pro
                    </div>
                    <p className="text-blue-100 text-base leading-relaxed mb-8">
                      2x the speed. Great for an MVP, Web App or complex problem
                    </p>

                    <div className="mt-auto">
                      <div className="text-6xl font-bold text-white mb-2">
                        <span className="text-3xl">$</span>80
                        <span className="text-lg font-normal text-blue-200 ml-2">/ ₹6999</span>
                      </div>

                      <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2 mt-6">
                        <span>Let's Collaborate</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right Side - Features */}
                  <div>
                    <div className="text-white font-bold text-sm mb-4">Features</div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-sm">Design Updates Daily</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-sm">Senior-level Designer</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-sm">AI Advisory Framework</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-sm">Full-service Creative Team</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-sm">4x Calls Per Month</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-sm">License free assets</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">Need a custom solution for your enterprise?</p>
              <button className="text-black font-semibold hover:underline">
                Contact us for enterprise pricing
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HeroSection;





















 -->
