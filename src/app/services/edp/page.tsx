import Image from "next/image";

const EDP = () => {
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
          <h1 className="text-4xl font-bold mb-4">EDP</h1>
          <p className="text-lg pt-12">
            Services <span>&gt;</span> EDP
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 text-gray-600 flex flex-col items-start">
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
        <h2 className="text-2xl font-bold mb-4 pt-12">EDP</h2>
        <p className="text-base">
          We also provide the outside plant work EDP (Easy Documentation Pro) is
          designed to provide the solution of “Field Works/Field Activities”
          controlling + Additionally to auto generate outside works result as
          PDF template for any industry for any project.
          <br />
        </p>
      </div>
    </>
  );
};

export default EDP;
