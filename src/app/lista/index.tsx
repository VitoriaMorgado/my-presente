"use client";
import React, { useState } from "react";
import Image from "next/image";

const items = [
  {
    image: "/ratio_fofo.png",
    title: "Equação Simples",
    description: "Uma variável inconstante na minha vida.",
    message: "9x – 7i > 3(3x – 7u) → i < 3u → I <3 U",
  },
  {
    image: "/ratio.png",
    title: "Constante Oculta",
    description: "Entre tantas variáveis, só você permanece.",
    message: "Se amor fosse uma função, você seria minha solução única.",
  },
  {
    image: "/ratinho.png",
    title: "Teorema do Coração",
    description: "Em qualquer equação, a resposta é você.",
    message: "A probabilidade de eu não me apaixonar por você? Zero.",
  },
];

export default function ListaHorizontal() {
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);

  const handleClose = () => setSelectedMessage(null);

  return (
    <div style={{ padding: "2rem 0" }}>
      <h2
        className="text-[30px] font-extrabold text-center mb-8 Bodoni-moda"
        style={{
          color: "#fff",
        }}
      >
        Coisas para lhe dizer
      </h2>
      <div
        style={{
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {items.map((item, idx) => {
          const isImageRight = idx % 2 === 0;
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                flexDirection: isImageRight ? "row" : "row-reverse",
                alignItems: "center",
                flex: "1 1 350px",
                borderRadius: "28px",
                padding: "2.5rem 2rem",
                background: "linear-gradient(135deg, #E6E8E6 0%, #D8E2DC 100%)",
                boxShadow: "0 8px 32px rgba(62,39,35,0.12)",
                minWidth: "320px",
                maxWidth: "400px",
                transition: "transform 0.2s",
                position: "relative",
                gap: "2rem",
                overflow: "hidden",
              }}
            >
              {/* Decorative background shape */}
              <div
                style={{
                  position: "absolute",
                  top: "-40px",
                  right: isImageRight ? "-40px" : "auto",
                  left: isImageRight ? "auto" : "-40px",
                  width: "120px",
                  height: "120px",
                  background:
                    "radial-gradient(circle at 60% 40%, #6B8E23 0%, #A1887F 80%, transparent 100%)",
                  opacity: 0.2,
                  zIndex: 0,
                  borderRadius: "50%",
                }}
              />
              {/* Image */}
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  flexShrink: 0,
                  overflow: "hidden",
                  boxShadow: "0 4px 16px #6B8E2355",
                  background: "#F1F0EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "20px",
                  border: "3px solid #6B8E23",
                  zIndex: 1,
                }}
              >
                <Image
                  src={item.image}
                  width={90}
                  height={90}
                  alt={item.title}
                  style={{ objectFit: "cover", borderRadius: "16px" }}
                />
              </div>
              {/* Content */}
              <div style={{ flex: 1, zIndex: 1 }}>
                <h3
                  style={{
                    margin: 0,
                    color: "#3E2723",
                    fontSize: "1.45rem",
                    fontWeight: 700,
                    fontFamily: "Bodoni Moda, serif",
                    letterSpacing: "0.5px",
                  }}
                >
                  {item.title}
                </h3>
                <div
                  style={{
                    color: "#5D4037",
                    fontSize: "1.05rem",
                    marginBottom: "1.2rem",
                    marginTop: "0.5rem",
                    fontStyle: "italic",
                  }}
                >
                  {item.description}
                </div>
                <button
                  onClick={() => setSelectedMessage(item.message)}
                  style={{
                    padding: "0.8rem 1.4rem",
                    borderRadius: "10px",
                    border: "none",
                    background: "#6CC32F",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "1.05rem",
                    boxShadow: "0 2px 8px rgba(62,39,35,0.15)",
                    transition: "background 0.3s, transform 0.2s",
                    fontFamily: "inherit",
                  }}
                  onMouseOver={(e) =>
                    ((e.target as HTMLButtonElement).style.transform =
                      "scale(1.07)")
                  }
                  onMouseOut={(e) =>
                    ((e.target as HTMLButtonElement).style.transform =
                      "scale(1)")
                  }
                >
                  Abrir
                </button>
              </div>
            </div>
          );
        })}

        {/* Alert Modal */}
        {selectedMessage && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
            }}
          >
            <div
              style={{
                background: "#FDFCF9",
                borderRadius: "18px",
                boxShadow: "0 8px 32px rgba(62,39,35,0.18)",
                padding: "2rem 2.5rem",
                minWidth: "320px",
                textAlign: "center",
                position: "relative",
                animation: "fadeIn 0.3s",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  fontSize: "1.5rem",
                  color: "#5D4037",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "color 0.2s",
                }}
                onClick={handleClose}
                onMouseOver={(e) =>
                  ((e.target as HTMLSpanElement).style.color = "#6B8E23")
                }
                onMouseOut={(e) =>
                  ((e.target as HTMLSpanElement).style.color = "#5D4037")
                }
                aria-label="Fechar"
              >
                ×
              </span>
              <div
                style={{
                  fontSize: "1.3rem",
                  marginBottom: "1.2rem",
                  color: "#6B8E23",
                }}
              >
                Para tu! ❤️
              </div>
              <div style={{ fontSize: "1.1rem", color: "#3E2723" }}>
                {selectedMessage}
              </div>
              <button
                onClick={handleClose}
                style={{
                  marginTop: "2rem",
                  padding: "0.6rem 1.4rem",
                  borderRadius: "8px",
                  border: "none",
                  background: "#6CC32F",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  boxShadow: "0 2px 8px rgba(107,142,35,0.12)",
                  transition: "background 0.3s",
                }}
              >
                Fechar
              </button>
            </div>
          </div>
        )}
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95);}
            to { opacity: 1; transform: scale(1);}
          }
        `}</style>
      </div>
    </div>
  );
}
