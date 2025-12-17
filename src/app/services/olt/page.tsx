import Image from "next/image";

const OLT = () => {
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
          <h1 className="text-4xl font-bold mb-4">
            OLT configuration and Core management services
          </h1>
          <p className="text-lg pt-12">
            Services <span>&gt;</span> OLT configuration and Core management
            services
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
      
        <Image
          src="/olt.png"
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
        <h2 className="text-2xl font-bold mb-4 pt-12">
          OLT Configuration and Core Management Services{" "}
        </h2>
        <p className="text-base">
          Our Optical Line Terminal (OLT) configuration and core management
          services ensure your networks core is optimized for performance and
          scalability. We handle the setup, configuration, and management of
          OLTs to support large-scale fiber optic networks. Our services include
          regular updates and performance monitoring.
          <br />
        </p>
      </div>
    </>
  );
};

export default OLT;
