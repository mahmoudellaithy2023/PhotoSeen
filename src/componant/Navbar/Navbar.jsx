import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-black mb-5">
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        <h2 className="text-white text-2xl md:text-4xl font-bold">PhotoSeen</h2>

        <ul className="hidden md:flex gap-5">
          <li>
            <a
              href="#"
              className="text-mainColor text-[18px] font-bold border-b-2 border-mainColor"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-white opacity-50 text-[18px] hover:text-mainColor hover:opacity-100"
            >
              Gallery
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-white opacity-50 text-[18px] hover:text-mainColor hover:opacity-100"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-white opacity-50 text-[18px] hover:text-mainColor hover:opacity-100"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-white opacity-50 text-[18px] hover:text-mainColor hover:opacity-100"
            >
              Contact
            </a>
          </li>
        </ul>

        <ul className="hidden md:flex gap-2">
          <li>
            <div className="h-8 w-8 border rounded-full flex items-center justify-center">
              <i className="fa-brands fa-facebook text-white opacity-50"></i>
            </div>
          </li>
          <li>
            <div className="h-8 w-8 border rounded-full flex items-center justify-center">
              <i className="fa-brands fa-twitter text-white opacity-50"></i>
            </div>
          </li>
          <li>
            <div className="h-8 w-8 border rounded-full flex items-center justify-center">
              <i className="fa-brands fa-instagram text-white opacity-50"></i>
            </div>
          </li>
          <li>
            <div className="h-8 w-8 border rounded-full flex items-center justify-center">
              <i className="fa-brands fa-youtube text-white opacity-50"></i>
            </div>
          </li>
        </ul>

        <div className="md:hidden text-white">
          <button className="focus:outline-none">
            <i className="fa-solid fa-bars text-2xl"></i>
          </button>
        </div>
      </div>

      <div className="md:hidden flex flex-col items-center bg-gray-900 py-3 space-y-3">
        <a href="#" className="text-mainColor font-bold">
          Home
        </a>
        <a href="#" className="text-white opacity-70 hover:text-mainColor">
          Gallery
        </a>
        <a href="#" className="text-white opacity-70 hover:text-mainColor">
          Services
        </a>
        <a href="#" className="text-white opacity-70 hover:text-mainColor">
          About
        </a>
        <a href="#" className="text-white opacity-70 hover:text-mainColor">
          Contact
        </a>
      </div>
    </nav>
  );
}
