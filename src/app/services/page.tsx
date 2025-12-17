import Image from "next/image";
import Link from "next/link";
import services from "../utility/services.json";

export default function Services() {
  return (
    <>
      <div className="relative w-full h-[25rem] text-sm md:text-base">
        <Image
          src="/bg.jpg"
          alt=""
          layout="fill"
          objectFit="cover"
          className="rounded-bl-md rounded-br-md"
        />
        <div className="absolute inset-0 flex items-center justify-start px-2 md:px-24">
          <div className="text-white text-left">
            <h1 className="font-bold pb-2 md:pb-4 text-xl md:text-3xl">
              Your Adventure <br className="pt-1 md:pt-4" />
              Awaits
            </h1>
            <p className="text-sm md:text-base">
              Acme Outdoors is an outdoor and adventure shop located in the
              Boathouse District in Oklahoma City.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center text-3xl py-8 font-bold">
        Our Services
      </div>

      <p className="text-sm text-gray-500 text-center mb-8">
        Explore our services and find the perfect adventure for you!
        Blablablabla
      </p>

      <div
        className="flex flex-wrap justify-center mt-6 mb-6 pb-12 text-sm"
        data-aos="fade-up"
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="p-2 max-w-sm flex-basis-1/2 xl:flex-basis-1/3"
          >
            <div className={`flex rounded-lg h-full bg-gray-800 p-6 flex-col`}>
              <div className="flex items-center mb-4">
                <div
                  className={`w-10 h-10 mr-4 inline-flex items-center justify-center rounded-full bg-gray-800 text-gray-200 flex-shrink-0`}
                >
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                </div>
                <h2 className="text-xl text-gray-200 dark:text-gray-200 font-medium line-clamp-2">
                  {service.title}
                </h2>
              </div>
              <div className="flex flex-col justify-between flex-grow">
                <p className="leading-relaxed text-gray-400 dark:text-gray-400">
                  {service.description}
                </p>
                <Link
                  href={service.link}
                  className="mt-4 text-gray-200 dark:text-gray-200 hover:text-blue-600 inline-flex items-center"
                >
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-4 h-4 ml-3"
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
    </>
  );
}
