import { FaCoffee, FaLeaf, FaClock } from "react-icons/fa";

export default function Benefits() {

  const beneficios = [
    {
      icon: <FaCoffee />,
      titulo: "Café Especial",
      descricao: "Grãos selecionados."
    },
    {
      icon: <FaLeaf />,
      titulo: "Ingredientes Naturais",
      descricao: "Produtos frescos todos os dias."
    },
    {
      icon: <FaClock />,
      titulo: "Atendimento Rápido",
      descricao: "Seu pedido pronto em poucos minutos."
    }
  ];

  return (

    <section id="beneficios" className="py-16 bg-stone-100">

      <h2 className="text-3xl font-bold text-center mb-10">
        Por que escolher nossa cafeteria?
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">

        {beneficios.map((item, index) => (

          <div
            key={index}
            className="bg-amber-50 p-6 rounded-lg shadow hover:shadow-lg transition"
          >

            <div className="text-3xl text-amber-900 mb-4">
              {item.icon}
            </div>

            <h3 className="font-bold text-xl">
              {item.titulo}
            </h3>

            <p>{item.descricao}</p>

          </div>

        ))}

      </div>

    </section>

  );
}