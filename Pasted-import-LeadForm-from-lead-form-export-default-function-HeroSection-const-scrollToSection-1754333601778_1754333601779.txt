import LeadForm from "./lead-form";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-dark-bg py-16 overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=800" 
          alt="Happy couple with new home keys" 
          className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1/2 h-auto object-cover"
        />
      </div>
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=800" 
          alt="Modern car in front of house" 
          className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/2 h-auto object-cover"
        />
      </div>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Hero Text */}
          <div className="flex-1 max-w-2xl">
            <div className="bg-primary-orange text-black px-6 py-2 rounded-lg inline-block font-semibold mb-6">
              ⭐ OPORTUNIDADE ÚNICA
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Consórcio inteligente, <span className="text-primary-orange">grandes conquistas</span>
            </h1>
            
            <p className="text-xl text-primary-orange font-semibold mb-6">Sorteios todos os meses</p>
            
            <p className="text-text-secondary mb-8 text-lg leading-relaxed">
              Conquiste sua casa própria, carro novo ou realize qualquer sonho com as melhores condições do mercado. Sem juros abusivos, sem burocracia e com a segurança que você merece.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('formulario')}
                className="bg-transparent border-2 border-primary-orange text-primary-orange px-8 py-4 rounded-full font-semibold hover:bg-primary-orange hover:text-black transition-all duration-300 text-center"
              >
                Quero me Cadastrar
              </button>
              <button 
                onClick={() => scrollToSection('como-funciona')}
                className="bg-dark-card text-white px-8 py-4 rounded-full font-medium hover:bg-gray-700 transition-colors duration-300 text-center"
              >
                Como Funciona
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-auto">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
