import Image from "next/image";

const ONU = () => {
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
            ONU collecting and repairing services
          </h1>
          <p className="text-lg pt-12">
            Services <span>&gt;</span> ONU collecting and repairing services
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
      
        <Image
          src="/onu.png"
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
          ONU Collecting and Repairing Services
        </h2>
        <p className="text-base">
          We provide comprehensive services for collecting and repairing Optical
          Network Units (ONUs). Our team ensures that all ONUs are functioning
          optimally, offering repair services to fix any issues promptly. This
          helps maintain the overall health of your network and ensures end
          users experience minimal disruptions.
          <br />
        </p>
      </div>
    </>
  );
};

export default ONU;
