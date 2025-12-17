import Image from "next/image";

const TransformerInstallation = () => {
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
            Transformer Installation
          </h1>
          <p className="text-base md:text-lg pt-12">
            Project Achivement <span>&gt;</span> Transformer Installation
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-10 text-gray-500 flex flex-col items-start">
        <Image
          src="/transformer-installation.png"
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
        <h2 className="font-bold text-2xl md:text-3xl mb-2 pt-12">
          Myanmar Alliance Company: Excellence in Transformer Installation
        </h2>
        <p className="text-base">
          Unmatched Expertise and Quality Myanmar Alliance Company is a leader
          in transformer installation services, known for our exceptional
          commitment to quality and reliability. Our experienced team ensures
          every transformer installation project meets the highest standards,
          providing robust and efficient electrical infrastructure crucial for
          modern energy needs.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Adherence to Industry Standards
        </h3>
        <p className="text-base">
          We strictly comply with both international and local standards in all
          our transformer installation projects. By following the guidelines and
          regulations set by industry authorities, we ensure the reliability,
          efficiency, and safety of our installations. This commitment to
          industry standards underpins our dedication to delivering superior
          services that our clients can trust.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Health, Safety, and Environment (HSE) Compliance
        </h3>
        <p className="text-base">
          At Myanmar Alliance Company, we prioritize the health and safety of
          our workforce and the protection of the environment. Our comprehensive
          Health, Safety, and Environment (HSE) policies cover all aspects of
          our transformer installation processes. Our teams undergo regular
          training to stay updated on the latest HSE practices, ensuring a safe
          working environment and minimal environmental impact. This dedication
          to HSE compliance enhances the overall quality and sustainability of
          our projects.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Cutting-Edge Technology
        </h3>
        <p className="text-base">
          We employ the latest technology and equipment in our transformer
          installation projects to ensure precision and efficiency. Our use of
          state-of-the-art tools and machinery allows us to perform
          installations with high accuracy, reducing the likelihood of errors
          and ensuring optimal performance. By integrating advanced technology
          into our operations, we can complete projects quickly and reliably,
          meeting our clients needs in a timely manner.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Skilled and Experienced Workforce
        </h3>
        <p className="text-base">
          Our team of highly skilled and experienced professionals is the
          foundation of our success. Each member of our workforce is
          meticulously trained and possesses a deep understanding of transformer
          installation techniques and best practices. Their expertise enables us
          to tackle even the most challenging projects with confidence, ensuring
          that every installation is completed to the highest standards of
          quality and safety.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Comprehensive Project Management
        </h3>
        <p className="text-base">
          We provide end-to-end project management services, overseeing every
          phase of the transformer installation process from planning and design
          to execution and maintenance.Our project management approach involves
          meticulous planning, clear communication, and a strong focus on
          meeting deadlines and budgets. This comprehensive management ensures
          that our projects are delivered on time, within budget, and to the
          complete satisfaction of our clients.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Commitment to Customer Satisfaction
        </h3>
        <p className="text-base">
          Customer satisfaction is central to our business philosophy. We work
          closely with our clients to understand their specific needs and tailor
          our services to meet those requirements. Our responsive customer
          support and transparent communication channels ensure that our clients
          are always informed and involved throughout the project lifecycle.
          This customer-centric approach has earned us a reputation for
          reliability and excellence in the transformer installation industry.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Environmental Responsibility
        </h3>
        <p className="text-base">
          We recognize the importance of environmental stewardship and are
          committed to minimizing the environmental impact of our operations.
          Our transformer installations are designed and executed with
          sustainability in mind, incorporating eco-friendly practices and
          materials wherever possible. By prioritizing environmental
          responsibility, we contribute to the preservation of our natural
          resources and promote a greener future for Myanmar.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">Conclusion</h3>
        <p className="text-base">
          Myanmar Alliance Company stands at the forefront of the transformer
          installation industry, distinguished by our unwavering commitment to
          quality, safety, and customer satisfaction. Our adherence to industry
          standards, comprehensive HSE policies, cutting-edge technology, and
          skilled workforce ensure that we deliver exceptional transformer
          installation services that our clients can rely on. Choose Myanmar
          Alliance Company for your next transformer installation project and
          experience the excellence that comes with partnering with the best in
          the business.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-12">
          Project Achievements:
        </h3>

        <div className="w-full overflow-x-autopy-8">
          <table className="w-full text-base border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-2 py-1 text-left">No.</th>
                <th className="px-2 py-1 text-left">Project Location</th>
                <th className="px-2 py-1 text-left"> Year</th>
                <th className="px-2 py-1 text-left">Project Scope</th>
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
    Client: "East Dagon Industrial Zone(U Win Naing - Moden Ice)",
    ProjectYear: "2018",
    ProjectLocation: "33/0.4kV, 2000kVA Transformer Installation",
  },
  {
    No: 2,
    Client: "From the Hlawgar Substation to the Pearl Substation",
    ProjectYear: "2018",
    ProjectLocation: "33kVA Double Line Cable laying and Installation",
  },
  {
    No: 3,
    Client: "From Pearl SubStation to Blue Mountain Factory",
    ProjectYear: "2018",
    ProjectLocation: "33kVA Cable laying and Installation",
  },
  {
    No: 4,
    Client: "Bago State, Local Industrial Zone ",
    ProjectYear: "2018-2019",
    ProjectLocation: "33/11kV , 4MVA Transformer Installation",
  },
  {
    No: 5,
    Client: "Bago State, Local Industrial Zone",
    ProjectYear: "2018-2019",
    ProjectLocation: "11/0.4kV, 2000kVA Transformer Installation",
  },
  {
    No: 6,
    Client: "Danu Phyu State, NEP Phase – 1",
    ProjectYear: "2019-2020",
    ProjectLocation:
      "11kVA Cable laying and Installation, 11/0.4kVA Transformer Installation",
  },
  {
    No: 7,
    Client:
      "Mandalay Region, 230kV Shwe Sar Yan Substation to Pathein Gyi Township, Kyauk Mee Substation",
    ProjectYear: "2020",
    ProjectLocation: "33kVA Cable laying and Installation",
  },
  {
    No: 8,
    Client: "Danu Phyu State, NEP Phase – 2",
    ProjectYear: "2020 – 2021",
    ProjectLocation:
      "11kVA Cable laying and Installation, 11/0.4kVA Transformer Installation",
  },
  {
    No: 9,
    Client:
      "Internal Revenue Department Housing(Labor Street, Quarter- D, Thingangyun Tsp)",
    ProjectYear: "2021",
    ProjectLocation:
      "33kVA Cable laying and Installation,33/11kV , 3MVA Transformer Installation",
  },
  {
    No: 10,
    Client:
      "Mandalay Region, 230kV Aung Pin Lel Substation to Mandalay University Substation",
    ProjectYear: "2019",
    ProjectLocation: "33kVA Cable laying and Installation",
  },
  {
    No: 11,
    Client:
      "Mandalay Region, Kyauk Seik Inn Substation  to Phyauk Seik Pin Communications Corps",
    ProjectYear: "2020",
    ProjectLocation: "33kVA Cable laying and Installation",
  },
  {
    No: 12,
    Client: "Kyauk Tan Industrial Zone Substation to MEC port",
    ProjectYear: "2021",
    ProjectLocation: "33kVA Cable laying and Installation",
  },
  {
    No: 13,
    Client: "Ton Tay Tsp, Ton Tay - Khat Ti Ya Line",
    ProjectYear: "2021",
    ProjectLocation: "33kV/11kV Double Line Cable laying and Installation",
  },
  {
    No: 14,
    Client: "Mayangone, Royal Road,  Residence of senior military officers",
    ProjectYear: "2022",
    ProjectLocation:
      "33kVA Cable laying and Installation,33/0.4kV, 1.25MVA Transformer Installation",
  },
  {
    No: 15,
    Client: "Nay Pyi Taw, Pokebathiri, 8 floor condominium",
    ProjectYear: "2022",
    ProjectLocation: "11/0.4kV, 1000kVA and 11kV Cable laying and Installation",
  },
  {
    No: 16,
    Client: "San Chaung Tsp, San Chaung Condominium",
    ProjectYear: "2022",
    ProjectLocation: "33/0.4kV, 2000kVA Transformer Installation",
  },
  {
    No: 17,
    Client: "Magway State, Min Buu Region, Sa Ku Township",
    ProjectYear: "2022",
    ProjectLocation: "11kV , 3.5MVA Transformer Installation",
  },
];

export default TransformerInstallation;
