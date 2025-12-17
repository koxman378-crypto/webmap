"use client";

import Image from "next/image";
import { FunctionComponent, useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";

interface StatProps {
  value: string;
  label: string;
}

const Stat: FunctionComponent<StatProps> = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center border-r-2 border-gray-600">
      <div className="text-2xl md:text-4xl font-bold">{value}</div>
      <div className="text-center">
        <p className="text-base md:text-lg pt-4">{label}</p>
      </div>
    </div>
  );
};

const Home: FunctionComponent = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
    });
  }, []);
  return (
    <>
      <div className="relative w-full h-[30rem] text-base md:text-lg">
        <Image
          src="/bg.jpg"
          alt=""
          layout="fill"
          objectFit="cover"
          className="rounded-bl-md rounded-br-md"
        />
        <div className="absolute inset-0 flex items-center justify-start px-4 md:px-48">
          <div className="text-white text-left">
            <h1 className="font-bold pb-4 md:pb-8 text-2xl md:text-4xl">
              Myanmar Alliance Power Co.Ltd
              <br className="pt-2 md:pt-8" />
              since 2016.
            </h1>
            <p className="text-base md:text-lg">
              Myanmar Alliance Power (MAP) is a leading local service provider
              established in 2016. We specialize in ODN Design Planning, Build
              services for FTTX infrastructures, Optical Fiber Network
              Infrastructure, Data Centers, and more. We serve various
              industries, offering the latest technology in ELV systems for
              security and convenience.
            </p>
            <div className="mt-4 pt-5">
              <a
                href="/services"
                className="btn light outline w-button bg-transparent border border-white text-white hover:bg-white hover:text-gray-800 p-2 md:p-3 text-sm md:text-base"
              >
                Services
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col items-center justify-center h-auto py-24 text-base md:text-lg p-4 text-center">
        <h1 className="mb-2 font-bold text-2xl md:text-4xl" data-aos="fade-up">
          We are ready to
          <span style={{ color: "#eb5757" }}> fulfill your needs</span>
        </h1>

        <div className="w-3/5">
          <p className="p-4 text-base md:text-lg" data-aos="fade-up">
            Established in 2016, Myanmar Alliance Power has grown to become a
            key player in IT Infrastructure Electronics Civil Mechanical and
            Electrical Engineering services Our commitment to excellence and
            continuous improvement has driven us to invest in the latest
            technologies and skilled workforce.
          </p>
        </div>
      </div>

      <div className="flex flex-row md:flex-row sm:flex-col pb-16">
        <div className="container mx-auto mt-12 pb-8 grid grid-cols-4 gap-5 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4">
          <Stat value="8+" label="Strong Telecom Exp over" />{" "}
          <Stat
            value="40+"
            label="Amazing project managing and coordination team members"
          />
          <Stat value="40+" label="Clients served" />
          <Stat value="20+" label="Partnerships" />
        </div>
      </div>

      <div className="w-full flex flex-col items-center justify-center h-auto text-black p-4 text-center py-8">
        <h1 className="mb-2 text-black font-bold text-3xl md:text-5xl">
          Our Core
          <span style={{ color: "#eb5757" }}> Values</span>
        </h1>

        <div className="w-1/5">
          <p className="p-4 text-base md:text-lg">
            Community Focus, Sustainability, Quality, Innovation, Customer
            Commitment, Integrity, Collaboration, and Safety.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-col sm:flex-col pb-16">
        <div className="container mx-auto mt-12 pb-8 flex justify-between">
          <div className="w-1/2 md:w-1/2 sm:w-full pt-8">
            <h3
              className="text-3xl md:text-4xl font-bold mb-4"
              data-aos="fade-left"
            >
              Our Vision
            </h3>
            <p className="text-base md:text-lg text-left" data-aos="fade-right">
              To be the premier provider of innovative and sustainable fiber
              solutions in our community, enhancing local industries and
              improving everyday life.
            </p>
          </div>
          <div className="md:px-8 lg:px-12"></div>
          <div className="w-1/2 md:w-1/2 sm:w-full" data-aos="fade-up">
            <Image
              src="/missions.png"
              alt="Image"
              width={400}
              height={200}
              className="object-contain w-full rounded-xl"
            />
          </div>
        </div>

        <div className="container  mx-auto mt-8 pb-8 flex justify-between">
          <div className="w-1/2 md:w-1/2 sm:w-full" data-aos="fade-up">
            <Image
              src="/missiontt.jpg"
              alt="Image"
              width={400}
              height={200}
              className="h-[50vh] object-cover w-full rounded-xl"
            />
          </div>
          <div className="md:px-8 lg:px-12"></div>
          <div className="w-1/2 md:w-1/2 sm:w-full">
            <h3
              className="text-3xl md:text-4xl font-bold mb-4 pt-8"
              data-aos="fade-right"
            >
              Our Mission
            </h3>
            <p className="text-base md:text-lg text-left" data-aos="fade-left">
              To produce high-quality fiber products that meet the needs of
              local businesses and consumers while fostering a commitment to
              environmental stewardship, community engagement, and continuous
              improvement.
            </p>
          </div>
        </div>
      </div>

      {/* OUr Service Cards */}
      <div
        className="flex justify-center text-4xl py-12 font-bold text-center"
        data-aos="fade-up-right"
      >
        Our Services
      </div>
      <p
        className="text-xl text-gray-600 text-center mb-12 max-w-sm mx-auto"
        data-aos="fade-up"
      >
        We offer AI-powered solutions to revolutionize business operations. Our
        services streamline processes, enhance decision-making, and drive
        innovation.
        <Link
          href="/services"
          className="text-orange-500 pl-8 hover:text-orange-700"
        >
          View More
        </Link>
      </p>

      <div
        className="flex flex-wrap justify-center mt-10 mb-10 pb-20 text-base"
        data-aos="fade-up"
      >
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="p-4 max-w-md flex-basis-1/2 xl:flex-basis-1/3"
          >
            <div className={`flex rounded-lg h-full bg-gray-800 p-8 flex-col`}>
              <div className="flex items-center mb-5">
                <div
                  className={`w-12 h-12 mr-5 inline-flex items-center justify-center rounded-full bg-gray-800 text-gray-200 flex-shrink-0`}
                >
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-7 h-7"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                </div>
                <h2 className="text-2xl text-gray-200 dark:text-gray-200 font-medium">
                  {service.title}
                </h2>
              </div>
              <div className="flex flex-col justify-between flex-grow">
                <p className="leading-relaxed text-gray-400 dark:text-gray-400">
                  {service.description}
                </p>
                <Link
                  href={service.link}
                  className="mt-5 text-gray-200 dark:text-gray-200 hover:text-blue-600 inline-flex items-center"
                >
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-5 h-5 ml-4"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Btm Image */}
      <div className="relative w-full h-[20rem] ">
        <Image src="/home.jpg" alt="" layout="fill" objectFit="cover" />
        <div className="absolute inset-0 flex items-center justify-end px-4 md:px-48">
          <div className="text-white text-right text-sm md:text-lg">
            <h1 className="text-2xl md:text-4xl font-bold pb-2 pt-2">
              How were keeping you
              <br className="pt-2 md:pt-8" />
              safe during COVID-19
            </h1>
            <p>
              As an outdoor shop, weve taken precautionary measures to ensure
              the safety of all our customers and team members.
            </p>
            <div>
              <a
                href="/alert/how-were-responding-to-covid-19"
                className="btn light hero safe w-button"
              >
                Read Our Statement
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

const servicesData = [
  {
    title: "Outside Plant UG OH Duct installation",
    description:
      "Our Outside Plant services include comprehensive Underground (UG) and Overhead (OH) duct installations. We design and deploy robust duct systems to support high-capacity fiber optic networks. ",
    link: "/services/outside-plant-installation",
  },
  {
    title: "Fiber Optic cable laying and Last mile Installation",
    description:
      "We specialize in fiber optic cable laying, ensuring efficient and secure deployment from the central hub to the end user.",
    link: "/services/fiber-optic",
  },
  {
    title: "ODN implementation",
    description:
      "Our Optical Distribution Network (ODN) implementation service provides a complete solution for distributing fiber optic signals. ",
    link: "/services/odn-implementation",
  },
];
