import { Trophy, Shield, Percent, Clock, Users, Smartphone, TrendingUp, DollarSign, Search } from "lucide-react";

const benefits = [
  {
    icon: Trophy,
    title: "Sorteios Mensais",
    description: "Chances reais de ser contemplado todo mês com sorteios ao vivo"
  },
  {
    icon: Shield,
    title: "100% Seguro",
    description: "Administrado por instituição registrada no Banco Central do Brasil"
  },
  {
    icon: Percent,
    title: "Sem Juros",
    description: "Taxas justas e transparentes, sem surpresas no final"
  },
  {
    icon: Clock,
    title: "Aprovação Rápida",
    description: "Processo simples e rápido, sem burocracia desnecessária"
  },
  {
    icon: Users,
    title: "Suporte Personalizado",
    description: "Equipe dedicada para tirar suas dúvidas e te acompanhar"
  },
  {
    icon: Smartphone,
    title: "App Exclusivo",
    description: "Gerencie seu consórcio pelo celular com total comodidade"
  },
  {
    icon: TrendingUp,
    title: "Aumento de Patrimônio",
    description: "Conquiste seus objetivos com planejamento financeiro inteligente, sem pagar juros abusivos. Invista com segurança e liberdade."
  },
  {
    icon: DollarSign,
    title: "Altos Juros do Financiamento",
    description: "Enquanto os financiamentos cobram juros elevados, o consórcio surge como alternativa econômica.",
    hasLink: true,
    linkUrl: "https://www.infomoney.com.br/minhas-financas/imoveis-juros-altos-fazem-consorcio-explodir-e-financiamento-tombar-em-junho/",
    linkText: "Confira a matéria"
  },
  {
    icon: Search,
    title: "Os 6 Motivos",
    description: "Descubra os 6 principais motivos que fazem a Fazenaro Negócios ser a escolha certa para realizar seu sonho sem pagar juros.",
    hasLink: true,
    linkUrl: "https://tally.so/r/wkPooM",
    linkText: "Acesse agora e confira"
  }
];

export default function BenefitsSection() {
  return (
    <section id="vantagens" className="py-20 bg-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Por que escolher o <span className="text-primary-orange">Fazenaro Negócios</span>?
          </h2>
          <p className="text-text-secondary text-lg">Vantagens exclusivas para você realizar seus sonhos</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index}
                className="bg-dark-card p-8 rounded-xl text-center hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-primary-orange text-4xl mb-4 flex justify-center">
                  <IconComponent className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-text-secondary">
                  {benefit.description}
                  {benefit.hasLink && (
                    <>
                      {" "}
                      <a 
                        href={benefit.linkUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary-orange underline hover:text-primary-orange-light transition-colors"
                      >
                        {benefit.linkText}
                      </a>.
                    </>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
