import { useState } from "react";

function ColorSelector() {
  const [color, setColor] = useState("#1e1e1e");

  return (
    <section className="bg-black text-white py-20 text-center">
      <h2 className="text-4xl font-black mb-10">
        Personaliza tu EDM X1 PRO
      </h2>

      <div
        className="w-40 h-40 mx-auto rounded-xl mb-8"
        style={{ backgroundColor: color }}
      ></div>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => setColor("#1e1e1e")}
          className="w-10 h-10 rounded-full bg-black border"
        />

        <button
          onClick={() => setColor("#84cc16")}
          className="w-10 h-10 rounded-full bg-lime-500"
        />

        <button
          onClick={() => setColor("#ffffff")}
          className="w-10 h-10 rounded-full bg-white"
        />
      </div>
    </section>
  );
}

export default ColorSelector;