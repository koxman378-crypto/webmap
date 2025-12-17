"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function AppBar() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [appBarFixed, setAppBarFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const position = window.pageYOffset;
      setScrollPosition(position);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (scrollPosition > 0) {
      setAppBarFixed(true);
    } else {
      setAppBarFixed(false);
    }
  }, [scrollPosition]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <div className="flex items-center justify-center bg-black py-2">
        <a
          href="/announcement"
          className="banner w-inline-block text-1xl text-white flex items-center"
        >
          <button className="bg-[#eb5757] text-white px-2  rounded mr-2">
            Announcement
          </button>
          How were responding to COVID-19
        </a>
      </div>
      <nav
        className={`p-4 ${
          appBarFixed ? "fixed top-0 left-0 w-full z-10" : ""
        } bg-gradient-to-b from-[#1d2671] to-[#c33764]`}
      >
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-white text-2xl font-bold">
            <Image
              src="/map-logo.png"
              alt="MyApp Logo"
              width={90}
              height={40}
            />
          </div>
          <div className="hidden md:flex space-x-6">
            <Link
              href="/"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              About
            </Link>
            <Link
              href="/project-achivement"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              Project Achievement
            </Link>
            <Link
              href="/services"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              Service
            </Link>
            <Link
              href="/contact"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              Contact
            </Link>
          </div>
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none"
            >
              {menuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden flex flex-col mt-2 space-y-4">
            <Link
              href="/"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-white hover:bg-black hover:text-white px-4 py-2 rounded-lg text-lg"
            >
              Contact
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
