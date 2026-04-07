import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Zap, 
  Shield, 
  Globe, 
  CheckCircle2, 
  ArrowRight, 
  Star,
  MessageSquare,
  MessageCircle,
  Mail,
  Image as ImageIcon,
  FileText,
  Code,
  X,
  LucideProps
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LandingPageProps {
  onLogin: () => void;
  onRegister: () => void;
}

export default function LandingPage({ onLogin, onRegister }: LandingPageProps) {
  const [showLegal, setShowLegal] = React.useState<{ type: 'privacy' | 'terms' | null }>({ type: null });

  const legalContent = {
    privacy: {
      title: "Política de Privacidade",
      content: `
        ### 1. Coleta de Informações
        Coletamos informações que você nos fornece diretamente, como nome e e-mail ao criar uma conta, bem como dados de uso para melhorar nossos serviços de IA.

        ### 2. Uso dos Dados
        Seus dados são utilizados para:
        - Fornecer e manter nosso serviço;
        - Notificar sobre alterações em nossa plataforma;
        - Oferecer suporte ao cliente;
        - Analisar o uso do serviço para melhorias técnicas.

        ### 3. Segurança
        Implementamos medidas de segurança rigorosas para proteger suas informações contra acesso não autorizado, alteração ou destruição.

        ### 4. Seus Direitos
        Você tem o direito de acessar, corrigir ou excluir seus dados pessoais a qualquer momento através das configurações de sua conta ou entrando em contato conosco.
      `
    },
    terms: {
      title: "Termos de Uso",
      content: `
        ### 1. Aceitação dos Termos
        Ao acessar o Postwise, você concorda em cumprir estes termos de serviço e todas as leis e regulamentos aplicáveis.

        ### 2. Uso do Serviço
        Você concorda em não usar a plataforma para gerar conteúdo ilegal, ofensivo ou que viole direitos autorais de terceiros.

        ### 3. Propriedade Intelectual
        O conteúdo gerado pela IA através da nossa plataforma pertence ao usuário, respeitando as limitações impostas pelos modelos de linguagem subjacentes.

        ### 4. Limitação de Responsabilidade
        O Postwise não será responsável por quaisquer danos decorrentes do uso ou da incapacidade de usar os serviços.

        ### 5. Alterações
        Podemos revisar estes termos a qualquer momento sem aviso prévio. Ao usar este site, você concorda em ficar vinculado à versão atual desses termos.
      `
    }
  };

  const [showSupport, setShowSupport] = React.useState(false);

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-blue-600/20 selection:text-blue-600">
      {/* Support Chat Widget */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
        <AnimatePresence>
          {showSupport && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="bg-white rounded-3xl shadow-2xl border border-black/5 p-6 w-72 mb-2 overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600" />
              <h4 className="font-bold text-black mb-1">Suporte Postwise</h4>
              <p className="text-xs text-black/40 mb-6">Como podemos te ajudar hoje?</p>
              
              <div className="space-y-3">
                <a 
                  href="https://wa.me/5565999017812"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-green-500/10 text-green-600 rounded-2xl hover:bg-green-500 hover:text-white transition-all group"
                >
                  <div className="w-10 h-10 bg-green-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:bg-white group-hover:text-green-500 transition-colors">
                    <MessageCircle size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold">WhatsApp</p>
                    <p className="text-[10px] opacity-70">Fale conosco agora</p>
                  </div>
                </a>

                <a 
                  href="mailto:comprassuporte3@gmail.com"
                  className="flex items-center gap-3 p-3 bg-blue-600/10 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all group"
                >
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:bg-white group-hover:text-blue-600 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold">E-mail</p>
                    <p className="text-[10px] opacity-70">Envie sua dúvida</p>
                  </div>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setShowSupport(!showSupport)}
          className={cn(
            "w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 relative group",
            showSupport ? "bg-black text-white" : "bg-green-500 text-white shadow-green-500/20"
          )}
        >
          {showSupport ? <X size={24} /> : <MessageCircle size={28} />}
          {!showSupport && (
            <span className="absolute right-full mr-4 px-3 py-1.5 bg-black text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Suporte WhatsApp
            </span>
          )}
          {!showSupport && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full animate-pulse" />
          )}
        </button>
      </div>

      {/* Legal Modal */}
      <AnimatePresence>
        {showLegal.type && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLegal({ type: null })}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-8 border-b border-black/5 flex items-center justify-between bg-white sticky top-0">
                <h2 className="text-2xl font-black text-black">{legalContent[showLegal.type].title}</h2>
                <button 
                  onClick={() => setShowLegal({ type: null })}
                  className="p-2 hover:bg-black/5 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 overflow-y-auto custom-scrollbar prose prose-sm prose-blue max-w-none">
                <div className="text-black/70 leading-relaxed whitespace-pre-line">
                  {legalContent[showLegal.type].content}
                </div>
              </div>
              <div className="p-6 border-t border-black/5 bg-black/[0.02] flex justify-end">
                <button 
                  onClick={() => setShowLegal({ type: null })}
                  className="px-6 py-2 bg-black text-white rounded-xl font-bold hover:bg-blue-600 transition-colors"
                >
                  Entendi
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tighter text-black">Post<span className="text-blue-600">wise</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-bold text-black/60">
              <a href="#features" className="hover:text-blue-600 transition-colors">Funcionalidades</a>
              <a href="#pricing" className="hover:text-blue-600 transition-colors">Preços</a>
              <a href="#testimonials" className="hover:text-blue-600 transition-colors">Depoimentos</a>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={onLogin}
                className="text-sm font-bold text-black/60 hover:text-blue-600 transition-colors"
              >
                Entrar
              </button>
              <button 
                onClick={onRegister}
                className="bg-blue-600 hover:bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-blue-600/10 transition-all hover:scale-105 active:scale-95"
              >
                Começar Agora
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/5 rounded-full blur-3xl -z-10"></div>
          
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 bg-blue-600/10 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full mb-6">
                A Revolução da Inteligência Artificial
              </span>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-black mb-8 leading-[1.1]">
                Crie Conteúdo <span className="text-blue-600">Extraordinário</span> em Segundos
              </h1>
              <p className="text-lg md:text-xl text-black/50 mb-10 leading-relaxed max-w-2xl mx-auto">
                A plataforma completa de IA que transforma suas ideias em imagens realistas, textos persuasivos e códigos complexos. Potencialize sua produtividade hoje.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={onRegister}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-black text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl shadow-blue-600/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                >
                  Experimentar Grátis <ArrowRight className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2 text-black/40 text-sm font-medium">
                  <CheckCircle2 className="text-blue-600 w-4 h-4" /> 2 gerações grátis a cada 24h
                </div>
              </div>
            </motion.div>

            {/* Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-20 relative"
            >
              <div className="bg-white rounded-[2.5rem] p-2 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden border border-black/5 aspect-video flex flex-col relative group">
                {/* Background Magic Glow */}
                <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-600/5 rounded-full blur-[100px]"></div>
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-600/5 rounded-full blur-[100px]"></div>
                
                {/* Premium Header */}
                <div className="flex items-center justify-between px-8 py-5 border-b border-black/5 bg-white/50 backdrop-blur-xl z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/20 rotate-3 group-hover:rotate-0 transition-transform duration-500">
                      <Sparkles className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-black text-black tracking-tighter">Post<span className="text-blue-600">wise</span></span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-blue-600/10 rounded-full border border-blue-600/20">
                      <Zap className="w-3.5 h-3.5 text-blue-600" />
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-wider">AI Ativa</span>
                    </div>
                    <div className="w-10 h-10 bg-black/5 rounded-full border-2 border-white shadow-sm"></div>
                  </div>
                </div>
                
                {/* Main Content Area */}
                <div className="flex-1 p-10 flex gap-10 z-10">
                  {/* Left: The "Input" */}
                  <div className="flex-1 flex flex-col justify-center space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        <div className="h-3 w-32 bg-black/10 rounded-full"></div>
                      </div>
                      <div className="h-16 bg-black/5 border-2 border-black/5 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                        <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center">
                          <MessageSquare className="text-blue-600 w-4 h-4" />
                        </div>
                        <div className="space-y-1.5 flex-1">
                          <div className="h-2 w-full bg-black/10 rounded-full"></div>
                          <div className="h-2 w-2/3 bg-black/5 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    
                    <button className="h-14 bg-blue-600 rounded-2xl shadow-2xl shadow-blue-600/20 flex items-center justify-center gap-3 text-white font-black text-sm uppercase tracking-widest hover:bg-black transition-all hover:scale-[1.02] active:scale-95 group/btn">
                      <Zap className="w-5 h-5 group-hover/btn:animate-bounce" />
                      Transformar com IA
                    </button>
                  </div>

                  {/* Right: The "Magic Result" */}
                  <div className="flex-1 relative">
                    {/* Floating Card 1 */}
                    <div className="absolute -top-4 -right-4 w-full h-full bg-black rounded-[2rem] shadow-2xl p-8 flex flex-col border border-white/10 z-20 transform group-hover:translate-y-2 transition-transform duration-700">
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                          <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Post Gerado</span>
                        </div>
                        <div className="flex gap-1.5">
                          {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 bg-white/10 rounded-full"></div>)}
                        </div>
                      </div>
                      
                      <div className="space-y-3 flex-1">
                        <div className="h-2.5 w-full bg-blue-600/20 rounded-full"></div>
                        <div className="h-2.5 w-full bg-blue-600/20 rounded-full"></div>
                        <div className="h-2.5 w-4/5 bg-blue-600/20 rounded-full"></div>
                        <div className="h-2.5 w-full bg-blue-600/20 rounded-full"></div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                            <ImageIcon className="text-white w-6 h-6" />
                          </div>
                          <div className="space-y-2">
                            <div className="h-2.5 w-24 bg-white/20 rounded-full"></div>
                            <div className="h-2 w-16 bg-white/10 rounded-full"></div>
                          </div>
                        </div>
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                          <CheckCircle2 className="text-blue-600 w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Decorative Background Card */}
                    <div className="absolute inset-0 bg-blue-600/10 rounded-[2rem] transform -rotate-6 scale-95 opacity-50"></div>
                  </div>
                </div>

                {/* Bottom Navigation Dots */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={cn("h-1.5 rounded-full transition-all duration-500", i === 1 ? "w-8 bg-blue-600" : "w-1.5 bg-black/10")}></div>
                  ))}
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl border border-black/5 hidden lg:block animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-black">Geração Instantânea</p>
                    <p className="text-[10px] text-black/40">Menos de 3 segundos</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-black mb-4">Tudo o que você precisa em um só lugar</h2>
            <p className="text-black/50 max-w-2xl mx-auto">Nossa IA foi treinada para entender suas necessidades e entregar resultados profissionais instantaneamente.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ImageIcon, title: "Imagens Realistas", desc: "Gere fotos e ilustrações em alta definição com o poder do Gemini 2.5 Flash Image." },
              { icon: FileText, title: "Copywriting de Elite", desc: "Textos persuasivos para anúncios, blogs e redes sociais que convertem de verdade." },
              { icon: Code, title: "Programação Inteligente", desc: "Gere, explique e otimize códigos em diversas linguagens com precisão cirúrgica." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-blue-600/10 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
                <p className="text-black/50 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-black mb-6 leading-tight">Amado por mais de 10.000 criadores em todo o mundo</h2>
              <p className="text-black/50 mb-8">Empresas e freelancers estão economizando horas de trabalho manual e elevando o nível de suas entregas com a Postwise.</p>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-12 h-12 rounded-full border-4 border-white" alt="User" />
                  ))}
                </div>
                <div>
                  <div className="flex text-blue-600 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-xs font-bold text-black">4.9/5 baseado em reviews</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-2xl shadow-blue-600/20 relative">
                <MessageSquare className="absolute top-6 right-8 opacity-20 w-12 h-12" />
                <p className="text-lg italic mb-6">"A Postwise mudou completamente meu fluxo de trabalho. O que eu levava horas para criar, agora faço em minutos com uma qualidade superior."</p>
                <div className="flex items-center gap-4">
                  <img src="https://i.pravatar.cc/100?img=32" className="w-12 h-12 rounded-full border-2 border-white/20" alt="Avatar" />
                  <div>
                    <p className="font-bold">Ricardo Almeida</p>
                    <p className="text-xs text-white/70">Diretor de Arte</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white text-black border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Planos que cabem no seu bolso</h2>
            <p className="text-black/40">Escolha o plano ideal para o seu momento.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Semanal", price: "29,90", link: "https://pay.hotmart.com/S100913901O?off=inlj66nd&checkoutMode=10", features: ["Gerações limitadas", "Acesso a todos os modelos", "Suporte via chat"], period: "semana" },
              { name: "Mensal", price: "59,90", link: "https://pay.hotmart.com/S100913901O?off=xoc9fz8a&checkoutMode=10", featured: true, features: ["Melhor custo-benefício", "Gerações ilimitadas", "Imagens em 4K", "Suporte prioritário"], period: "mês" },
              { name: "Anual", price: "249,90", link: "https://pay.hotmart.com/S100913901O?off=gfw0blpj&checkoutMode=10", features: ["Economia de 40%", "Tudo do plano mensal", "Acesso antecipado", "API para desenvolvedores"], period: "ano" }
            ].map((plan, i) => (
              <div key={i} className={cn(
                "p-8 rounded-3xl border transition-all",
                plan.featured ? "bg-blue-600 border-blue-600 text-white scale-105 shadow-2xl shadow-blue-600/20" : "bg-white border-black/10 hover:border-blue-600/20"
              )}>
                <h3 className={cn("text-xl font-bold mb-2", plan.featured ? "text-white" : "text-black")}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={cn("text-4xl font-black", plan.featured ? "text-white" : "text-blue-600")}>R${plan.price}</span>
                  <span className={cn("text-sm", plan.featured ? "text-white/60" : "text-black/40")}>/{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className={plan.featured ? "text-white" : "text-blue-600"} size={18} /> {f}
                    </li>
                  ))}
                </ul>
                <a 
                  href={plan.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "block w-full py-3 rounded-xl font-bold transition-all text-center",
                    plan.featured ? "bg-white text-blue-600 hover:bg-white/90" : "bg-blue-600 text-white hover:bg-black"
                  )}
                >
                  Selecionar Plano
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <Sparkles className="text-white w-4 h-4" />
            </div>
            <span className="font-black text-black">Postwise</span>
          </div>
          <p className="text-black/40 text-sm">© 2026 Postwise. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-black/40 text-sm">
            <button onClick={() => setShowLegal({ type: 'privacy' })} className="hover:text-blue-600 transition-colors">Privacidade</button>
            <button onClick={() => setShowLegal({ type: 'terms' })} className="hover:text-blue-600 transition-colors">Termos</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
