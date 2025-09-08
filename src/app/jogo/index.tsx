"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface Ball {
  id: number;
  color: string;
  x: number;
  y: number;
  message: string;
  grabbed: boolean;
}

const ballColors = [
  {
    color: "red",
    bgClass: "bg-red-300",
    message: "Eu te amo muito irmãozinho, mesmo que eu não diga sempre.",
  },
  {
    color: "blue",
    bgClass: "bg-blue-300",
    message: "Você é a pessoa mais importante na minha vida, de verdade mesmo, eu não sei o que faria sem você.",
  },
  {
    color: "yellow",
    bgClass: "bg-yellow-200",
    message: "I Love U mais do que Mil Hikarinhos amam o Yoshiki!",
  },
  {
    color: "purple",
    bgClass: "bg-purple-300",
    message: "Para sempre seu irmãozinho! 💜",
  },
  {
    color: "orange",
    bgClass: "bg-orange-200",
    message: "Eu sei que não sou uma pessoa facil de se lidar, por isso agradeço por ficar até hoje.",
  },
  {
    color: "green",
    bgClass: "bg-green-300",
    message: "Te amo meu irmãozinho.",
  },
];

const ClawMachineGame = () => {
  const [balls, setBalls] = useState<Ball[]>([]);
  const [score, setScore] = useState(0);
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [clawPosition, setClawPosition] = useState({ x: 200, y: 20 });
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (gameStarted && balls.length === 0) {
      generateBalls();
    }
  }, [gameStarted, balls.length]);

  const generateBalls = () => {
    const newBalls: Ball[] = [];
    for (let i = 0; i < 10; i++) {
      const colorData =
        ballColors[Math.floor(Math.random() * ballColors.length)];
      newBalls.push({
        id: i,
        color: colorData.color,
        x: 60 + Math.random() * 280,
        y: 300 + Math.random() * 60,
        message: colorData.message,
        grabbed: false,
      });
    }
    setBalls(newBalls);
  };

  const moveClaw = (direction: "left" | "right") => {
    if (isGrabbing) return;

    setClawPosition((prev) => ({
      ...prev,
      x:
        direction === "left"
          ? Math.max(40, prev.x - 25)
          : Math.min(360, prev.x + 25),
    }));
  };

  const dropClaw = () => {
    if (isGrabbing) return;

    setIsGrabbing(true);

    setTimeout(() => {
      const nearbyBall = balls.find(
        (ball) =>
          !ball.grabbed &&
          Math.abs(ball.x - clawPosition.x) < 60 &&
          ball.y > 280
      );

      if (nearbyBall) {
        setBalls((prev) =>
          prev.map((ball) =>
            ball.id === nearbyBall.id ? { ...ball, grabbed: true } : ball
          )
        );
        setScore((prev) => prev + 1);
        setSelectedMessage(nearbyBall.message);
      }

      setIsGrabbing(false);
    }, 800);
  };

  const resetGame = () => {
    setBalls([]);
    setScore(0);
    setClawPosition({ x: 200, y: 20 });
    generateBalls();
  };

  const startGame = () => {
    setGameStarted(true);
    generateBalls();
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-200 via-green-300 to-green-400 flex items-center justify-center p-4">
        <div className="text-center bg-white/50 backdrop-blur-md rounded-3xl p-12 shadow-lg max-w-md">
          <h1 className="text-4xl font-bodoni font-bold text-green-800 mb-4">
            Máquina de Bolinhas
          </h1>
          <p className="text-lg text-green-700 mb-8 font-medium">
            Pegue as bolas coloridas e descubra mensagens carinhosas especiais
            para você!
          </p>
          <Button
            onClick={startGame}
            className="bg-green-400 hover:bg-green-500 text-white px-8 py-3 rounded-xl text-lg font-bold shadow-lg"
          >
            Começar a Jogar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-200 via-green-300 to-green-400 p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bodoni font-bold text-green-800 mb-2">
          Máquina de Bolinhas
        </h1>
        <p className="text-lg text-green-700 mb-4">
          Bolas capturadas:{" "}
          <span className="font-bold text-green-600">{score}</span>
        </p>
      </div>

      {/* Game Machine */}
      <div className="max-w-md mx-auto bg-gradient-to-b from-green-50 via-green-100 to-green-200 rounded-3xl p-6 shadow-xl shadow-green-300/40 border-4 border-green-400">
        {/* Machine Top */}
        <div className="bg-gradient-to-b from-green-100 via-green-200 to-green-300 rounded-2xl p-4 mb-4">
          <div className="text-center text-green-800 font-bodoni font-bold text-xl mb-2">
            PARA VOCÊ NUNCA SE ESQUECER
          </div>
        </div>

        {/* Game Area */}
        <div className="relative bg-white/20 backdrop-blur-md rounded-2xl h-80 overflow-hidden border-4 border-green-300/30">
          {/* Área de captura visual */}
          <div
            className="absolute border-2 border-dashed border-green-400/50 rounded-full bg-green-200/20 transition-all duration-300"
            style={{
              left: `${clawPosition.x - 30}px`,
              top: `${clawPosition.y + 15}px`,
              width: "60px",
              height: "60px",
            }}
          />

          {/* Claw */}
          <div
            className={`absolute transition-all duration-300 z-10 ${
              isGrabbing ? "animate-claw-grab" : ""
            }`}
            style={{
              left: `${clawPosition.x - 20}px`,
              top: `${clawPosition.y}px`,
            }}
          >
            <div className="text-3xl drop-shadow-lg">🦾</div>
          </div>

          {/* Linha vertical da garra */}
          <div
            className="absolute border-l-2 border-dashed border-green-400/50 h-full transition-all duration-300"
            style={{ left: `${clawPosition.x}px` }}
          />

          {/* Balls */}
          {balls.map((ball) => {
            const isInRange =
              Math.abs(ball.x - clawPosition.x) < 60 && ball.y > 280;
            return (
              <div
                key={ball.id}
                className={`absolute w-10 h-10 rounded-full ${
                  ballColors.find((c) => c.color === ball.color)?.bgClass
                } shadow-lg transition-all duration-500 ${
                  ball.grabbed ? "opacity-0 scale-0" : "opacity-100 scale-100"
                } ${
                  isInRange && !ball.grabbed
                    ? "ring-4 ring-green-400/50 ring-offset-2 ring-offset-white/20"
                    : ""
                }`}
                style={{
                  left: `${ball.x - 20}px`,
                  top: `${ball.y - 20}px`,
                  transform: ball.grabbed
                    ? "scale(0)"
                    : isInRange
                    ? "scale(1.1)"
                    : "scale(1)",
                }}
              >
                <div className="w-full h-full rounded-full bg-white/30 flex items-center justify-center">
                  <div className="w-3 h-3 bg-white/50 rounded-full"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="space-y-4 mt-6">
          <div className="flex justify-center gap-3">
            <Button
              onClick={() => moveClaw("left")}
              disabled={isGrabbing}
              className="bg-green-300 hover:bg-green-400 text-white px-8 py-3 rounded-xl font-bold text-lg"
            >
              ← Esquerda
            </Button>
            <Button
              onClick={() => moveClaw("right")}
              disabled={isGrabbing}
              className="bg-green-300 hover:bg-green-400 text-white px-8 py-3 rounded-xl font-bold text-lg"
            >
              Direita →
            </Button>
          </div>

          <div className="flex justify-center">
            <Button
              onClick={dropClaw}
              disabled={isGrabbing}
              className="bg-green-400 hover:bg-green-500 text-white px-12 py-4 rounded-xl font-bold shadow-lg text-xl"
            >
              {isGrabbing ? "🎣 Pegando..." : "🎯 PEGAR BOLA!"}
            </Button>
          </div>
        </div>

        {/* Reset */}
        <div className="text-center mt-4">
          <Button
            onClick={resetGame}
            variant="outline"
            className="text-green-700 hover:text-green-900 rounded-xl border-2 border-green-400"
          >
            🔄 Novo Jogo
          </Button>
        </div>
      </div>

      {/* Message Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black/25 flex items-center justify-center z-50 p-4">
          <div className="bg-white/90 rounded-3xl shadow-lg p-8 max-w-sm text-center border-2 border-green-300 animate-fade-in-scale">
            <button
              onClick={() => setSelectedMessage(null)}
              className="absolute top-4 right-4 text-2xl text-green-700 hover:text-green-500"
              aria-label="Fechar"
            >
              ×
            </button>

            <div className="text-2xl mb-4 text-green-600 font-bold">
              ❤️
            </div>

            <div className="text-lg text-green-800 mb-6 leading-relaxed">
              {selectedMessage}
            </div>

            <Button
              onClick={() => setSelectedMessage(null)}
              className="bg-green-400 hover:bg-green-500 text-white px-6 py-2 rounded-xl font-bold shadow-lg"
            >
              Fechar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClawMachineGame;
