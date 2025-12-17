import Image from "next/image";

const OutsidePlantInstallation = () => {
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
            Outside Plant (UG/OH Duct) installation
          </h1>
          <p className="text-lg pt-12">
            Services <span>&gt;</span> Outside Plant (UG/OH Duct) installation
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
        <Image
          src="/outside-plant.png"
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
          Outside Plant (UG/OH Duct) Installation
        </h2>
        <p className="text-base">
          Our Outside Plant services include comprehensive Underground (UG) and
          Overhead (OH) duct installations. We design and deploy robust duct
          systems to support high-capacity fiber optic networks. Our team
          ensures precise installation, adhering to industry standards to
          maximize the reliability and longevity of the network infrastructure.
          We strictly follow Health, Safety, and Environmental (HSE) regulations
          to ensure safe and sustainable practices.
          <br />
        </p>
      </div>
    </>
  );
};

export default OutsidePlantInstallation;
