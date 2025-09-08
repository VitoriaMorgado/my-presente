import React from "react";
import Image from "next/image";

export default function Banner() {
  return (
    <div
      className="relative flex items-center h-[180px] w-[340px] overflow-hidden rounded-[10px] bg-black"
      style={{
        boxShadow:
          "0 16px 32px -16px rgba(0,0,0,0.25), 16px 0 32px -16px rgba(0,0,0,0.18)",
      }}
    >
      <Image
        src="/banner.png"
        priority
        width={400}
        height={300}
        alt="Banner Background"
        className="absolute inset-0 z-0 blur-[2px] w-full h-full object-cover opacity-75"
      />

      {/* Texto */}
      <div className="relative self-start m-3 p-2 w-[240px]">
        <p className="bodoni-moda text-[50px] font-bold text-white">I❤️U</p>
        <p className="bodoni-moda text-[10px] text-white">
          Um presentinho para
        </p>
        <p className="bodoni-moda text-[10px] text-white">o meu irmãozinho!</p>
      </div>

      {/* Personagem */}
      <div className="absolute bottom-0 right-0">
        <Image
          src="/aventurinha(2).png"
          width={230}
          height={200}
          alt="Aventurinha"
          className="drop-shadow-[black]"
        />
      </div>

      {/* Três pontinhos para navegação */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-white opacity-60 hover:opacity-100 transition"
          />
        ))}
      </div>
    </div>
  );
}
