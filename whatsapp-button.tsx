import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "552299608132";
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de saber mais sobre o consórcio");
  
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
  };

  return (
    <button 
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300 z-50 animate-pulse"
      title="Fale conosco pelo WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
