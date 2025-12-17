import Image from "next/image";

const TowerInstallation = () => {
  return (
    <>
      <div className="relative w-full h-[30rem] text-base md:text-lg">
        <Image
          src="/achivement-bg.png"
          alt=""
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center">
          <h1 className="font-bold text-2xl md:text-4xl mb-4">
            Tower Installation
          </h1>
          <p className="text-base md:text-lg pt-12">
            Project Achivement <span>&gt;</span> Tower Installation
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-10 text-gray-500 flex flex-col items-start">
        <Image
          src="/tower-installation.png"
          alt=""
          width={1000}
          height={200}
          style={{
            position: "relative",
            width: "550px",
            maxWidth: "100%",
            aspectRatio: "70/45",
            margin: "2rem auto",
            borderRadius: "8px", // added to replace the "rounded-md" className
          }}
        />
        <h2 className="text-2xl font-bold mb-2 pt-12">
          Myanmar Alliance Company: Excellence in Tower Installation
        </h2>
        <h3 className="text-2xl font-bold mb-2 pt-8">
          Unmatched Expertise and Quality
        </h3>
        <p className="text-base">
          Myanmar Alliance Company is the leading provider of tower installation
          services in Myanmar, renowned for our commitment to excellence and
          adherence to the highest industry standards. Our experienced team
          ensures that every tower installation project meets rigorous quality
          benchmarks, delivering reliable and durable infrastructure to support
          modern telecommunications.
        </p>

        <h3 className="text-2xl font-bold mb-2 pt-4">
          Adherence to Industry Standards
        </h3>
        <p className="text-base">
          Our tower installation services are rooted in compliance with
          international and local standards, ensuring that our installations are
          not only robust but also safe and efficient. We strictly follow the
          guidelines and regulations set forth by industry authorities, which
          guarantees the reliability and safety of our installations. This
          adherence to standards is a testament to our commitment to delivering
          top-notch services that our clients can depend on.
        </p>

        <h3 className="text-2xl font-bold mb-2 pt-4">
          Health, Safety, and Environment (HSE) Compliance
        </h3>
        <p className="text-base">
          At Myanmar Alliance Company, the health and safety of our workforce
          and the protection of the environment are paramount. We have
          implemented comprehensive Health, Safety, and Environment (HSE)
          policies that govern all aspects of our tower installation processes.
          Our teams undergo regular training to stay updated with the latest HSE
          practices, ensuring a safe working environment and minimal
          environmental impact. This dedication to HSE compliance not only
          safeguards our employees but also enhances the overall quality and
          sustainability of our projects.
        </p>

        <h3 className="text-2xl font-bold mb-2 pt-4">
          Cutting-Edge Technology
        </h3>
        <p className="text-base">
          We leverage the latest technology and equipment in our tower
          installation projects to ensure precision and efficiency. Our use of
          state-of-the-art tools and machinery allows us to execute
          installations with a high degree of accuracy, reducing the likelihood
          of errors and ensuring optimal performance. By integrating advanced
          technology into our operations, we are able to complete projects more
          quickly and with greater reliability, meeting the needs of our clients
          in a timely manner.
        </p>

        <h3 className="text-2xl font-bold mb-2 pt-12">Project Achievements:</h3>

        <div className="w-full overflow-x-auto py-8">
          <table className="w-full text-base border-collapse ">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-2 py-1 text-left">No.</th>
                <th className="px-2 py-1 text-left">Client</th>
                <th className="px-2 py-1 text-left">Project Year</th>
                <th className="px-2 py-1 text-left">Project Location</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="px-2 py-1 text-left">{item.No}</td>
                  <td className="px-2 py-1 text-left">{item.Client}</td>
                  <td className="px-2 py-1 text-left">{item.ProjectYear}</td>
                  <td className="px-2 py-1 text-left">
                    {item.ProjectLocation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

const data = [
  {
    No: 1,
    Client: "TMH Telecom",
    ProjectYear: "2016",
    ProjectLocation: "Telenor-Ooredoo (Daydaye-Phyarpon) 26km Backbone 96F",
  },
  {
    No: 2,
    Client: "TMH Telecom",
    ProjectYear: "2016-2017",
    ProjectLocation: "Telenor-Ooredoo (Pathein-Chaung Tha) 77km Backbone 96F",
  },
  {
    No: 3,
    Client: "We Link",
    ProjectYear: "2017-2022",
    ProjectLocation:
      "Yangon Location (700 km) Turn Key FTTx ODN and Last Mile Projects Yangon Location (2500 Km) Customer Installation FTTx Projects",
  },
  {
    No: 4,
    Client: "MIH & TM",
    ProjectYear: "2017-2022",
    ProjectLocation:
      "Yangon Location (240 Km) FTTx ODN Projects and Last Mile Project",
  },
  {
    No: 5,
    Client: "UNILINK FTTX(2017-2018-Ongoing)",
    ProjectYear: "2017-2022",
    ProjectLocation:
      "Yangon Location (500 Km) FTTx ODN and Last Mile Projects, Nay Pyi Taw ODN project (2019)",
  },
  {
    No: 6,
    Client: "MPT FTTx Projects",
    ProjectYear: "2018-ongoing",
    ProjectLocation:
      "Yangon Areas: Installations and Maintenance (MTL, Pazuntaung, Mingalar Taung Nyunt, Botahtaung, Tamwe, North Dagon, East Dagon, South Oakkalar, Thingangyun, Kawhmu, Kaungyangone, Hmawbi, Taikkyi, Hlegu)Other Areas: Taungoo, Nay Pyi Daw, Pyay, Aung Lan, Pakokku, Chauk, Myaung Mya, Bogalae, Bagan Myothit, Nyaung-U, Chauk, Kuangyan Gone, Kaw Hmu, Ye, Latputa",
  },
  {
    No: 7,
    Client: "YTP FTTx Projects",
    ProjectYear: "2017-2022",
    ProjectLocation: "Yangon Areas: Fiber ODN and Maintenance",
  },
  {
    No: 8,
    Client: "AGB Telecom ",
    ProjectYear: "2018-ongoing",
    ProjectLocation:
      "POP Sites and B2B Customer Installations, ODN Installations, FTTx Installations And Fiber Maintenance (Yangon, East Shan State, Pyinmanar, Naypyitaw, Kalay)",
  },
  {
    No: 9,
    Client: "ISGM",
    ProjectYear: "2019-2022",
    ProjectLocation:
      "Third Party with ISGM for MPT ODN Network Installations and B2B Projects (Yangon)",
  },
  {
    No: 10,
    Client: "Total E&P Myanmar (2018- Ongoing)",
    ProjectYear: "2018-2022",
    ProjectLocation:
      "Instrumentation Process Installation and Maintenance, Fiber Maintenance and Vendor for Construction",
  },
  {
    No: 11,
    Client: "Fiber Materials Export and Import",
    ProjectYear: "2016-ongoing",
    ProjectLocation:
      "Mainly Supply to ODN and Last Miles Fiber Materials, such as Fiber Cables, Fiber Drop cable, Cable Reserved Iron Frame, Hoop, Cable Route Marker, Suspension Clamp, Steel Tape, Buckle Clip, Stay Rod, Concrete Pole and Foundation Jobs etc…",
  },
];

export default TowerInstallation;
