import { motion } from "framer-motion";

const features = [
  {
    number: "01",
    icon: "△",
    title: "Ultra Liviana",
    text: "Solo 200g gracias a nuestra malla de carbono microperforada. Cada gramo cuenta cuando buscás velocidad.",
  },
  {
    number: "02",
    icon: "◉",
    title: "Máximo Confort",
    text: "Plantilla de memoria cinética que se adapta en tiempo real a la forma de tu pie. Horas de uso sin fatiga.",
  },
  {
    number: "03",
    icon: "◎",
    title: "Grip 360°",
    text: "Suela de compuesto multicapa con 400 micropuntos de contacto. Agarre total en superficies irregulares.",
  },
  {
    number: "04",
    icon: "▣",
    title: "Durable",
    text: "Resistencia IP6X al polvo y agua. Materiales testados bajo 10,000km de uso continuo en laboratorio.",
  },
];

function Features() {
  return (
    <section
  id="features"
  className="bg-black text-white py-40 px-8 md:px-16 overflow-hidden"
>

      {/* Punto decorativo */}
      <div className="absolute top-[260px] left-1/2 w-4 h-4 rounded-full bg-lime-300 shadow-[0_0_20px_#d9ff3f]" />

      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
       className="grid lg:grid-cols-2 gap-20 items-start mb-32"
      >
        <div>
          <p className="uppercase tracking-[0.4em] text-lime-300 text-sm mb-8">
            AXON
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xlfont-black uppercase leading-[0.95] max-w-[500px]">  
            Ingeniería
            <br />
            sin
            <br />
            compromiso.
          </h2>
        </div>

        <div className="flex justify-end pt-12">
          <p className="text-gray-500 text-lg max-w-lg leading-9">
            Cada componente fue diseñado pensando en rendimiento real.
            Sin excesos, sin atajos. 
          </p>
        </div>
      </motion.div>

      {/* Línea horizontal */}
      <div className="w-full h-px bg-white/10 mb-24" />

      {/* Features */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4">

        {features.map((feature, index) => (
          <motion.div
            key={feature.number}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            className={`
              relative
              px-10
              py-10
              min-h-[320px]
              transition-all
              duration-300
              ${index !== 0 ? "lg:border-l lg:border-white/10" : ""}
            `}
          >
            {/* Número */}
            <p className="text-white/15 text-3xl font-black mb-12">
              {feature.number}
            </p>

            {/* Icono */}
            <div className="text-lime-300 text-5xl mb-10">
              {feature.icon}
            </div>

            {/* Título */}
            <h3 className="text-2xl lg:text-3xl font-black uppercase mb-6">
              {feature.title}
            </h3>

            {/* Texto */}
            <p className="text-gray-500 leading-8">
              {feature.text}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
}

export default Features;