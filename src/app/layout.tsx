// app/layout.tsx
"use client";
import "./globals.css";
import { ReactNode, useState, useEffect } from "react";
import AppBar from "../app/components/Appbar";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa"; // Import social media icons

export default function RootLayout({ children }: { children: ReactNode }) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        // adjust the scroll position value to your liking
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <html lang="en">
      {/* <head>
        <link rel="icon" type="image/svg+xml" href={logo} />
      </head> */}
      <body>
        <AppBar />
        <main className="w-full">{children}</main>
        <footer className="bg-gray-800 text-white py-4 flex flex-wrap justify-between justify-content-center px-16 text-xs">
          <div className="w-full md:w-1/3 xl:w-1/3 p-4">
            <h2 className="font-bold mb-2 text-4xl">
              Myanmar Alliance <span className="text-[#FFC107]">Power</span>
            </h2>
            <p className="text-sm max-w-md"></p>
          </div>
          <div className="w-full md:w-1/3 xl:w-1/3 p-4">
            <h2 className="font-bold mb-2">Links</h2>
            <ul className="list-none mb-0">
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-200">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-orange-200"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="text-gray-300 hover:text-orange-200"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/project-achivement"
                  className="text-gray-300 hover:text-orange-200"
                >
                  Project Achivement
                </a>
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/3 xl:w-1/3 p-4">
            <h2 className="font-bold mb-2">Follow Us</h2>
            <div className="flex space-x-4 mb-4">
              <a href="https://www.facebook.com">
                <FaFacebookF className="text-white" size={24} />
              </a>
              <a href="https://www.twitter.com">
                <FaTwitter className="text-white" size={24} />
              </a>
              <a href="https://www.instagram.com">
                <FaInstagram className="text-white" size={24} />
              </a>
            </div>
            <h2 className="font-bold mb-2">Address</h2>
            <div className="flex space-x-4">
              <div>
                <p>
                  5, ROOM(4), 23 WARD, THAN THU MAR STREET, THINGANGYUN
                  TOWNSHIP,
                </p>
                <p>YANGON</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-500 h-1 w-full mb-4 " />

          <div className="flex mb-4  justify-items-stretch">
            <p className="text-gray-300">
              Copyright 2023 Myanmar Alliance Power
            </p>
            <div className="flex ml-auto gap-4 items-center pl-5">
              {" "}
              <a href="#" className="text-gray-300 hover:text-orange-200">
                Designed by Ambitbound Technology
              </a>
              {/* Add items-center to this container */}
              <a href="#" className="text-gray-300 hover:text-orange-200">
                Privacy Policy
              </a>
              <span className="mx-2 text-gray-300">|</span>
              <a href="#" className="text-gray-300 hover:text-orange-200">
                Terms & Conditions
              </a>
            </div>
          </div>
        </footer>
        {showButton && (
          <button
            className="fixed bottom-4 right-4 bg-gradient-to-b from-[#1d2671] to-[#c33764] bg-opacity-80 hover:bg-opacity-100 text-white font-bold py-2 px-4 rounded-full"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>
        )}
      </body>
    </html>
  );
}
