export default function Header() {
  return (
    <header className="bg-amber-900 text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5">

        <h1 className="text-2xl font-bold">
          ☕ Coffee House
        </h1>

        <nav className="hidden md:flex gap-6">
          <a href="#inicio" className="hover:text-yellow-300">Início</a>
          <a href="#beneficios" className="hover:text-yellow-300">Sobre</a>
          <a href="#produtos" className="hover:text-yellow-300">Cardápio</a>
          <a href="#avaliacoes" className="hover:text-yellow-300">Clientes</a>
        </nav>      

        <button className="bg-brown-500 px-4 py-2 rounded hover:bg-yellow-600 transition">
          Fazer Pedido
        </button>

      </div>
    </header>
  );
}