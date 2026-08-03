const produtos = [

  {
    nome: "Espresso",
    imagem: "https://www.estadao.com.br/resizer/v2/2JQ2FIMPBBCQPLTF5YBLSNWJIM.jpeg?quality=80&auth=dc7953c6800d0abdd397975e12b4f123e4da6ef2f0b4e461adff9a1a93444771&width=1075&height=527&focal=3407,3355",
    descricao: "Café intenso."
  },

  {
    nome: "Cappuccino",
    imagem: "https://cdn0.tudoreceitas.com/pt/posts/7/7/0/cappuccino_funcional_3077_1200.jpg",
    descricao: "Leite vaporizado e canela."
  },

  {
    nome: "Mocha",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJg3rHsGOQShb7klYpcv3P2o0SyoIJbnQZC5QlBdakiBcBhYFLcOna-Vg&s=10",
    descricao: "Chocolate com café."
  },

  {
    nome: "Latte",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfiB6sAvbitsUNpsYlBMLPsteH-e2nCZ68OgabTpwEa-ZYGx7dPcsBki0&s=10",
    descricao: "Cremoso e suave."
  }

];

export default function Products() {

  return (

    <section id="produtos" className="py-16 bg-stone-100">

      <h2 className="text-3xl font-bold text-center mb-10">
        Nosso Cardápio
      </h2>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">

        {produtos.map((produto, index) => (

          <div
            key={index}
            className="bg-white rounded-lg shadow overflow-hidden"
          >

            <img
              src={produto.imagem}
              alt={produto.nome}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">

              <h3 className="font-bold">
                {produto.nome}
              </h3>

              <p className="my-3">
                {produto.descricao}
              </p>

              <button className="bg-amber-900 text-white px-4 py-2 rounded hover:bg-amber-800 transition">
                Pedir
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}