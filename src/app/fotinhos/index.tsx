import React from "react";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Fotinhos() {
  const images = [
    "/hikarinho.jpg",
    "/lawlu.jpg",
    "/aceyamato.jpg",
    "/acesanji.jpg",
    "/normal.jpg",
    "/argenthilllinda.jpg",
    "/argenthill.jpg",
    "/maismv.jpg",
    "/merylevash.jpg",
    "/shopi.jpg",
    "/otamv.jpg",
    "/otanormal.jpg",
  ];

  return (
    <div className="w-full flex flex-col items-center py-8 px-4">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-[#fff]">
        EU + MEU IRMÃOZINHO
      </h1>
      <div className="relative w-full max-w-md sm:max-w-2xl bg-gradient-to-br from-[#FDFCF9] to-[#E6E8E6] rounded-3xl shadow-xl border border-[#A1887F33] p-4 sm:p-6">
        <Carousel
          opts={{
            align: "center",
            loop: true,
          }}
        >
          <CarouselContent className="gap-4 sm:gap-6">
            {images.map((src, idx) => (
              <CarouselItem
                key={idx}
                className="flex justify-center items-center"
              >
                <div className="w-[80vw] sm:w-80 aspect-square relative rounded-2xl overflow-hidden shadow-lg border border-[#6B8E2333]">
                  <Image
                    src={src}
                    alt={`Slide ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Botões de navegação */}
          <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#6B8E23]/80 text-white hover:bg-[#5D7A1F] shadow-md w-10 h-10 rounded-full transition flex items-center justify-center">
            &#10094;
          </CarouselPrevious>
          <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#A1887F]/80 text-white hover:bg-[#8D6E63] shadow-md w-10 h-10 rounded-full transition flex items-center justify-center">
            &#10095;
          </CarouselNext>
        </Carousel>
      </div>
    </div>
  );
}
