import Image from "next/image";

const CircuitReparing = () => {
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
            Circuit Reparing
          </h1>
          <p className="text-base md:text-lg pt-12">
            Project Achivement <span>&gt;</span> Circuit Reparing
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-10 text-gray-500 flex flex-col items-start">
        <Image
          src="/circuit-reparing.png"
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
          Myanmar Alliance Company: Excellence in Circuit Repairing
        </h2>
        <p className="text-base">
          Unmatched Expertise and Quality Myanmar Alliance Company is a premier
          provider of circuit repairing services, renowned for our exceptional
          commitment to quality and reliability. Our experienced team ensures
          that every circuit repair project is handled with precision and care,
          providing robust and efficient solutions essential for maintaining
          modern electrical systems.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Adherence to Industry Standards
        </h3>
        <p className="text-base">
          We strictly adhere to both international and local standards in all
          our circuit repair projects. By following the guidelines and
          regulations set by industry authorities, we ensure the reliability,
          efficiency, and safety of our repairs. This commitment to industry
          standards underscores our dedication to delivering superior services
          that our clients can trust.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Health, Safety, and Environment (HSE) Compliance
        </h3>
        <p className="text-base">
          At Myanmar Alliance Company, the health and safety of our workforce
          and the protection of the environment are top priorities. Our
          comprehensive Health, Safety, and Environment (HSE) policies cover all
          aspects of our circuit repair processes. Our teams undergo regular
          training to stay updated on the latest HSE practices, ensuring a safe
          working environment and minimal environmental impact. This dedication
          to HSE compliance enhances the overall quality and sustainability of
          our projects.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Cutting-Edge Technology
        </h3>
        <p className="text-base">
          We employ the latest technology and equipment in our circuit repair
          projects to ensure precision and efficiency. Our use of
          state-of-the-art tools and machinery allows us to perform repairs with
          high accuracy, reducing the likelihood of errors and ensuring optimal
          performance. By integrating advanced technology into our operations,
          we can complete projects quickly and reliably, meeting our clients
          needs in a timely manner.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Skilled and Experienced Workforce
        </h3>
        <p className="text-base">
          Our team of highly skilled and experienced professionals is the
          cornerstone of our success. Each member of our workforce is
          meticulously trained and possesses a deep understanding of circuit
          repair techniques and best practices. Their expertise enables us to
          tackle even the most challenging projects with confidence, ensuring
          that every repair is completed to the highest standards of quality and
          safety.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Comprehensive Project Management
        </h3>
        <p className="text-base">
          We provide end-to-end project management services, overseeing every
          phase of the circuit repair process from diagnosis and planning to
          execution and testing. Our project management approach involves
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
          reliability and excellence in the circuit repair industry.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Environmental Responsibility
        </h3>
        <p className="text-base">
          We recognize the importance of environmental stewardship and are
          committed to minimizing the environmental impact of our operations.
          Our circuit repairs are designed and executed with sustainability in
          mind, incorporating eco-friendly practices and materials wherever
          possible. By prioritizing environmental responsibility, we contribute
          to the preservation of our natural resources and promote a greener
          future for Myanmar.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">Conclusion</h3>
        <p className="text-base">
          Myanmar Alliance Company stands at the forefront of the circuit repair
          industry, distinguished by our unwavering commitment to quality,
          safety, and customer satisfaction. Our adherence to industry
          standards, comprehensive HSE policies, cutting-edge technology, and
          skilled workforce ensure that we deliver exceptional circuit repair
          services that our clients can rely on. Choose Myanmar Alliance Company
          for your next circuit repair project and experience the excellence
          that comes with partnering with the best in the business.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-12">
          Project Achievements:
        </h3>

        <div className="w-full overflow-x-auto py-8">
          <table className="w-full text-base border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-2 py-1 text-left">No.</th>
                <th className="px-2 py-1 text-left">Client</th>
                <th className="px-2 py-1 text-left">Project Year</th>
                <th className="px-2 py-1 text-left">Service</th>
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
    Client: "Elite express",
    ProjectYear: "2017-ongoing",
    ProjectLocation: "Scania ECU, COO6,COO7 circuit repair",
  },
  {
    No: 2,
    Client: "Octagon",
    ProjectYear: "2018-ongoing",
    ProjectLocation: "Scania ECU, COO6,COO7 circuit repair",
  },
  {
    No: 3,
    Client: "YOMA Holding",
    ProjectYear: "2019-ongoing",
    ProjectLocation: "350kVA, 550kVA Gen set ECUs and Controller repair",
  },
  {
    No: 4,
    Client: "Pan Hlaing Housing",
    ProjectYear: "2019-ongoing",
    ProjectLocation: "350kVA, 550kVA Gen set ECUs and Controller repair",
  },
  {
    No: 5,
    Client: "BYMA",
    ProjectYear: "2018-ongoing",
    ProjectLocation: "Tower and Crawler ECU repair",
  },
  {
    No: 6,
    Client: "Denko",
    ProjectYear: "2018-ongoing",
    ProjectLocation: "Scania ECU, COO6,COO7 circuit repair",
  },
];

export default CircuitReparing;
