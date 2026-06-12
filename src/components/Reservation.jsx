import { useState } from "react";

function Reservation() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <section className="bg-[#111] text-white py-24 px-8 text-center">

      <h2 className="text-5xl font-black mb-8">
        Reserva tu EDM X1 PRO
      </h2>

      {!success ? (
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto flex flex-col gap-4"
        >
          <input
            type="text"
            placeholder="Nombre"
            className="p-4 bg-black border border-white/20"
          />

          <input
            type="email"
            placeholder="Correo"
            className="p-4 bg-black border border-white/20"
          />

          <button
            className="bg-lime-300 text-black p-4 font-bold"
          >
            Reservar
          </button>
        </form>
      ) : (
        <div className="text-lime-300 text-xl">
          ✓ Reserva realizada correctamente
        </div>
      )}
    </section>
  );
}

export default Reservation;