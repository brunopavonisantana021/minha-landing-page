export default function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      title: "Cadastre-se",
      description: "Preencha o formulário com seus dados e escolha o valor do seu consórcio"
    },
    {
      number: 2,
      title: "Pague as Parcelas",
      description: "Contribua mensalmente e participe automaticamente dos sorteios"
    },
    {
      number: 3,
      title: "Seja Contemplado",
      description: "Receba sua carta de crédito e realize seu sonho da casa própria ou carro novo"
    }
  ];

  return (
    <section id="como-funciona" className="py-20 bg-dark-bg">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Como <span className="text-primary-orange">Funciona</span>?
          </h2>
          <p className="text-text-secondary text-lg">3 passos simples para realizar seu sonho</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="bg-primary-orange text-black w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
              <p className="text-text-secondary">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
