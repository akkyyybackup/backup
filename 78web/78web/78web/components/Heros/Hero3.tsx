import React from "react"

const page = () => {
  return (
    <div className="body w-full flex items-center justify-start flex-col  min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url("/carlogo.png' }}>
      <Nav />
      <div className="  w-full min-h-[calc(100vh-66px)] flex flex-col items-center justify-start " >
        <div className="1 pt-20">
          <h1 className=" font-serif font-extrabold text-9xl tracking-widest">𝒫𝑜𝓇𝓈𝒸𝒽𝑒</h1>

          <h2 className=" font-sans font-extrabold text-6xl italic">Taycan</h2>

        </div>
        <div className="2 h-80 flex flex-col items-center justify-center gap-4">

        </div>
        <div className="mt-3 w-full h-20 flex justify-between px-10 items-center text-black text-2xl ">
          <h2 className="-rotate-90 -translate-y-18 font-serif font-normal">SCROLL DOWN  </h2>
          <div className="flex items-center gap-2 bg-black text-white p-3 rounded font-serif font-bold text-sm">
            <img className="h-30 w-30" src="https://static.vecteezy.com/system/resources/previews/047/543/981/non_2x/car-minimalist-logo-design-template-free-vector.jpg" alt="Car logo" />
           
          </div>
        </div>
      </div>

    </div>
  );
}
export default page

const Nav = () => {
  return (
    <>


      <nav className="w-full bg-[#e9e9ea] rounded-t-xl flex items-center  ">
        {/* Logo */}
        <div className="flex items-center w-15 h-12">
          <span className="font-bold text-[2rem] tracking-widest font-sans" style={{ fontFamily: 'monospace' }}>
            <img className="h-full w-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhrDDG9MRlfLLJU3YcwFwfrndhpskMygMJZg&s" alt="" />
          </span>
        </div>
        {/* Center menu */}
        <ul className="flex-1  flex items-center justify-center gap-6 text-xs font-semibold text-[#222]">
          <li className="cursor-pointer hover:underline">Cayenne </li>
          <li className="cursor-pointer hover:underline">Taycan</li>
          <li className="cursor-pointer hover:underline">Macan</li>
          <li className="cursor-pointer hover:underline">Panamera</li>
          <li className="cursor-pointer hover:underline">918 Spyder</li>
          <li className="cursor-pointer hover:underline">Cayman</li>
          <li className="cursor-pointer hover:underline">ENERGY</li>
        </ul>
        {/* Right menu */}
        <div className="flex items-center p-4 gap-4 bg-white font-serif font-bold text-3xl   rounded-tr-xl rounded-br-xl h-14">
          <span className="text-xs  text-[#222] cursor-pointer hover:underline">SHOP</span>
          <span className="text-xs  text-[#222] cursor-pointer hover:underline">SIGN IN</span>
          {/* Hamburger Icon */}

        </div>
      </nav>
    </>
  )
}