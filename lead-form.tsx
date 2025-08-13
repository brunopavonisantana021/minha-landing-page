import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle, AlertCircle, Loader2, Car, Home } from "lucide-react";

const formSchema = z.object({
  nome: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  telefone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos"),
  cidade: z.string().min(2, "Cidade deve ter pelo menos 2 caracteres"),
  tipoConsorcio: z.enum(["casa", "carro"], { required_error: "Selecione o que deseja conquistar" }),
  valorCarta: z.string().min(1, "Informe o valor desejado"),
  captcha: z.boolean().refine((val) => val === true, "Confirme que você não é um robô"),
});

type FormData = z.infer<typeof formSchema>;

export default function LeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      cidade: "",
      tipoConsorcio: undefined,
      valorCarta: "",
      captcha: false,
    },
  });

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  const formatCurrency = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    const amount = parseFloat(numbers) / 100;
    return amount.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    form.setValue('telefone', formatted);
  };

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrency(e.target.value);
    form.setValue('valorCarta', formatted);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formData = new FormData();
      formData.append('nome', data.nome);
      formData.append('email', data.email);
      formData.append('telefone', data.telefone);
      formData.append('cidade', data.cidade);
      formData.append('objetivo', data.tipoConsorcio === 'casa' ? 'Casa' : 'Carro');
      formData.append('valor_credito', data.valorCarta);
      
      const response = await fetch('https://formspree.io/f/mnnzggkp', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitStatus('success');
        toast({
          title: "Sucesso!",
          description: "Cadastro realizado com sucesso! Entraremos em contato em breve.",
          variant: "default",
        });
        form.reset();
      } else {
        throw new Error('Erro no envio');
      }
    } catch (error) {
      setSubmitStatus('error');
      toast({
        title: "Erro",
        description: "Erro ao enviar. Tente novamente ou entre em contato conosco.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-dark-card p-8 rounded-xl shadow-2xl max-w-md w-full" id="formulario">
      <h3 className="text-2xl font-bold mb-6 text-center">
        <span className="text-primary-orange">Cadastre-se</span> Gratuitamente
      </h3>
      
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Input
            {...form.register("nome")}
            type="text"
            placeholder="Seu nome completo"
            className="w-full p-4 bg-dark-input border border-dark-border text-white rounded-lg text-base placeholder:text-text-muted focus:border-primary-orange focus:outline-none transition-colors duration-300"
          />
          {form.formState.errors.nome && (
            <p className="text-red-400 text-sm mt-1">{form.formState.errors.nome.message}</p>
          )}
        </div>
        
        <div>
          <Input
            {...form.register("email")}
            type="email"
            placeholder="Seu melhor e-mail"
            className="w-full p-4 bg-dark-input border border-dark-border text-white rounded-lg text-base placeholder:text-text-muted focus:border-primary-orange focus:outline-none transition-colors duration-300"
          />
          {form.formState.errors.email && (
            <p className="text-red-400 text-sm mt-1">{form.formState.errors.email.message}</p>
          )}
        </div>
        
        <div>
          <Input
            {...form.register("telefone")}
            type="tel"
            placeholder="(11) 99999-9999"
            onChange={handlePhoneChange}
            className="w-full p-4 bg-dark-input border border-dark-border text-white rounded-lg text-base placeholder:text-text-muted focus:border-primary-orange focus:outline-none transition-colors duration-300"
          />
          {form.formState.errors.telefone && (
            <p className="text-red-400 text-sm mt-1">{form.formState.errors.telefone.message}</p>
          )}
        </div>
        
        <div>
          <Input
            {...form.register("cidade")}
            type="text"
            placeholder="Sua cidade"
            className="w-full p-4 bg-dark-input border border-dark-border text-white rounded-lg text-base placeholder:text-text-muted focus:border-primary-orange focus:outline-none transition-colors duration-300"
          />
          {form.formState.errors.cidade && (
            <p className="text-red-400 text-sm mt-1">{form.formState.errors.cidade.message}</p>
          )}
        </div>

        {/* Tipo de Consórcio */}
        <div>
          <Label className="text-white font-semibold mb-3 block">O que você deseja conquistar?</Label>
          <div className="space-y-3">
            <label className="flex items-center cursor-pointer">
              <input
                {...form.register("tipoConsorcio")}
                type="radio"
                value="casa"
                className="mr-3 w-4 h-4 text-primary-orange"
              />
              <Home className="w-5 h-5 mr-2 text-primary-orange" />
              <span className="text-white">Casa</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                {...form.register("tipoConsorcio")}
                type="radio"
                value="carro"
                className="mr-3 w-4 h-4 text-primary-orange"
              />
              <Car className="w-5 h-5 mr-2 text-primary-orange" />
              <span className="text-white">Carro</span>
            </label>
          </div>
          {form.formState.errors.tipoConsorcio && (
            <p className="text-red-400 text-sm mt-1">{form.formState.errors.tipoConsorcio.message}</p>
          )}
        </div>

        {/* Valor da Carta */}
        <div>
          <Label className="text-white font-semibold mb-2 block">Qual valor da carta de crédito desejada?</Label>
          <Input
            {...form.register("valorCarta")}
            type="text"
            placeholder="Ex: R$ 60.000,00"
            onChange={handleCurrencyChange}
            className="w-full p-4 bg-dark-input border border-dark-border text-white rounded-lg text-base placeholder:text-text-muted focus:border-primary-orange focus:outline-none transition-colors duration-300"
          />
          {form.formState.errors.valorCarta && (
            <p className="text-red-400 text-sm mt-1">{form.formState.errors.valorCarta.message}</p>
          )}
        </div>
        
        <div className="captcha">
          <Label className="block text-sm mb-2">Confirme que você não é um robô:</Label>
          <div className="flex items-center gap-3">
            <Checkbox
              {...form.register("captcha")}
              onCheckedChange={(checked) => form.setValue("captcha", !!checked)}
              className="w-5 h-5"
            />
            <span className="text-sm">Eu não sou um robô</span>
          </div>
          {form.formState.errors.captcha && (
            <p className="text-red-400 text-sm mt-1">{form.formState.errors.captcha.message}</p>
          )}
        </div>
        
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full p-4 bg-primary-orange text-black font-bold rounded-lg hover:bg-primary-orange-light transition-colors duration-300 text-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ENVIANDO...
            </>
          ) : (
            'QUERO PARTICIPAR AGORA'
          )}
        </Button>
      </form>
      
      {/* Success/Error Messages */}
      {submitStatus === 'success' && (
        <div className="mt-4 text-center">
          <div className="text-green-400 font-medium flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Cadastro realizado com sucesso! Entraremos em contato em breve.
          </div>
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="mt-4 text-center">
          <div className="text-red-400 font-medium flex items-center justify-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Erro ao enviar. Tente novamente ou entre em contato conosco.
          </div>
        </div>
      )}
    </div>
  );
}
