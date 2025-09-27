import React from 'react'

function page() {
  const avatars = [
    "https://randomuser.me/api/portraits/men/32.jpg",
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/56.jpg",
    "https://randomuser.me/api/portraits/women/67.jpg",
  ];
  return (
    <>
      <div className="min-h-screen p-10 flex flex-col items-start  text-white relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('./hero2bg.png')"
        }}>

        <nav className="mx-auto  flex items-center px-4 py-2 bg-[#213943] rounded-xl shadow-lg w-fit gap-2">
          {/* Cloud Icon */}
          <span className="flex items-center justify-center w-10 h-10 bg-blue-500 rounded-full mr-2">
            {/* Simple cloud SVG */}
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
              <path
                d="M18 18H7a5 5 0 1 1 1.2-9.85A7.002 7.002 0 0 1 19 13a4 4 0 0 1-1 7Z"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {/* Menu Items */}
          <ul className="flex items-center gap-4 text-[#E6ECEC] text-sm font-medium">
            <li className="hover:text-white cursor-pointer flex items-center gap-1">
              Features
              <svg className="inline" width="12" height="12" fill="none" viewBox="0 0 12 12">
                <path d="M3 5l3 3 3-3" stroke="#E6ECEC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
            <li className="hover:text-white cursor-pointer">Docs</li>
            <li className="hover:text-white cursor-pointer flex items-center gap-1">
              Tutorials
              <svg className="inline" width="12" height="12" fill="none" viewBox="0 0 12 12">
                <path d="M3 5l3 3 3-3" stroke="#E6ECEC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </li>
          </ul>
          {/* Spacer */}
          <div className="flex-1" />
          {/* Action Buttons */}
          <div className="flex gap-2 items-center">
            <button className="px-4 py-2 rounded-xl bg-[#324D5B] text-[#E6ECEC] text-sm font-semibold shadow-sm hover:bg-[#466a82] transition">Log in</button>
            <button className="px-4 py-2 rounded-xl bg-white text-[#213943] text-sm font-semibold shadow-sm border border-white hover:bg-[#e6ecec] transition">Register</button>
          </div>
        </nav>
        <section className="relative mx-auto flex flex-col items-center py-16 min-h-[340px]">
          {/* Badge */}
          <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-white/80 shadow text-xs font-medium  backdrop-blur">
            <span className="flex -space-x-2">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className="w-6 h-6 rounded-full border-2 border-white"
                  alt={`Avatar ${i + 1}`}
                />
              ))}
            </span>
            <span className="ml-2 text-[#23508e]">Most Trusted Airlines</span>
          </div>

          {/* Main Hero Text */}
          <h1 className="text-center text-[2.8rem] md:text-[4rem] font-bold text-[#1c3764] leading-tight">
          Fly Into New Experiences
          </h1>
          <div className="relative flex items-center justify-center mt-2">
            <span className="text-center text-[2.8rem] md:text-[4rem] font-bold text-[#2966e3] leading-tight">
            Pack Your Dreams
            </span>
            {/* Suitcase image */}
            <span className="mx-2 scale-90 hover:rotate-[20deg]  md:scale-100">
              <img
                src="https://www.lummi.ai/api/render/image/0af18d35-36ce-46f6-ba23-98e92425254f?token=eyJhbGciOiJIUzI1NiJ9.eyJpZHMiOlsiMGFmMThkMzUtMzZjZS00NmY2LWJhMjMtOThlOTI0MjUyNTRmIl0sInJlc29sdXRpb24iOiJtZWRpdW0iLCJyZW5kZXJTcGVjcyI6eyJlZmZlY3RzIjp7InJlZnJhbWUiOnt9fX0sInNob3VsZEF1dG9Eb3dubG9hZCI6ZmFsc2UsImp0aSI6IkRvVTEyZUhsRk90aWk2N0ZudlQ4eCIsImlhdCI6MTc1ODc2NzYyOCwiZXhwIjoxNzU4NzY3Njg4fQ.rUjXtZSElvFEdHNARg69vlDI369Fg9lREaG1ks-o-cI" // replace with your suitcase image path
                alt="Suitcase"
                className="w-14 h-14 md:w-20 md:h-20 inline-block rounded-lg shadow-lg border border-white -rotate-6"
              />
            </span>
            <span className="text-center text-[2.8rem] md:text-[4rem] font-bold text-[#2966e3] leading-tight">
            Go Beyond
            </span>
          </div>
          <div className='w-auto flex items-center justify-center h-70  '>
            <div className='w-72 overflow-hidden -translate-x-20 rounded-full h-40 bg-white border-black border-3 shadow-inner shadow-black '>
              <img className='w-full h-full' src="https://www.lummi.ai/api/render/image/5184440a-12b1-42b2-96c4-6c62ea06aba9?token=eyJhbGciOiJIUzI1NiJ9.eyJpZHMiOlsiNTE4NDQ0MGEtMTJiMS00MmIyLTk2YzQtNmM2MmVhMDZhYmE5Il0sInJlc29sdXRpb24iOiJtZWRpdW0iLCJyZW5kZXJTcGVjcyI6eyJlZmZlY3RzIjp7InJlZnJhbWUiOnt9fX0sInNob3VsZEF1dG9Eb3dubG9hZCI6ZmFsc2UsImp0aSI6Imt6TFBwMGFaUGp6VzMzZVFwRkxQTyIsImlhdCI6MTc1ODc2OTU0NSwiZXhwIjoxNzU4NzY5NjA1fQ.xSXqxQ79Xyy2vUupl4ss4IIlrGVyjTnkiJPxjS-d_ok" alt="" />
              </div>
            <h3>lets goF</h3>
            <img className='w-[210%] h-[270%] roatate-[20deg] ' src="/heroplane.png" alt="" />
          </div>
        </section>


      </div>

    </>
  )
}

export default page
