import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import BenefitsSection from "@/components/benefits-section";
import HowItWorksSection from "@/components/how-it-works-section";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <HowItWorksSection />
      {/* Video Section */}
      <section id="video-section" className="text-center py-20 px-5 bg-gradient-to-r from-primary-orange to-primary-orange-light">
        <h2 className="text-4xl font-bold mb-8 text-[#ff5608]">Não perca mais tempo!</h2>

        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative w-full h-0 pb-[56.25%] rounded-lg overflow-hidden shadow-2xl">
            <iframe 
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/j2djoR3q71I" 
              title="Apresentação do Consórcio" 
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <a 
          href="#formulario" 
          className="inline-block mt-8 bg-black text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors duration-300"
        >
          CADASTRAR AGORA
        </a>
      </section>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
