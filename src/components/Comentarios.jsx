const depoimentos = [

  {
    nome: "Ana",
    foto: "https://wp-content.amenteemaravilhosa.com.br/2021/09/mulher-feliz-sorrindo-ao-ar-livre-1024x683-1-768x512.jpg",
    comentario: "Amo o cappuccino, simplesmente o melhor mesmo!"
  },

  {
    nome: "Lucas",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSebGI0pYZiRX5uZv-fIBSvK_Pu2Wz2xVW-9Y8epxcjEbxZMU2dAL9LwYs&s=10",
    comentario: "Vou todos os dias antes do trabalho. Pessoas super simpáticas."
  },

  {
    nome: "Marina",
    foto: "https://www.tribunapr.com.br/wp-content/uploads/2020/08/16145536/jovem-feliz-freepik-ArthurHidden-1-970x550.jpg",
    comentario: "A qualidade do café é incrível."
  }

];

export default function Testimonials() {

  return (

    <section
      id="avaliacoes"
      className="py-20 bg-gray-100"
    >

      <h2 className="text-4xl font-bold text-center mb-12">
        O que nossos consumidores acham?
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {depoimentos.map((item, index) => (

          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-8 text-center"
          >

            <img
              src={item.foto}
              alt={item.nome}
              className="w-24 h-24 rounded-full mx-auto mb-5"
            />

            <h3 className="font-bold text-xl">
              {item.nome}
            </h3>

            <p className="mt-4">
              "{item.comentario}"
            </p>

          </div>

        ))}

      </div>

    </section>

  );
}