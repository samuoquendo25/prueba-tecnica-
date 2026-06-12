import { motion } from "framer-motion";

function CTA() {
  return (
    <section
      id="cta"
      className="
        relative
        bg-lime-300
        text-black
        min-h-screen
        flex
        items-center
        justify-center
        overflow-hidden
      "
    >
      {/* Texto gigante de fondo */}
      <h1
        className="
          absolute
          text-[18rem]
          md:text-[25rem]
          font-black
          opacity-5
          pointer-events-none
          select-none
        "
      >
        AXON
      </h1>

      {/* Contenido */}
      <div className="relative z-10 text-center max-w-5xl px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="uppercase tracking-[0.4em] text-black/50 text-sm mb-8"
        >
          Disponible ahora
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            text-6xl
            md:text-8xl
            lg:text-9xl
            font-black
            uppercase
            leading-[0.9]
            mb-10
          "
        >
          Tu próximo
          <br />
          movimiento
          <br />
          empieza aquí.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="
            text-black/60
            text-lg
            md:text-xl
            max-w-2xl
            mx-auto
            leading-8
            mb-16
          "
        >
          Únete a los primeros en tener las AXON X1 Pro.
          <br />
          Stock limitado de lanzamiento.
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            group
            relative
            overflow-hidden
            bg-black
            text-lime-300
            px-14
            py-6
            uppercase
            font-bold
            tracking-[0.15em]
          "
        >
          <span className="absolute inset-0 bg-lime-300 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>

          <span className="relative z-10 transition-colors duration-500 group-hover:text-black">
            Obtener las tuyas →
          </span>
        </motion.button>
      </div>

      {/* Punto decorativo */}
      <div className="absolute right-[25%] top-[55%] w-4 h-4 rounded-full bg-black" />
    </section>
  );
}

export default CTA;