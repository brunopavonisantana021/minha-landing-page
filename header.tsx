import { useState } from "react";
import { Menu, X, UserPlus } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-black py-5 sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="logo">
            <a href="#" className="text-2xl text-primary-orange text-left font-black">Fazenaro Negócios</a>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="font-medium text-white hover:text-primary-orange transition-colors duration-300"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('vantagens')}
              className="font-medium text-white hover:text-primary-orange transition-colors duration-300"
            >
              Vantagens
            </button>
            <button 
              onClick={() => scrollToSection('como-funciona')}
              className="font-medium text-white hover:text-primary-orange transition-colors duration-300"
            >
              Como Funciona
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="font-medium text-white hover:text-primary-orange transition-colors duration-300"
            >
              Contato
            </button>
          </nav>

          <button 
            onClick={() => scrollToSection('formulario')}
            className="hidden md:flex bg-primary-orange text-black px-6 py-3 rounded-full font-semibold hover:bg-primary-orange-light transition-colors duration-300 items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Quero Participar
          </button>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-dark-border">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-left font-medium text-white hover:text-primary-orange transition-colors duration-300"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('vantagens')}
                className="text-left font-medium text-white hover:text-primary-orange transition-colors duration-300"
              >
                Vantagens
              </button>
              <button 
                onClick={() => scrollToSection('como-funciona')}
                className="text-left font-medium text-white hover:text-primary-orange transition-colors duration-300"
              >
                Como Funciona
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="text-left font-medium text-white hover:text-primary-orange transition-colors duration-300"
              >
                Contato
              </button>
              <button 
                onClick={() => scrollToSection('formulario')}
                className="bg-primary-orange text-black px-6 py-3 rounded-full font-semibold hover:bg-primary-orange-light transition-colors duration-300 flex items-center gap-2 justify-center mt-4"
              >
                <UserPlus className="w-4 h-4" />
                Quero Participar
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
