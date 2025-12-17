"use client";

import Image from "next/image";
import Link from "next/link";
import TimelineItem from "../project-achivement/timeline";

interface TimelineItem {
  title: string;
  description: string;
  extra: string;
  year: string;
}

const ProjectAchivement = () => {
  // Data for the cards
  const cardsData = [
    {
      image: "/tower-installation.png",
      title: "Tower installation",
      description:
        "Our tower installation services are rooted in compliance with international and local standards, ensuring that our installations are not only robust but also safe and efficient. We strictly follow the guidelines ",
      href: "/project-achivement/tower-installation",
      tags: ["#Project History Tower Installation"],
      link: "/project-achivement/tower-installation", // add this property
    },
    {
      image: "/transformer-installation.png",
      title: "Transformer installation",
      description:
        "We strictly comply with both international and local standards in all our transformer installation projects. By following the guidelines and regulations set by industry authorities, we ensure the reliability",
      href: "/project-achivement/transformer-installation",
      tags: ["#Project History Transformer Installation"],
      link: "/project-achivement/transformer-installation", // add this property
    },
    {
      image: "/circuit-reparing.png",
      title: "Circuit Reparing",
      description:
        "We strictly adhere to both international and local standards in all our circuit repair projects. By following the guidelines and regulations set by industry authorities, we ensure the reliability, efficiency",
      href: "/project-achivement/circuit-reparing",
      tags: ["#Project history Circuits Repairing"],
      link: "/project-achivement/circuit-reparing", // add this property
    },
    {
      image: "/edp.png",
      title: "EDP collaboration",
      description:
        "Ambitbound Technology and Myanmar Alliance Power have collaboratively developed EDP (Easy Documentation Pro), combining our expertise and resources to offer an exceptional documentation solution.",
      href: "/project-achivement/circuit-reparing",
      tags: ["#EDP", "#MAP", "#technology"],
      link: "/project-achivement/edp", // add this property
    },
  ];

  const timelineData: TimelineItem[] = [
    {
      title: "Telenor-Ooredoo (Daydaye-Pharpon)",
      description:
        "Pretium lectus quam id leo. Urna et pharetra aliquam vestibulum morbi blandit cursus risus.",
      year: "2016",
      extra: "",
    },
    {
      title: "Telenor-Ooredoo(Pathein-Chaung Tha)",
      description:
        "Pretium lectus quam id leo. Urna et pharetra aliquam vestibulum morbi blandit cursus risus.",
      year: "2017",
      extra: "",
    },
    {
      title: "Total ENP Myanmar T&E",
      description:
        "Pretium lectus quam id leo. Urna et pharetra aliquam vestibulum morbi blandit cursus risus.",
      year: "2018",
      extra: "",
    },
    {
      title: "Transformer Installation Project",
      description: "DG Maintenance Project",
      year: "2019",
      extra: "",
    },
    {
      title: "DG Maintenance Project",
      description:
        "Pretium lectus quam id leo. Urna et pharetra aliquam vestibulum morbi blandit cursus risus.",
      year: "2020",
      extra: "",
    },
    {
      title: "DG Maintenance Project",
      description:
        "Pretium lectus quam id leo. Urna et pharetra aliquam vestibulum morbi blandit cursus risus.",
      year: "2021",
      extra: "",
    },
    {
      title: "DG Maintenance Project",
      description:
        "Pretium lectus quam id leo. Urna et pharetra aliquam vestibulum morbi blandit cursus risus.",
      year: "2022",
      extra: "",
    },
    {
      title: "DG Maintenance Project",
      description:
        "Pretium lectus quam id leo. Urna et pharetra aliquam vestibulum morbi blandit cursus risus.",
      year: "2023",
      extra: "",
    },
    {
      title: "EDP PartnerShip Development with AmbitBound(It Solution)",
      description:
        "Developed a ticket system to lighten the process done by admin/Engineers",
      year: "2024",
      extra: "",
    },
  ];

  return (
    <>
      <div className="relative w-full h-[30rem] text-base md:text-lg">
        <Image
          src="/achivement-bg.png"
          alt=""
          layout="fill"
          objectFit="cover"
          className="rounded-bl-md rounded-br-md"
        />
        <div className="absolute inset-0 flex items-center justify-start px-4 md:px-48">
          <div className="text-white text-left">
            <h1 className="font-bold pb-4 md:pb-8 text-2xl md:text-4xl">
              Your Adventure <br className="pt-2 md:pt-8" />
              Awaits
            </h1>
            <p className="text-base md:text-lg">
              Acme Outdoors is an outdoor and adventure shop located in the
              Boathouse District in Oklahoma City.
            </p>
            {/* <div className="mt-4 pt-5">
        <a
          href="/shop"
          className="btn light outline w-button bg-transparent border border-white text-white hover:bg-white hover:text-gray-800 p-2 md:p-3 text-sm md:text-base"
        >
          Shop Merch
        </a>
      </div> */}
          </div>
        </div>
      </div>

      <div
        className=" flex justify-center text-3xl py-16  font-bold	"
        data-aos="fade-up"
      >
        Project History
      </div>

      {/* Container for horizontal cards */}
      <div className="flex justify-center " data-aos="fade-up">
        <div className="w-full max-w-2xl">
          <div className="grid grid-cols-2 gap-2">
            {cardsData.map((card, index) => (
              <Link key={index} href={card.link}>
                <div
                  className="rounded overflow-hidden shadow-lg cursor-pointer h-full"
                  style={{ margin: "5px" }}
                >
                  <img
                    className="w-full h-40 object-cover"
                    src={card.image}
                    alt={card.title}
                  />
                  <div className="px-4 py-2">
                    <div className="font-bold text-lg mb-1">{card.title}</div>
                    <p className="text-gray-700 text-sm">{card.description}</p>
                  </div>
                  <div className="px-4 pt-2 pb-1">
                    {card.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-block bg-gray-200 rounded-full px-2 py-0.5 text-xs font-semibold text-gray-700 mr-1 mb-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className=" flex justify-center text-2xl pt-16  font-bold	">
        Our Company History
      </div>
      {/* Comapny History */}
      <div
        className="space-y-4 p-16  relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent"
        data-aos="fade-up"
      >
        {timelineData.map((item, index) => (
          <TimelineItem href={""} key={index} {...item} />
        ))}
      </div>

    </>
  );
};

export default ProjectAchivement;
