import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contato" className="bg-black py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-primary-orange mb-4">Fazenaro Negócios</div>
            <p className="text-text-secondary">Realizando sonhos há mais de 10 anos com segurança e transparência.</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Links Úteis</h4>
            <ul className="space-y-2 text-text-secondary">
              <li><a href="https://tally.so/r/wkPooM" target="_blank" rel="noopener noreferrer" className="hover:text-primary-orange transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-primary-orange transition-colors">Como Funciona</a></li>
              <li><a href="https://fazenaronegocios.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-orange transition-colors">Saiba Mais</a></li>
              <li><a href="https://blog.abac.org.br/category/consorcio-de-a-a-z" target="_blank" rel="noopener noreferrer" className="hover:text-primary-orange transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-text-secondary">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                (22) 99960-8132
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                sdr1.fazenaro@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Campos dos Goytacazes, RJ
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/fazenaro" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary-orange transition-colors text-xl"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="https://www.instagram.com/tiago.fazenaro/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary-orange transition-colors text-xl"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://www.youtube.com/@facaplanos/featured" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary-orange transition-colors text-xl"
              >
                <Youtube className="w-6 h-6" />
              </a>
              <a 
                href="https://www.instagram.com/tiago.fazenaro/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary-orange transition-colors text-xl"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-dark-border pt-8 mt-8 text-center text-text-secondary">
          <p>© 2025 Fazenaro Negócios. <a 
            href="https://drive.google.com/drive/folders/1b9D_hv5elajdjnhlsmblKnSy3Eqa7Nn-?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-primary-orange transition-colors underline"
          >
            Todos os direitos reservados.
          </a></p>
        </div>
      </div>
    </footer>
  );
}
