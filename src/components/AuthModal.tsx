import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Sparkles, Loader2, ArrowRight, Github, Chrome } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode: 'login' | 'register';
  onSuccess: (user: { email: string; name: string }) => void;
}

export default function AuthModal({ isOpen, onClose, initialMode, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulação de autenticação
    setTimeout(() => {
      if (email === 'admin@postwise.ai' && password === 'Postwise_Admin_#2026!X') {
        onSuccess({ email, name: 'Administrador' });
        setIsLoading(false);
        onClose();
        return;
      }

      if (password.length < 6) {
        setError('A senha deve ter pelo menos 6 caracteres.');
        setIsLoading(false);
        return;
      }
      
      onSuccess({ email, name: name || 'Usuário' });
      setIsLoading(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden border border-black/5"
          >
            {/* Header */}
            <div className="p-8 pb-0 flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
                  <Sparkles className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tighter text-black">Post<span className="text-blue-600">wise</span></span>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-black/40 hover:text-black hover:bg-black/5 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-black text-black mb-2">
                  {mode === 'login' ? 'Bem-vindo de volta!' : 'Crie sua conta grátis'}
                </h2>
                <p className="text-black/50 text-sm">
                  {mode === 'login' 
                    ? 'Acesse sua conta para continuar criando.' 
                    : 'Junte-se a milhares de criadores hoje mesmo.'}
                </p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-black/5 border border-black/10 rounded-2xl text-black text-xs font-bold">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Nome Completo</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="João Silva"
                        className="w-full pl-11 pr-4 py-3.5 bg-black/5 border border-black/5 rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full pl-11 pr-4 py-3.5 bg-black/5 border border-black/5 rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-4 py-3.5 bg-black/5 border border-black/5 rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-blue-600 hover:bg-black disabled:bg-blue-600/40 text-white rounded-2xl font-bold shadow-xl shadow-blue-600/10 transition-all flex items-center justify-center gap-2 group mt-4"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      {mode === 'login' ? 'Entrar' : 'Criar Conta'} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8">
                <div className="relative flex items-center justify-center mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-black/5"></div>
                  </div>
                  <span className="relative px-4 bg-white text-[10px] font-black uppercase tracking-widest text-black/40">Ou continue com</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 py-3 border border-black/5 rounded-2xl hover:bg-black/5 transition-colors text-sm font-bold text-black/60">
                    <Chrome size={18} /> Google
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 border border-black/5 rounded-2xl hover:bg-black/5 transition-colors text-sm font-bold text-black/60">
                    <Github size={18} /> GitHub
                  </button>
                </div>
              </div>

              <div className="mt-8 text-center">
                <button 
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-sm font-bold text-black/40 hover:text-blue-600 transition-colors"
                >
                  {mode === 'login' 
                    ? 'Não tem uma conta? Registre-se grátis' 
                    : 'Já tem uma conta? Faça login'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
