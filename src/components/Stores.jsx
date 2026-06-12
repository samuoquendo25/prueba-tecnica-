const stores = [
  {
    city: "Medellín",
    store: "Centro Comercial Santafé",
    status: "Disponible",
  },
  {
    city: "Bogotá",
    store: "Centro Comercial Andino",
    status: "Disponible",
  },
  {
    city: "Cali",
    store: "Chipichape",
    status: "Poco stock",
  },
  {
    city: "Barranquilla",
    store: "Buenavista",
    status: "Agotado",
  },
];

function Stores() {
  return (
    <section className="bg-black text-white py-24 px-8">

      <h2 className="text-5xl font-black text-center mb-12">
        Disponibilidad
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">

        {stores.map((store) => (
          <div
            key={store.city}
            className="border border-white/10 p-6"
          >
            <h3 className="text-2xl font-bold">
              {store.city}
            </h3>

            <p className="text-gray-400">
              {store.store}
            </p>

            <p className="text-lime-300 mt-4">
              {store.status}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stores;