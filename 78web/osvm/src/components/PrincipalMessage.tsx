import React from 'react';

const PrincipalMessage = () => {
  return (
    <section className="relative bg-[#1976D2]">
      {/* Top Wave */}
      <div className="absolute -top-[1px] left-0 w-full overflow-hidden leading-[0] z-0">
        <svg
          className="relative block w-full h-16"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,80 
              C240,0 480,160 720,60 
              C960,-40 1200,160 1440,80 
              L1440,0 L0,0 Z"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Principal's Message
            </h2>
            <div className="prose prose-lg text-white max-w-none">
              <p className="mb-4">
                "Welcome to Om Sai Vidya Mandir, where we believe in nurturing
                not just academic excellence, but also character, creativity,
                and compassion in every student."
              </p>
              <p className="mb-4">
                Our commitment extends beyond traditional teaching methods. We
                focus on holistic development, ensuring our students are
                well-prepared for the challenges of tomorrow while maintaining
                strong moral values and cultural roots.
              </p>
              <p>
                Together, we create an environment where every child can
                discover their potential and emerge as confident, responsible,
                and successful individuals.
              </p>
            </div>
            <div className="mt-8">
              <p className="font-semibold text-white">Dr. Rajesh Kumar</p>
              <p className="text-gray-200">Principal, Om Sai Vidya Mandir</p>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div
              className="rounded-2xl shadow-2xl overflow-hidden h-[500px]"
              style={{
                backgroundImage:
                  'url("https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-amber-500 p-6 rounded-xl shadow-lg">
              <div className="text-white text-center">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute -bottom-[1px] left-0 w-full overflow-hidden leading-[0] z-0">
        <svg
          className="relative block w-full h-16 rotate-180"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,80 
              C240,0 480,160 720,60 
              C960,-40 1200,160 1440,80 
              L1440,0 L0,0 Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default PrincipalMessage;
