function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-16 py-6 z-50">
      <h2 className="text-lime-300 font-black text-3xl tracking-[0.2em]">
        AXON
      </h2>

      <div className="hidden md:flex gap-12 text-sm uppercase tracking-[0.15em] text-gray-400">
        <a href="#">Diseño</a>
        <a href="#">Características</a>
        <a href="#">Obtener</a>
      </div>
    </nav>
  );
}

export default Navbar;