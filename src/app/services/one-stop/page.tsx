import Image from "next/image";

const OneStop = () => {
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
            One-stop sales & service on Test Equipment, Splicer machines, and OH
            accessories
          </h1>
          <p className="text-lg pt-12">
            Services <span>&gt;</span> One-stop sales & service on Test
            Equipment, Splicer machines, and OH accessories
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
      
        <Image
          src="/one-stop.png"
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
          One-Stop Sales & Service on Test Equipment, Splicer Machines, and OH
          Accessories
        </h2>
        <p className="text-base">
          Our one-stop sales and service center offers a wide range of test
          equipment, splicer machines, and overhead (OH) accessories. We provide
          top-quality products and comprehensive after-sales support, including
          repairs and maintenance, to ensure your network infrastructure
          projects run smoothly and efficiently.
          <br />
        </p>
      </div>
    </>
  );
};

export default OneStop;
