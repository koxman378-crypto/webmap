import Image from "next/image";

const OdnImplementation = () => {
  return (
    <>
      <div className="relative w-full h-[30rem]">
        <Image
          src="/bg.jpg"
          alt=""
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center">
          <h1 className="text-7xl font-bold mb-4">Odn Implementation</h1>
          <p className="text-2xl pt-12">
            Services <span>&gt;</span> Odn Implementation
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
        <Image
          src="/odn-implementation.png"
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
        <h2 className="text-4xl font-bold mb-4 pt-12">Odn Implementation</h2>
        <p className="text-lg">
          Our Optical Distribution Network (ODN) implementation service provides
          a complete solution for distributing fiber optic signals. We design,
          install, and test ODNs to ensure optimal performance and scalability.
          Our solutions are tailored to meet the needs of both urban and rural
          deployments, ensuring high-speed connectivity for all users.
          <br />
        </p>
      </div>
    </>
  );
};

export default OdnImplementation;
