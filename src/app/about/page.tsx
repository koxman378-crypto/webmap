"use client";

import Image from "next/image";
import { FaCog, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

import { SetStateAction, useState } from "react";

export default function About() {
  const iconStyle = { fontSize: 20, color: "#eb5757" };

  return (
    <>
      <div className="relative w-full h-[30rem]">
        <Image
          src="/bg.jpg"
          alt=""
          layout="fill"
          objectFit="cover"
          className="rounded-bl-md rounded-br-md"
        />
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-center" data-aos="fade-up">
              <Image
                src="/about.png"
                alt=""
                width={500}
                height={150}
                className="rounded-xl object-cover"
              />
            </div>
            <div
              className="flex flex-col items-center md:items-start"
              data-aos="fade-left"
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 text-white text-center md:text-left">
                About Us
              </h2>
              <p className="text-base sm:text-lg md:text-xl w-full md:w-3/4 pt-4 sm:pt-6 md:pt-8 text-white text-center md:text-left">
                Myanmar Alliance Power MAP has been a leading local service
                provider since 2016. We specialize in ODN design, FTTX
                infrastructure optical fiber networks data centers and advanced
                ELV systems for enhanced security and convenience across various
                industries.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col items-center justify-center h-auto py-20 text-black p-4 text-left">
        <div className="flex flex-col md:flex-row justify-center items-start py-10">
          <div
            className="w-full max-w-xl pr-4 flex flex-col justify-between h-full mb-10 md:mb-0"
            data-aos="fade-left"
          >
            <div className="flex flex-col md:flex-row justify-start items-start pt-4">
              <div className="w-full md:w-full pr-4 mb-10 md:mb-0">
                <div className="flex flex-col">
                  <h2 className="text-2xl md:text-3xl font-bold mb-1">
                    Contact for our services 24/7
                  </h2>
                  <ul className="list-none mb-3">
                    <li className="flex items-center text-lg md:text-xl mb-2 py-8">
                      <FaEnvelope className="mr-3" style={iconStyle} />
                      Mail: map-tech@myanmaralliancepower.com
                    </li>
                    <li className="flex items-center text-lg md:text-xl mb-2 py-4">
                      <FaPhone className="mr-3" style={iconStyle} />
                      Phone: +959 422233399
                    </li>
                    <li className="flex items-center text-lg md:text-xl py-4">
                      <FaMapMarkerAlt className="mr-3" style={iconStyle} />
                      Address: 5, ROOM(4), 23 WARD, THAN THU MAR STREET,
                      THINGANGYUN TOWNSHIP, YANGON
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-auto" data-aos="fade-up">
            <Image
              src="/aboutt.png"
              alt="Service Image"
              width={500}
              height={400}
              className="rounded-xl object-cover"
            />
          </div>
        </div>
      </div>

      <div className="py-18"></div>
      <div className="relative w-full h-[30rem]  ">
        <Image
          src="/mission.jpg"
          alt=""
          layout="fill"
          objectFit="cover"
          className=""
        />
        <div className="absolute inset-0 flex items-center justify-center px-4 md:px-24 py-16">
          <div className="bg-gray-800 bg-opacity-50 w-full h-full absolute top-0 left-0 "></div>
          <div className="text-white text-center text-sm md:text-md z-10">
            <h1
              className="text-4xl md:text-5xl font-bold pb-1 pt-1"
              data-aos="fade-up-left"
            >
              Empowering Your Future with
              <br className="pt-1 md:pt-4" />
              our Services and Solutions.
            </h1>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col items-center justify-center h-auto py-20 text-black p-4 text-center">
        <h1
          className="mb-1 text-black font-bold text-2xl md:text-4xl"
          data-aos="fade-up"
        >
          Meet Our
          <span style={{ color: "#eb5757" }}> Experts</span>
        </h1>

        <div className="w-2/5	">
          <p className="p-4 text-md md:text-xl" data-aos="fade-up">
            Our people are fully qualified with all types of services whether
            its a commercial residential or industrial youll get a top-notch
            service.
          </p>
        </div>
      </div>

      <div
        className="w-full flex flex-col items-center justify-center h-auto py-20 text-black p-4 text-center"
        data-aos="fade-up"
      >
        <h1 className="mb-1 text-black font-bold text-2xl md:text-4xl pb-12">
          Project Organization Diagram
        </h1>
        <Image
          src="/organization.png"
          alt=""
          width={1000}
          height={500}
          className="rounded-md object-cover"
        />
      </div>

      <div
        className="w-full flex flex-col items-center justify-center h-auto py-20 text-black p-4 text-center"
        data-aos="fade-up"
      >
        <h1 className="mb-1 text-black font-bold text-2xl md:text-4xl pb-12">
          Comapny Organization Diagram
        </h1>
        <Image
          src="/company.png"
          alt=""
          width={1000}
          height={500}
          className="rounded-md object-cover"
        />
      </div>

      <div
        className="w-full flex flex-col items-center justify-center h-auto py-20 text-black p-4 text-center"
        data-aos="fade-up"
      >
        <h1 className="mb-1 text-black font-bold text-2xl md:text-4xl pb-12">
          Company Registration information
        </h1>
        <Image
          src="/compny-cert.png"
          alt=""
          width="520"
          height="390"
          className="rounded-md object-cover"
        />
      </div>
    </>
  );
}
