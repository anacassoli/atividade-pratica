export default function Hero() {
  return (
    <section
      id="inicio"
      className="bg-amber-50 py-20"
    >

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6">

        <div>

          <h2 className="text-5xl font-bold mb-5">
            A melhor cafeteria da sua cidade!
          </h2>

          <p className="mb-6 text-gray-700">
            Oferecemos os melhores cafés!
          </p>

          <button className="bg-amber-900 text-white px-6 py-3 rounded hover:bg-amber-800 transition">
            <a href="#produtos" className="text-white no-underline">
              Conheça o Cardápio
            </a>
          </button>

        </div>

        <img
          src="https://uniquecafes.com.br/wp-content/uploads/2023/06/Amigos-reunidos-na-cafeteria.webp"
          alt="Café"
          className="rounded-lg shadow-lg w-full md:w-1/2"
        />

      </div>

    </section>
  );
}