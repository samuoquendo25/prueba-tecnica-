import { motion } from "framer-motion";
import { useState } from "react";

function Hero() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;

    setRotate({
      x: -y,
      y: x,
    });
  };

  const resetRotation = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section
  id="hero"
  className="min-h-screen grid md:grid-cols-2 items-center px-8 md:px-16 bg-black text-white relative overflow-hidden"
>

      {/* Texto grande de fondo */}
      <h1 className="absolute bottom-0 left-0 text-[18rem] font-black text-white/5 leading-none pointer-events-none">
        EDM
      </h1>

      {/* Lado izquierdo */}
      <div className="z-10">
        <div className="inline-block bg-lime-300 text-black px-4 py-2 text-sm tracking-[0.3em] uppercase mb-6">
          Lanzamiento 2025
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-black leading-none"
        >
          <span className="block text-7xl md:text-9xl">EDM</span>

          <span className="block text-7xl md:text-9xl text-lime-300">
            X1
          </span>

          <span className="block text-7xl md:text-9xl">PRO</span>
        </motion.h1>

        <p className="text-gray-400 max-w-md mt-6">
          Zapatillas de alto rendimiento diseñadas para quienes van más allá
          de los límites. Tecnología. Estilo. Velocidad.
        </p>

        <button
  onClick={() =>
    document.getElementById("cta").scrollIntoView({
      behavior: "smooth",
    })
  }
  className="group relative overflow-hidden bg-lime-300 text-black px-12 py-5 uppercase tracking-[0.2em] font-semibold"
>
  <span className="absolute inset-0 bg-black scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>

  <span className="relative z-10 transition-colors group-hover:text-lime-300">
    DESCUBRIR →
  </span>
</button>
      </div>
{/* Lado derecho */}
  <div
  className="flex justify-center items-center relative"
  onMouseMove={handleMouseMove}
  onMouseLeave={resetRotation}
>
  {/* Glow */}
  <motion.div
    className="absolute w-[350px] h-[350px] rounded-full bg-lime-300/10 blur-3xl"
    animate={{
      scale: [0.9, 1.1, 0.9],
      opacity: [0.5, 1, 0.5],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />

  {/* Zapatilla */}
  <motion.svg
    className="w-[450px] h-auto z-10"
    viewBox="0 0 400 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    animate={{
      y: [-8, 8, -8],
      rotateX: rotate.x,
      rotateY: rotate.y,
    }}
    transition={{
      y: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
      rotateX: {
        duration: 0.15,
      },
      rotateY: {
        duration: 0.15,
      },
    }}
    style={{
      transformStyle: "preserve-3d",
      filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.7))",
    }}
  >
    {/* Sole */}
    <ellipse cx="200" cy="250" rx="155" ry="22" fill="#1a1a1a"/>
    <path d="M55 238 Q120 260 200 262 Q280 260 345 238 L340 248 Q280 272 200 274 Q120 272 60 248 Z" fill="#111"/>

    {/* Midsole */}
    <path d="M68 220 Q130 238 200 240 Q270 238 332 220 L328 235 Q270 252 200 254 Q130 252 72 235 Z" fill="#e8ff47"/>

    {/* Upper */}
    <path d="M72 220 Q90 160 120 140 Q160 120 200 118 Q250 116 290 128 Q320 140 332 160 L332 220 Q270 238 200 240 Q130 238 72 220 Z" fill="#1e1e1e"/>

    {/* Toe */}
    <path d="M72 220 Q70 190 80 170 Q95 148 120 140 Q140 130 160 126 L155 185 Q115 200 88 215 Z" fill="#252525"/>

    {/* Heel */}
    <path d="M290 128 Q318 138 332 160 L332 220 Q305 230 280 234 L280 145 Z" fill="#252525"/>

    {/* Cordones */}
    <line x1="172" y1="138" x2="228" y2="136" stroke="#e8ff47" strokeWidth="2.5"/>
    <line x1="170" y1="150" x2="228" y2="148" stroke="#e8ff47" strokeWidth="2.5"/>
    <line x1="168" y1="162" x2="226" y2="160" stroke="#e8ff47" strokeWidth="2"/>
    <line x1="168" y1="173" x2="225" y2="171" stroke="#e8ff47" strokeWidth="2"/>

    {/* Logo */}
    <path
      d="M105 185 L130 165 L125 180 L148 163 L143 178 L165 162"
      stroke="#e8ff47"
      strokeWidth="2.5"
      fill="none"
    />

    {/* Collar */}
    <path
      d="M270 135 Q285 130 298 128 Q312 132 322 142 L310 148 Q298 140 282 142 Z"
      fill="#333"
    />

    {/* Reflejo */}
    <path
      d="M90 178 Q115 155 148 145 Q170 138 185 136"
      stroke="white"
      strokeOpacity="0.15"
      strokeWidth="4"
      fill="none"
    />

    {/* Línea decorativa */}
    <path
      d="M152 218 Q180 210 210 210 Q240 210 265 216"
      stroke="#e8ff47"
      strokeWidth="1.5"
      fill="none"
      opacity="0.5"
    />
  </motion.svg>
</div>
      {/* Contador */}
      <div className="absolute bottom-10 right-10 text-right">
        <h2 className="text-6xl font-black">01</h2>
        <p className="text-gray-500 tracking-[0.3em]">
          COLECCIÓN
        </p>
      </div>
    </section>
  );
}

export default Hero;