"use client";

import { useState } from "react";
import Image from "next/image";
import classNames from "classnames";

interface ProductCardImageProps {
  name: string;
  mainImage: string;
  hoverImage?: string;
}

const imageSizes =
  "(max-width: 599px) 60vw, (max-width: 999px) 50vw, (max-width: 1279px) 33vw, 350px";

const ProductCardImage = ({
  name,
  mainImage,
  hoverImage,
}: ProductCardImageProps) => {
  const [isHoverRequested, setIsHoverRequested] = useState(false);
  const [isHoverLoaded, setIsHoverLoaded] = useState(false);

  return (
    <div
      className="aspect-square rounded-[6px] overflow-hidden relative"
      onPointerEnter={({ pointerType }) => {
        // Touch screens never show the hover image, so don't download it
        if (pointerType !== "touch") setIsHoverRequested(true);
      }}
    >
      <Image
        src={mainImage}
        alt={name}
        width={800}
        height={800}
        className={classNames("h-full bg-white w-full object-cover", {
          "opacity-100 ease-in-out duration-400 delay-75": hoverImage,
          "desktop:hover:opacity-0": hoverImage && isHoverLoaded,
          "transition-transform duration-500 desktop:hover:scale-[102%]":
            !hoverImage,
        })}
        sizes={imageSizes}
      />
      {hoverImage && isHoverRequested && (
        <Image
          src={hoverImage}
          alt=""
          width={800}
          height={800}
          className="absolute h-full inset-0 bg-white w-full object-cover -z-10"
          sizes={imageSizes}
          loading="eager"
          onLoad={() => setIsHoverLoaded(true)}
        />
      )}
    </div>
  );
};

export default ProductCardImage;
