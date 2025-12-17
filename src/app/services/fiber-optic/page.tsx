import Image from "next/image";

const FiberOptic = () => {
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
            Fiber Optic cable laying and Last mile Installation
          </h1>
          <p className="text-lg pt-12">
            Services <span>&gt;</span> Fiber Optic cable laying and Last mile
            Installation
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
       
        <Image
          src="/Fiber-Optic.png"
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
          Fiber Optic cable laying and Last mile Installation
        </h2>
        <p className="text-base">
          We specialize in fiber optic cable laying, ensuring efficient and
          secure deployment from the central hub to the end user. Our last mile
          installation service connects homes and businesses to high-speed
          internet, delivering seamless and reliable connectivity. Our
          experienced technicians handle all aspects, from trenching and
          splicing to final testing. We adhere to strict HSE guidelines to
          guarantee safe and eco-friendly operations.
          <br />
        </p>
      </div>
    </>
  );
};

export default FiberOptic;
