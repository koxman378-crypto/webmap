"use client";

import Image from "next/image";

const Announcement = () => {
  const sectionTitle = (title: string) => (
    <h2 className="text-2xl font-bold py-4">{title}</h2>
  );

  const sectionList = (title: string, items: string[]) => (
    <li>
      <span className="font-bold">{title}</span>
      <ul style={{ paddingTop: 16, paddingBottom: 16 }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </li>
  );

  const SectionText = ({ text, py }: { text: string; py?: number }) => {
    return <p className={`text-base ${py ? `py-${py}` : ""}`}>{text}</p>;
  };

  return (
    <>
      <div className="relative w-full h-[30rem] text-base md:text-lg">
        <Image
          src="/ann.jpg"
          alt=""
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
      </div>

      <div
        className=" flex justify-center text-3xl py-16  font-bold	"
        data-aos="fade-up"
      >
        How Myanmar Alliance Power Company is Responding to COVID-19
      </div>

      <div className="px-4 md:px-48">
        <p className="text-base">
          The COVID-19 pandemic has presented unprecedented challenges for
          companies across various industries. As a leading provider of telecom
          services, DG (Diesel Generator) services, and outside plant work,
          Myanmar Alliance Power Company has taken comprehensive measures to
          adapt to the crisis. Here’s an overview of our response to ensure the
          safety of our employees, maintain service continuity, and support our
          community.
        </p>

        {sectionTitle("Ensuring Employee Safety")}

        <ul>
          {sectionList("1. Health and Safety Protocols", [
            "Conduct daily health screenings for all employees.",
            "Provide personal protective equipment (PPE) including masks, gloves, and hand sanitizers.",
            "Implement social distancing measures within offices and at on-site locations.",
            "Increase the frequency of cleaning and disinfection of workspaces and equipment.",
          ])}

          {sectionList("2. Remote Work and Flexible Schedules", [
            "Enable remote work for roles that can be performed off-site, especially administrative and support functions.",
            "Adopt flexible working hours to reduce the number of employees on-site simultaneously.",
            "Utilize virtual communication tools (Zoom, Microsoft Teams) for meetings and collaboration.",
          ])}

          {sectionList("3. Employee Training and Awareness", [
            "Conduct regular training sessions on COVID-19 safety measures and best practices.",
            "Distribute informational materials to keep employees updated on health guidelines and company protocols.",
            "Establish a dedicated support line for employees to report symptoms, seek advice, or get assistance.",
          ])}
        </ul>

        {sectionTitle("Maintaining Service Continuity")}

        <ul>
          {sectionList("1. Enhanced Digital Infrastructure", [
            "Upgrade IT infrastructure to support remote work and secure data access.",
            "Implement robust cybersecurity measures to protect against increased cyber threats.",
            "Utilize cloud-based platforms for seamless project management and collaboration.",
          ])}

          {sectionList("2. Operational Adjustments", [
            "Prioritize critical projects and adjust timelines to accommodate safety protocols.",
            "Develop contingency plans to manage potential disruptions in the supply chain and workforce availability.",
            "Streamline operations to focus on essential services and high-priority client needs.",
          ])}

          {sectionList("3. Client Communication and Support", [
            "Increase communication with clients to provide updates on project statuses and any potential delays.",
            "Offer virtual consultations and support to address client concerns and requirements.",
            "Implement flexible payment options and extend deadlines for clients facing financial difficulties.",
          ])}
        </ul>

        {sectionTitle("Adapting Field Work and On-Site Operations")}

        <ul>
          {sectionList("1. Safety Measures for On-Site Teams", [
            "Enforce strict health and safety guidelines for on-site teams, including regular sanitization of equipment and workspaces.",
            "Limit the number of personnel on-site to ensure social distancing.",
            "Provide transportation to minimize exposure to public transport.",
          ])}

          {sectionList("2. Innovative Solutions for Field Operations", [
            "Leverage technology to perform remote inspections and assessments where possible.",
            "Use drones and other remote tools to conduct site surveys and maintenance checks.",
            "Develop protocols for emergency repairs and essential services to ensure minimal disruption.",
          ])}

          {sectionList("3. Coordination with Local Authorities", [
            "Collaborate with local health authorities to stay updated on regional COVID-19 guidelines and regulations.",
            "Ensure compliance with all government-mandated safety protocols and reporting requirements.",
            "Participate in community initiatives to support local COVID-19 response efforts.",
          ])}
        </ul>

        {sectionTitle("Supporting the Community")}

        <ul>
          {sectionList("1. Corporate Social Responsibility Initiatives", [
            "Donate PPE and other essential supplies to local healthcare facilities and frontline workers.",
            "Support community programs aimed at providing relief to those affected by the pandemic.",
            "Engage in partnerships with non-profits to amplify our impact.",
          ])}

          {sectionList("2. Employee and Community Wellness Programs", [
            "Offer mental health resources and counseling services to employees and their families.",
            "Organize virtual wellness programs, including fitness sessions and stress management workshops.",
            "Encourage employees to participate in volunteer activities, either virtually or safely in person.",
          ])}

          {sectionList("3. Economic Support Measures", [
            "Continue to hire and provide employment opportunities during the pandemic.",
            "Support small businesses and local suppliers by maintaining procurement practices.",
            "Contribute to economic recovery initiatives within our operating regions.",
          ])}
        </ul>
        <div
          className=" flex justify-center text-3xl py-16  font-bold	"
          data-aos="fade-up"
        >
          Conclusion
        </div>
        <SectionText
          text={
            "The COVID-19 pandemic has underscored the importance of adaptability, innovation, and community support. Myanmar Alliance Power Company remains committed to navigating these challenging times with resilience and a forward-thinking approach. By prioritizing the health and safety of our employees, ensuring service continuity, and supporting our clients and communities, we strive to emerge stronger and more resilient."
          }
          py={8}
        />

        <SectionText
          text={
            "Our response to COVID-19 is an ongoing effort, and we are continually assessing and adjusting our strategies to meet evolving challenges. Together, we will overcome this crisis and continue to deliver exceptional telecom services, DG services, and outside plant work."
          }
          py={0}
        />

        <SectionText
          text={
            "Through these measures, Myanmar Alliance Power Company demonstrates its commitment to maintaining high standards of service while prioritizing the well-being of its employees and clients. As we move forward, we remain vigilant and responsive to the changing landscape, ensuring that we are well-equipped to handle any future challenges."
          }
          py={16}
        />
      </div>
    </>
  );
};

export default Announcement;
