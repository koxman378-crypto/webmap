import Image from "next/image";

const FiberBackBone = () => {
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
            FiberBackBone route operation & maintenance
          </h1>
          <p className="text-lg pt-12">
            Services <span>&gt;</span> FiberBackBone route operation &
            maintenance
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
        <Image
          src="/fiber-backbone.png"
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
          Fiber Backbone Route Operation & Maintenance
        </h2>
        <p className="text-base">
          Our Fiber Backbone Route operation and maintenance services ensure the
          core of your network remains robust and efficient. We monitor and
          maintain fiber routes to prevent disruptions and optimize performance.
          Our proactive approach includes routine inspections and swift repairs
          to ensure uninterrupted service. We prioritize HSE compliance in all
          our operations to promote a safe working environment and sustainable
          practices.
          <br />
        </p>
      </div>
    </>
  );
};

export default FiberBackBone;
