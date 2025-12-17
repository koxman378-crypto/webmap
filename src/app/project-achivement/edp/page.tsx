import Image from "next/image";

const Edp = () => {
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
            EDP Collboration
          </h1>
          <p className="text-base md:text-lg pt-12">
            Project Achivement <span>&gt;</span> EDP Collboration
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-10 text-gray-500 flex flex-col items-start">
        <Image
          src="/edp.png"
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
          Ambitbound Technology and Myanmar Alliance Power: Excellence in EDP
          Service
        </h2>
        <p className="text-base">
          Unmatched Expertise and Quality Ambitbound Technology and Myanmar
          Alliance Power have collaboratively developed EDP (Easy Documentation
          Pro), combining our expertise and resources to offer an exceptional
          documentation solution. With a 50-50 ownership, this partnership
          leverages the strengths of both companies to deliver high-quality and
          reliable services.
        </p>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">About EDP</h3>
        <p className="text-base">
          EDP (Easy Documentation Pro) is designed to simplify Field
          Works/Field Activities control and auto-generate results in PDF
          format for any project. Key features include:
        </p>
        <ul className="list-disc pl-4">
          <li>
            Web and Mobile Integration: Field activities can be easily assigned
            and monitored from the web. Field workers can access their tasks via
            the EDP mobile app, perform activities, collect necessary
            information, and generate final reports.
          </li>
          <li>
            Management Oversight: Management can easily monitor the entire
            process, ensuring efficiency and control.
          </li>
          <li>
            Customizable Templates: New document templates and database tables
            can be added for multiple projects.
          </li>
          <li>
            Task Tracking: Timestamp recording and task assignment details
            tracking are available for precise monitoring.
          </li>
          <li>
            Notification Alerts: Alerts for pending tasks over 24 hours ensure
            timely completion.
          </li>
        </ul>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Comprehensive Modules
        </h3>
        <p className="text-base">
          EDP consists of several modules that enhance its functionality:
        </p>
        <ul className="list-decimal pl-4">
          <li>
            Database Management:
            <ul className="list-disc pl-8">
              <li>Add new database tables for multiple projects.</li>
              <li>Upload CSV files.</li>
              <li>
                Choose project types and assign tasks with detailed tracking.
              </li>
              <li>Export data and view dashboards for performance tracking.</li>
            </ul>
          </li>
          <li>
            Mobile Functionality:
            <ul className="list-disc pl-8">
              <li>Instantly capture photos and save coordinates.</li>
              <li>Input and edit information manually.</li>
              <li>Update profiles and receive task notifications.</li>
              <li>Validate and adjust input fields for different projects.</li>
            </ul>
          </li>
          <li>
            User Management:
            <ul className="list-disc pl-8">
              <li>
                Different access levels for Field Engineers (FE), Document PICs,
                and Admins.
              </li>
              <li>
                Secure user management with single-account-per-device policies.
              </li>
            </ul>
          </li>
          <li>
            API Integration:
            <ul className="list-disc pl-8">
              <li>
                Backend communication through Restful API for seamless data
                exchange.
              </li>
            </ul>
          </li>
        </ul>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Benefits of EDP
        </h3>
        <p className="text-base">
          EDPs minimal consultation calculation highlights significant cost
          savings:
        </p>
        <ul className="list-disc pl-4">
          <li>
            Financial Benefits:
            <ul className="list-disc pl-8">
              <li>
                Headcount Reduction: Replacing manual tasks with EDP reduces the
                need for additional staff.
              </li>
              <li>
                Cost Efficiency: With EDP, managing multiple regions can be done
                with fewer office staff, significantly reducing costs.
              </li>
            </ul>
          </li>
        </ul>

        <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-4">
          Support and Training
        </h3>
        <p className="text-base">
          Ambitbound Technology and Myanmar Alliance Power provide extensive
          support to ensure optimal use of EDP:
        </p>
        <ul className="list-disc pl-4">
          <li>
            Support and Training:
            <ul className="list-disc pl-8">
              <li>
                Online and Onsite Training: Comprehensive training options to
                suit your needs.
              </li>
              <li>
                Customization: Free adjustments to EDP templates and options
                based on customer requests.
              </li>
              <li>
                Troubleshooting and Diagnosis: Daily support for any issues.
              </li>
              <li>
                Consulting Services: Free IT solutions consulting to maximize
                the benefits of EDP.
              </li>
            </ul>
          </li>
        </ul>
        {/* <h3 className="font-bold text-2xl md:text-3xl mb-2 pt-12">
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
        </div> */}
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

export default Edp;
