import { motion } from "framer-motion";

function Interaction() {
  return (
    <section className="bg-[#0d0d0d] text-white min-h-screen px-8 md:px-16 py-24 grid md:grid-cols-2 gap-20 items-center">

      {/* Texto */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="uppercase tracking-[0.3em] text-lime-300 text-sm mb-4">
          Interacción 3D
        </p>

        <h2 className="text-6xl md:text-8xl font-black leading-none mb-8">
          Sentí <br />
          cada <br />
          detalle.
        </h2>

        <p className="text-gray-400 max-w-lg leading-relaxed mb-10">
          Materiales de alto rendimiento combinados con un diseño
          aerodinámico que te da la ventaja que necesitas.
          Explora cada ángulo y siente cada detalle.
        </p>

        <div className="flex gap-10">
          <div>
            <h3 className="text-lime-300 text-5xl font-black">200g</h3>
            <p className="text-gray-500 uppercase text-xs">
              Peso total
            </p>
          </div>

          <div>
            <h3 className="text-lime-300 text-5xl font-black">4K</h3>
            <p className="text-gray-500 uppercase text-xs">
              Costuras
            </p>
          </div>

          <div>
            <h3 className="text-lime-300 text-5xl font-black">IP6X</h3>
            <p className="text-gray-500 uppercase text-xs">
              Resistencia
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tarjeta */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        whileHover={{
          rotateX: 10,
          rotateY: 10,
          scale: 1.03,
        }}
        className="relative"
      >
        {/* Glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-72 h-72 rounded-full bg-lime-300/10 blur-3xl"></div>
        </div>

        {/* Card */}
        <div className="relative bg-[#161616] border border-white/10 rounded-3xl h-[500px] flex flex-col justify-center items-center overflow-hidden">

          <motion.svg
    className="w-[450px] h-auto z-10"
    viewBox="0 0 400 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    animate={{
  y: [-8, 8, -8],
}}
    transition={{
      y: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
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

          <h3 className="text-3xl font-black mt-4">
            EDM X1 PRO
          </h3>

          <p className="text-gray-500 mt-2">
            Diseño aerodinámico
          </p>
        </div>
      </motion.div>

    </section>
  );
}

export default Interaction;