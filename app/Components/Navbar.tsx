"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-black/80 backdrop-blur-md py-4 px-4">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto">
        
        {/* LOGO TEXT (Restored) */}
        <Link href="/" className="flex items-center">
          <span className="self-center text-xl md:text-2xl font-bold whitespace-nowrap text-white tracking-wide">
            REVIVE <span className="text-cyan-400">AUTO DETAILING</span>
          </span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none"
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
          </svg>
        </button>

        {/* MENU LINKS */}
        <div className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`}>
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-700 rounded-lg bg-neutral-900 md:bg-transparent md:flex-row md:space-x-8 md:mt-0 md:border-0">
            <li>
              <Link href="#" className="block py-2 px-3 text-white bg-cyan-600 rounded md:bg-transparent md:text-cyan-400 md:p-0" aria-current="page">
                Home
              </Link>
            </li>
            <li>
              <Link href="#services" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-cyan-400 md:p-0 transition-colors">
                Packages
              </Link>
            </li>
            <li>
              <Link href="#contact" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-cyan-400 md:p-0 transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}