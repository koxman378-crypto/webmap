import Image from "next/image";

interface ImageTextBlockProps {
  imageSrc: string;
  text: string;
  imageFirst: boolean;
}

const ImageTextBlock: React.FC<ImageTextBlockProps> = ({
  imageSrc,
  text,
  imageFirst,
}) => {
  return (
    <div className="container mx-auto mt-12 pb-8 flex justify-center">
      {imageFirst ? (
        <>
          <div className="w-1/2 md:w-1/2 sm:w-full pl-4 md:pl-8 sm:pl-0">
            <Image
              src={imageSrc}
              alt="Image"
              width={300}
              height={200}
              className="object-contain w-full rounded-md"
            />
          </div>
          <div className="w-1/2 md:w-1/2 sm:w-full pr-4 md:pr-8 sm:pr-0">
            <p className="text-lg md:text-2xl text-center">{text}</p>
          </div>
        </>
      ) : (
        <>
          <div className="w-1/2 md:w-1/2 sm:w-full pr-4 md:pr-8 sm:pr-0">
            <p className="text-lg md:text-2xl text-center">{text}</p>
          </div>
          <div className="w-1/2 md:w-1/2 sm:w-full pl-4 md:pl-8 sm:pl-0">
            <Image
              src={imageSrc}
              alt="Image"
              width={300}
              height={200}
              className="object-contain w-full rounded-md"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default ImageTextBlock;
