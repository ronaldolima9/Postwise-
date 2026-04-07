/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Layout, 
  History, 
  Star, 
  Settings, 
  Menu, 
  X, 
  ChevronRight, 
  Copy, 
  Check,
  Bookmark,
  Sparkles,
  FileText,
  Instagram,
  Mail,
  Youtube,
  Code,
  ShoppingBag,
  BookOpen,
  Linkedin,
  Zap,
  Utensils,
  Dumbbell,
  Scale,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Camera,
  MessageCircle,
  Image as ImageIcon,
  Palette,
  Megaphone,
  Video,
  Twitter,
  Briefcase,
  Target,
  Database,
  FileCode,
  GraduationCap,
  Download,
  Map,
  Bell,
  LogOut,
  User,
  CreditCard,
  DollarSign,
  Activity,
  MessageSquare,
  Send,
  Bug,
  Lightbulb,
  Home,
  Mic,
  Users,
  CheckSquare,
  Globe,
  Gift,
  BarChart,
  Building,
  Shirt,
  Gamepad2,
  Pin,
  Facebook,
  Mic2,
  Store,
  UserCircle,
  SearchCode,
  Newspaper,
  ShieldCheck,
  RefreshCw,
  FileJson,
  Terminal,
  Music,
  Book,
  UserPlus,
  Wind,
  AppWindow,
  LayoutTemplate,
  Share2,
  Presentation,
  Calculator,
  Box,
  GitBranch,
  Moon,
  Clapperboard,
  Ghost,
  Pizza,
  List,
  Clock,
  Play,
  Feather,
  HelpCircle,
  Smile,
  PenTool,
  Coins,
  Mountain,
  Sun,
  Laugh,
  Type,
  Cpu,
  Layers,
  Compass,
  Heart,
  Coffee,
  Car,
  Gem,
  Tag,
  PieChart,
  Shield,
  Smartphone,
  Globe2,
  Code2,
  Cloud,
  Lock,
  Calendar,
  TrendingUp,
  PieChart as PieChartIcon,
  Rocket,
  Trophy,
  Umbrella,
  Wifi,
  Anchor,
  Aperture,
  Archive,
  Award,
  Battery,
  Bluetooth,
  Chrome,
  Droplets,
  Eye,
  Flag,
  FlaskConical,
  Folder,
  Hammer,
  HardDrive,
  Headphones,
  Key,
  Languages,
  Library,
  Link,
  MapPin,
  Package,
  Phone,
  Scissors,
  Speaker,
  Table,
  Ticket,
  Trash,
  Truck,
  Tv,
  Unlock,
  Volume2,
  Wallet,
  Watch,
  Wrench,
  Handshake,
  Gavel,
  Dna,
  Brain,
  Pen,
  Glasses,
  Network,
  AlertTriangle,
  ShieldAlert,
  ListOrdered,
  Frown,
  ClipboardCheck,
  Eraser,
  Bitcoin,
  Bot,
  Factory,
  Leaf,
  Sprout,
  Beef,
  Pickaxe,
  Droplet,
  Binary,
  CloudSun,
  ThermometerSun,
  Accessibility,
  HeartHandshake,
  Monitor,
  HardHat,
  GlassWater
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer 
} from 'recharts';
import { ALL_TEMPLATES, CATEGORIES } from './constants';
import { Template, GeneratedContent } from './types';
import { generateContent, generateImage } from './services/gemini';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const IconMap: Record<string, any> = {
  FileText, Instagram, Mail, Youtube, Code, ShoppingBag, BookOpen, Linkedin, Zap, Utensils, Dumbbell, Scale,
  Image: ImageIcon, Palette, Megaphone, Video, Twitter, Briefcase, Target, Database, FileCode, GraduationCap, Map,
  User, Home, Mic, Users, Search, CheckSquare, Globe, Gift, BarChart, Camera,
  Building, Shirt, Gamepad2, Pin, Facebook, Mic2, Store, UserCircle, SearchCode, Newspaper, ShieldCheck, RefreshCw, FileJson, Terminal, Music, Book, UserPlus, Wind,
  AppWindow, LayoutTemplate, Share2, MessageCircle, Presentation, Calculator, Box, GitBranch, Moon, Clapperboard,
  Ghost, Pizza, List, DollarSign, Clock, Play, Feather, HelpCircle, Smile, PenTool, Coins,
  Mountain, Sun, Laugh, Type, Cpu, Layers, Compass, Heart, Coffee, Car, Gem, Tag,
  PieChart, Activity, Shield,
  Smartphone, Globe2, Code2, Cloud, Lock, Calendar, TrendingUp, PieChartIcon,
  Rocket, Trophy, Umbrella, Wifi, Anchor, Aperture, Archive, Award, Battery, Bluetooth, Chrome, Droplets, Eye, Flag, FlaskConical, Folder, Hammer, HardDrive, Headphones, Key, Languages, Library, Link, MapPin, Package, Phone, Scissors, Speaker, Table, Ticket, Trash, Truck, Tv, Unlock, Volume2, Wallet, Watch, Wrench, Handshake, Glasses, Gavel, Dna, Brain, Pen,
  Network, AlertTriangle, ShieldAlert, ListOrdered, Frown, ClipboardCheck, Eraser, Bitcoin, Bot, Factory, Leaf, Sprout, Beef, Pickaxe, Droplet, Binary, CloudSun, ThermometerSun, Accessibility, HeartHandshake, Monitor, HardHat, History, Layout, GlassWater, Bug
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<GeneratedContent[]>([]);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [subscriptions, setSubscriptions] = useState<{ id: string; user: string; plan: string; status: string; date: string }[]>([]);
  const [usersList, setUsersList] = useState<{ id: string; email: string; name: string; joined: string; plan: string }[]>([]);
  const [adminStats, setAdminStats] = useState({
    users: 0,
    generations: 0,
    proSubscriptions: 0,
    revenue: 0,
    conversionRate: '0%'
  });
  const [systemSettings, setSystemSettings] = useState({
    maintenanceMode: false,
    freeLimit: 2,
    activeGenerators: true
  });
  const [adminSearchQuery, setAdminSearchQuery] = useState('');
  const [subFilter, setSubFilter] = useState<'todos' | 'pendente' | 'aprovado' | 'reprovado'>('todos');
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [notificationText, setNotificationText] = useState('');
  const [notifications, setNotifications] = useState<{ id: string; title: string; message: string; date: string }[]>([
    { id: '1', title: 'Bem-vindo!', message: 'Obrigado por escolher o Postwise AI.', date: new Date().toLocaleString() }
  ]);

  const handleApproveSubscription = (id: string) => {
    setSubscriptions(prev => prev.map(sub => {
      if (sub.id === id) {
        const planPrice = sub.plan.includes('Semanal') ? 29.90 : sub.plan.includes('Mensal') ? 59.90 : 249.90;
        setAdminStats(prevStats => ({
          ...prevStats,
          proSubscriptions: prevStats.proSubscriptions + 1,
          revenue: prevStats.revenue + planPrice,
          conversionRate: ((prevStats.proSubscriptions + 1) / (prevStats.users || 1) * 100).toFixed(1) + '%'
        }));
        return { ...sub, status: 'aprovado' };
      }
      return sub;
    }));
  };

  const handleRejectSubscription = (id: string) => {
    setSubscriptions(prev => prev.map(sub => 
      sub.id === id ? { ...sub, status: 'reprovado' } : sub
    ));
  };

  const handleDeleteUser = (id: string) => {
    setUsersList(prev => prev.filter(u => u.id !== id));
    setAdminStats(prev => ({ ...prev, users: Math.max(0, prev.users - 1) }));
  };

  const toggleMaintenance = () => {
    setSystemSettings(prev => ({ ...prev, maintenanceMode: !prev.maintenanceMode }));
  };

  const handleSendNotification = () => {
    if (!notificationText.trim()) return;
    const newNotif = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'Aviso do Sistema',
      message: notificationText,
      date: new Date().toLocaleString()
    };
    setNotifications(prev => [newNotif, ...prev]);
    setNotificationText('');
    setShowNotificationModal(false);
  };
  const [showHistory, setShowHistory] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState<'suggestion' | 'bug'>('suggestion');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackCopied, setFeedbackCopied] = useState(false);
  const [generationsCount, setGenerationsCount] = useState(() => {
    const saved = localStorage.getItem('generationsCount');
    return saved ? parseInt(saved) : 0;
  });
  const [lastReset, setLastReset] = useState(() => {
    const saved = localStorage.getItem('lastReset');
    return saved ? parseInt(saved) : Date.now();
  });
  const [showPricing, setShowPricing] = useState(false);

  // Persist generations count and last reset
  React.useEffect(() => {
    localStorage.setItem('generationsCount', generationsCount.toString());
    localStorage.setItem('lastReset', lastReset.toString());
  }, [generationsCount, lastReset]);

  const GENERATION_LIMIT = 2;
  const RESET_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours

  const filteredTemplates = useMemo(() => {
    return ALL_TEMPLATES.filter(t => {
      const matchesCategory = selectedCategory === 'Todos' || t.category === selectedCategory;
      const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           t.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Reset form and result when template changes
  React.useEffect(() => {
    if (selectedTemplate) {
      const initialData: Record<string, string> = {};
      selectedTemplate.inputs.forEach(input => {
        initialData[input.name] = '';
      });
      setFormData(initialData);
      setResult(null);
    }
  }, [selectedTemplate]);

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    if (!selectedTemplate) return;

    // Check limit
    const now = Date.now();
    let currentCount = generationsCount;
    let currentReset = lastReset;

    if (now - currentReset > RESET_INTERVAL) {
      currentCount = 0;
      currentReset = now;
      setGenerationsCount(0);
      setLastReset(now);
    }

    if (currentCount >= GENERATION_LIMIT) {
      setShowPricing(true);
      return;
    }

    setIsGenerating(true);
    setResult(null);
    setIsSaved(false);
    
    try {
      setAdminStats(prev => ({ ...prev, generations: prev.generations + 1 }));
      let prompt = selectedTemplate.prompt;
      Object.entries(formData).forEach(([key, value]) => {
        prompt = prompt.split(`{${key}}`).join(value || '');
      });

      let response: string | undefined;
      if (selectedTemplate.type === 'image') {
        response = await generateImage(prompt);
      } else {
        response = await generateContent(prompt);
      }

      if (response) {
        setGenerationsCount(prev => prev + 1);
        setResult(response);
        const newEntry: GeneratedContent = {
          id: Math.random().toString(36).substr(2, 9),
          templateId: selectedTemplate.id,
          content: response,
          type: selectedTemplate.type || 'text',
          timestamp: Date.now()
        };
        setHistory(prev => [newEntry, ...prev]);
      }
    } catch (error) {
      console.error(error);
      setResult("Ocorreu um erro ao gerar o conteúdo. Verifique sua conexão ou tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!result) return;
    setIsSaved(true);
    // In a real app, this would persist to a database or local storage
    setTimeout(() => setIsSaved(false), 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadImage = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `postwise-ai-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyFeedbackToClipboard = () => {
    if (!feedbackText.trim()) return;
    navigator.clipboard.writeText(feedbackText);
    setFeedbackCopied(true);
    setTimeout(() => setFeedbackCopied(false), 2000);
  };

  const handleSendFeedback = () => {
    if (!feedbackText.trim()) return;
    // In a real app, this would send to an API
    console.log('Feedback sent:', { type: feedbackType, text: feedbackText });
    setFeedbackSent(true);
    setTimeout(() => {
      setShowFeedback(false);
      setFeedbackSent(false);
      setFeedbackText('');
    }, 2000);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setShowUserMenu(false);
  };

  const handleAuthSuccess = (userData: { email: string; name: string }) => {
    setUser(userData);
    setIsAuthenticated(true);
    
    // Update admin stats when a new user registers (simulated)
    if (userData.email !== 'admin@postwise.ai') {
      setAdminStats(prev => ({
        ...prev,
        users: prev.users + 1,
        conversionRate: (prev.proSubscriptions / (prev.users + 1) * 100).toFixed(1) + '%'
      }));
      setUsersList(prev => [
        { 
          id: Math.random().toString(36).substr(2, 9), 
          email: userData.email, 
          name: userData.name, 
          joined: new Date().toLocaleString(), 
          plan: 'Grátis' 
        },
        ...prev
      ]);
    }
  };

  const openLogin = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
  };

  const openRegister = () => {
    setAuthMode('register');
    setIsAuthModalOpen(true);
  };

  if (!isAuthenticated) {
    return (
      <>
        <LandingPage onLogin={openLogin} onRegister={openRegister} />
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => setIsAuthModalOpen(false)} 
          initialMode={authMode}
          onSuccess={handleAuthSuccess}
        />
      </>
    );
  }

  if (showPricing) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-4xl w-full">
          <div className="mb-12">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/20 mx-auto mb-6">
              <Zap className="text-white w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-black mb-4">Limite de Geração Atingido</h2>
            <p className="text-black/60 text-lg max-w-2xl mx-auto">
              Você atingiu o limite de {GENERATION_LIMIT} gerações gratuitas por dia. 
              Assine um plano para continuar criando sem limites e com recursos exclusivos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { name: "Semanal", price: "29,90", link: "https://pay.hotmart.com/S100913901O?off=inlj66nd&checkoutMode=10", features: ["Gerações limitadas", "Acesso a todos os modelos"], period: "semana" },
              { name: "Mensal", price: "59,90", link: "https://pay.hotmart.com/S100913901O?off=xoc9fz8a&checkoutMode=10", featured: true, features: ["Melhor custo-benefício", "Gerações ilimitadas", "Imagens 4K"], period: "mês" },
              { name: "Anual", price: "249,90", link: "https://pay.hotmart.com/S100913901O?off=gfw0blpj&checkoutMode=10", features: ["Economia de 40%", "Tudo do plano mensal", "API"], period: "ano" }
            ].map((plan, i) => (
              <div key={i} className={cn(
                "p-8 rounded-3xl border transition-all text-left",
                plan.featured ? "bg-blue-600 border-blue-600 text-white scale-105 shadow-2xl shadow-blue-600/20" : "bg-white border-black/10 hover:border-blue-600/20"
              )}>
                <h3 className={cn("text-xl font-bold mb-2", plan.featured ? "text-white" : "text-black")}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={cn("text-4xl font-black", plan.featured ? "text-white" : "text-blue-600")}>R${plan.price}</span>
                  <span className={cn("text-sm", plan.featured ? "text-white/60" : "text-black/40")}>/{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-black/80">
                      <CheckCircle2 className={plan.featured ? "text-white" : "text-blue-600"} size={18} /> {f}
                    </li>
                  ))}
                </ul>
                <a 
                  href={plan.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    const newSub = {
                      id: Math.random().toString(36).substr(2, 9),
                      user: user?.email || 'usuario@teste.com',
                      plan: `Pro ${plan.name}`,
                      status: 'pendente',
                      date: new Date().toLocaleString()
                    };
                    setSubscriptions(prev => [newSub, ...prev]);
                    // We don't prevent default, so it still goes to Hotmart
                  }}
                  className={cn(
                    "block w-full py-3 rounded-xl font-bold transition-all text-center",
                    plan.featured ? "bg-white text-blue-600 hover:bg-white/90" : "bg-blue-600 text-white hover:bg-black"
                  )}
                >
                  Assinar Agora
                </a>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setShowPricing(false)}
            className="text-black/40 hover:text-blue-600 transition-colors flex items-center gap-2 mx-auto font-bold"
          >
            <ArrowLeft size={18} /> Voltar ao Painel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-white text-black font-sans overflow-hidden relative">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="fixed lg:sticky top-0 left-0 w-72 bg-white border-r border-black/5 flex flex-col h-screen z-40 lg:z-20"
          >
            <div className="p-6 flex items-center gap-3 border-b border-black/5">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-black">Postwise</h1>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
              <button
                onClick={() => { setSelectedCategory('Todos'); setShowHistory(false); setSelectedTemplate(null); setShowPricing(false); }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  selectedCategory === 'Todos' && !showHistory && !showPricing ? "bg-blue-600/10 text-blue-600 font-medium" : "text-black/50 hover:bg-black/5"
                )}
              >
                <Layout className="w-5 h-5" />
                <span>Painel Principal</span>
              </button>

              <div className="pt-4 pb-2 px-4">
                <p className="text-xs font-semibold text-black/30 uppercase tracking-wider">Ferramentas</p>
              </div>

              {[
                { name: 'Imagens AI', icon: ImageIcon },
                { name: 'Marketing & Social', icon: Megaphone },
                { name: 'Negócios & Vendas', icon: Briefcase },
                { name: 'Tecnologia & Código', icon: Code },
                { name: 'Criativo & Pessoal', icon: Sparkles }
              ].map(item => (
                <button
                  key={item.name}
                  onClick={() => { 
                    setSelectedCategory(item.name); 
                    setShowHistory(false); 
                    setSelectedTemplate(null); 
                    setShowPricing(false); 
                    setShowAdminPanel(false);
                    if (window.innerWidth < 1024) setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm",
                    selectedCategory === item.name && !showHistory && !showPricing && !showAdminPanel ? "bg-blue-600/10 text-blue-600 font-medium" : "text-black/50 hover:bg-black/5"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              ))}

              <div className="pt-4 pb-2 px-4">
                <p className="text-xs font-semibold text-black/30 uppercase tracking-wider">Conta</p>
              </div>

              <button
                onClick={() => { 
                  setShowHistory(true); 
                  setShowPricing(false); 
                  setSelectedTemplate(null); 
                  setShowAdminPanel(false);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  showHistory ? "bg-blue-600/10 text-blue-600 font-medium" : "text-black/50 hover:bg-black/5"
                )}
              >
                <History className="w-5 h-5" />
                <span>Minhas Criações</span>
              </button>

              <button
                onClick={() => { 
                  setShowPricing(true); 
                  setShowHistory(false); 
                  setSelectedTemplate(null); 
                  setShowAdminPanel(false);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  showPricing ? "bg-blue-600/10 text-blue-600 font-medium" : "text-black/50 hover:bg-black/5"
                )}
              >
                <CreditCard className="w-5 h-5" />
                <span>Assinatura</span>
              </button>

              {user?.email === 'admin@postwise.ai' && (
                <button
                  onClick={() => { 
                    setShowAdminPanel(true); 
                    setShowHistory(false); 
                    setShowPricing(false); 
                    setSelectedTemplate(null);
                    if (window.innerWidth < 1024) setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 mt-2 border border-dashed border-blue-600/30",
                    showAdminPanel ? "bg-blue-600 text-white font-medium" : "text-blue-600 hover:bg-blue-600/5"
                  )}
                >
                  <Shield className="w-5 h-5" />
                  <span>Painel Admin</span>
                </button>
              )}
            </nav>

            <div className="p-4 border-t border-black/5">
              <div className="bg-blue-600 rounded-2xl p-4 text-white relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                <p className="text-sm font-medium relative z-10">Plano Pro Ativo</p>
                <p className="text-xs text-white/70 mt-1 relative z-10">Acesso ilimitado a 500+ ferramentas.</p>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="h-20 bg-white/90 backdrop-blur-md border-b border-black/5 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-black/5 rounded-lg text-black/50"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30 group-focus-within:text-blue-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-black/5 border-transparent focus:bg-white focus:border-blue-600/20 focus:ring-4 focus:ring-blue-600/5 rounded-xl w-40 md:w-64 text-sm transition-all outline-none"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-black/5 rounded-full border border-black/5">
              <Zap className={cn("w-4 h-4", generationsCount >= GENERATION_LIMIT ? "text-black" : "text-blue-600")} />
              <span className="text-[11px] font-black text-black/60 uppercase tracking-wider">
                {GENERATION_LIMIT - generationsCount} / {GENERATION_LIMIT} <span className="text-black/30">Gerações</span>
              </span>
            </div>

            <div className="relative group/notif">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={cn(
                  "p-2 text-black/30 hover:text-blue-600 hover:bg-blue-600/5 rounded-full transition-all relative",
                  showNotifications && "text-blue-600 bg-blue-600/5"
                )}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-black border-2 border-white rounded-full"></span>
              </button>
              
              {/* Tooltip */}
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-white text-[10px] font-bold rounded opacity-0 group-hover/notif:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Notificações
              </div>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-black/5 p-4 z-50"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-black">Notificações</h4>
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-600/5 px-2 py-0.5 rounded-full uppercase">{notifications.length} Novas</span>
                    </div>
                    <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
                      {notifications.map(notif => (
                        <div key={notif.id} className="p-3 bg-black/5 rounded-xl border border-black/5">
                          <p className="text-xs font-semibold text-black">{notif.title}</p>
                          <p className="text-[11px] text-black/40 mt-1">{notif.message}</p>
                          <p className="text-[9px] text-black/20 mt-1 font-bold">{notif.date}</p>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-4 py-2 text-xs font-bold text-black/30 hover:text-blue-600 transition-colors">Ver todas as notificações</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="p-2 text-black/30 hover:text-black/60 hover:bg-black/5 rounded-full transition-all">
              <Star className="w-5 h-5" />
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 pr-3 hover:bg-black/5 rounded-full transition-all border border-transparent hover:border-black/5"
              >
                <div className="w-9 h-9 rounded-full bg-blue-600 border-2 border-white shadow-sm flex items-center justify-center text-white font-bold text-sm">
                  JD
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-black leading-none">{user?.name || 'Usuário'}</p>
                  <p className="text-[10px] text-black/30 mt-0.5">Plano Pro</p>
                </div>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-black/5 p-2 z-50"
                  >
                    <div className="p-3 border-b border-black/5 mb-1">
                      <p className="text-xs font-bold text-black">{user?.email}</p>
                    </div>
                    <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-black/60 hover:bg-black/5 rounded-xl transition-colors">
                      <User size={16} /> Perfil
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-black/60 hover:bg-black/5 rounded-xl transition-colors">
                      <CreditCard size={16} /> Assinatura
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-black/60 hover:bg-black/5 rounded-xl transition-colors">
                      <Settings size={16} /> Configurações
                    </button>
                    <div className="h-px bg-black/5 my-1"></div>
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-black hover:bg-black/5 rounded-xl transition-colors"
                    >
                      <LogOut size={16} /> Sair
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {showAdminPanel ? (
              <motion.div
                key="admin"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-6xl mx-auto space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-black text-black tracking-tight">Painel Administrativo</h2>
                    <p className="text-black/40 mt-1">Gestão global da plataforma Postwise AI.</p>
                  </div>
                  <div className="flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full text-sm font-bold">
                    <Activity size={16} /> Sistema Online
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {[
                    { label: 'Usuários', value: adminStats.users.toLocaleString(), icon: Users, color: 'bg-blue-500' },
                    { label: 'Gerações', value: adminStats.generations.toLocaleString(), icon: Zap, color: 'bg-yellow-500' },
                    { label: 'Assinaturas', value: adminStats.proSubscriptions.toLocaleString(), icon: CreditCard, color: 'bg-purple-500' },
                    { label: 'Receita Total', value: `R$ ${adminStats.revenue.toFixed(2)}`, icon: DollarSign, color: 'bg-emerald-500' },
                    { label: 'Conversão', value: adminStats.conversionRate, icon: BarChart, color: 'bg-indigo-500' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-5 rounded-3xl border border-black/5 shadow-sm">
                      <div className={cn("w-9 h-9 rounded-2xl flex items-center justify-center text-white mb-3", stat.color)}>
                        <stat.icon size={18} />
                      </div>
                      <p className="text-[10px] font-bold text-black/30 uppercase tracking-wider">{stat.label}</p>
                      <p className="text-xl font-black text-black mt-1">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    {/* Generations Chart */}
                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-black">Gerações nos últimos 7 dias</h3>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-black/40">
                          <div className="w-2 h-2 bg-blue-600 rounded-full" /> Total de Gerações
                        </div>
                      </div>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={[
                            { name: 'Seg', val: 12 },
                            { name: 'Ter', val: 18 },
                            { name: 'Qua', val: 15 },
                            { name: 'Qui', val: 25 },
                            { name: 'Sex', val: 32 },
                            { name: 'Sáb', val: 28 },
                            { name: 'Dom', val: adminStats.generations }
                          ]}>
                            <defs>
                              <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                            <RechartsTooltip 
                              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            <Area type="monotone" dataKey="val" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Subscription Management */}
                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm overflow-hidden">
                      <div className="p-6 border-b border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h3 className="font-bold text-black">Gerenciamento de Assinaturas</h3>
                        <div className="flex items-center gap-2">
                          <select 
                            value={subFilter}
                            onChange={(e) => setSubFilter(e.target.value as any)}
                            className="text-xs font-bold bg-black/5 border-none rounded-xl px-3 py-2 outline-none"
                          >
                            <option value="todos">Todos Status</option>
                            <option value="pendente">Pendentes</option>
                            <option value="aprovado">Aprovados</option>
                            <option value="reprovado">Reprovados</option>
                          </select>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-black/5">
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">Usuário</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">Plano</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">Data</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">Status</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider text-right">Ações</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/5">
                            {subscriptions.filter(s => subFilter === 'todos' || s.status === subFilter).length === 0 ? (
                              <tr>
                                <td colSpan={5} className="px-6 py-10 text-center text-black/20 text-sm">Nenhuma assinatura encontrada.</td>
                              </tr>
                            ) : (
                              subscriptions.filter(s => subFilter === 'todos' || s.status === subFilter).map((sub) => (
                                <tr key={sub.id} className="hover:bg-black/[0.02] transition-colors">
                                  <td className="px-6 py-4 text-sm font-bold text-black">{sub.user}</td>
                                  <td className="px-6 py-4 text-xs text-black/40">{sub.plan}</td>
                                  <td className="px-6 py-4 text-xs text-black/40 font-mono">{sub.date}</td>
                                  <td className="px-6 py-4">
                                    <span className={cn(
                                      "text-[10px] font-black px-2 py-0.5 rounded-full uppercase",
                                      sub.status === 'aprovado' ? "bg-green-500/10 text-green-600" : 
                                      sub.status === 'pendente' ? "bg-yellow-500/10 text-yellow-600" :
                                      "bg-red-500/10 text-red-600"
                                    )}>
                                      {sub.status}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 text-right">
                                    {sub.status === 'pendente' && (
                                      <div className="flex justify-end gap-2">
                                        <button 
                                          onClick={() => handleApproveSubscription(sub.id)}
                                          className="p-1.5 bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white rounded-lg transition-all"
                                          title="Aprovar"
                                        >
                                          <Check size={14} />
                                        </button>
                                        <button 
                                          onClick={() => handleRejectSubscription(sub.id)}
                                          className="p-1.5 bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                                          title="Reprovar"
                                        >
                                          <X size={14} />
                                        </button>
                                      </div>
                                    )}
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* User Management */}
                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm overflow-hidden">
                      <div className="p-6 border-b border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h3 className="font-bold text-black">Gerenciamento de Usuários</h3>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-black/30" />
                          <input 
                            type="text" 
                            placeholder="Buscar usuário..."
                            value={adminSearchQuery}
                            onChange={(e) => setAdminSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 bg-black/5 border-none rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-600/20 w-full sm:w-48"
                          />
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-black/5">
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">Nome</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">E-mail</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">Plano</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider">Data de Cadastro</th>
                              <th className="px-6 py-3 text-[10px] font-black text-black/30 uppercase tracking-wider text-right">Ações</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/5">
                            {usersList.filter(u => u.email.toLowerCase().includes(adminSearchQuery.toLowerCase()) || u.name.toLowerCase().includes(adminSearchQuery.toLowerCase())).length === 0 ? (
                              <tr>
                                <td colSpan={5} className="px-6 py-10 text-center text-black/20 text-sm">Nenhum usuário encontrado.</td>
                              </tr>
                            ) : (
                              usersList.filter(u => u.email.toLowerCase().includes(adminSearchQuery.toLowerCase()) || u.name.toLowerCase().includes(adminSearchQuery.toLowerCase())).map((u) => (
                                <tr key={u.id} className="hover:bg-black/[0.02] transition-colors">
                                  <td className="px-6 py-4 text-sm font-bold text-black">{u.name}</td>
                                  <td className="px-6 py-4 text-xs text-black/40">{u.email}</td>
                                  <td className="px-6 py-4 text-xs">
                                    <span className={cn(
                                      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                                      u.plan === 'Grátis' ? "bg-black/5 text-black/40" : "bg-blue-600/10 text-blue-600"
                                    )}>
                                      {u.plan}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 text-xs text-black/40 font-mono">{u.joined}</td>
                                  <td className="px-6 py-4 text-right">
                                    <button 
                                      onClick={() => handleDeleteUser(u.id)}
                                      className="p-1.5 text-black/20 hover:text-red-600 hover:bg-red-500/10 rounded-lg transition-all"
                                      title="Excluir Usuário"
                                    >
                                      <X size={14} />
                                    </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    {/* System Settings */}
                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm p-6">
                      <h3 className="font-bold text-black mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Settings size={18} className="text-blue-600" /> Configurações
                        </div>
                        <button 
                          onClick={() => setShowNotificationModal(true)}
                          className="p-2 bg-blue-600/10 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl transition-all"
                          title="Enviar Notificação"
                        >
                          <Bell size={16} />
                        </button>
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-black/5 rounded-2xl">
                          <div>
                            <p className="text-xs font-bold text-black">Modo Manutenção</p>
                            <p className="text-[10px] text-black/40">Bloqueia acesso ao site</p>
                          </div>
                          <button 
                            onClick={toggleMaintenance}
                            className={cn(
                              "w-10 h-5 rounded-full transition-all relative",
                              systemSettings.maintenanceMode ? "bg-red-500" : "bg-black/10"
                            )}
                          >
                            <div className={cn(
                              "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                              systemSettings.maintenanceMode ? "right-1" : "left-1"
                            )} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-black/5 rounded-2xl">
                          <div>
                            <p className="text-xs font-bold text-black">Geradores Ativos</p>
                            <p className="text-[10px] text-black/40">Habilita/Desabilita IA</p>
                          </div>
                          <button 
                            onClick={() => setSystemSettings(prev => ({ ...prev, activeGenerators: !prev.activeGenerators }))}
                            className={cn(
                              "w-10 h-5 rounded-full transition-all relative",
                              systemSettings.activeGenerators ? "bg-green-500" : "bg-black/10"
                            )}
                          >
                            <div className={cn(
                              "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                              systemSettings.activeGenerators ? "right-1" : "left-1"
                            )} />
                          </button>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-black/30 uppercase tracking-wider">Limite Grátis Diário</label>
                          <div className="flex items-center gap-2">
                            <input 
                              type="number" 
                              value={systemSettings.freeLimit}
                              onChange={(e) => setSystemSettings(prev => ({ ...prev, freeLimit: parseInt(e.target.value) }))}
                              className="flex-1 px-3 py-2 bg-black/5 border border-black/5 rounded-xl text-xs font-bold outline-none focus:border-blue-600/20"
                            />
                            <button className="px-3 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">Salvar</button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Notification Modal */}
                    <AnimatePresence>
                      {showNotificationModal && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowNotificationModal(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                          />
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8"
                          >
                            <h3 className="text-xl font-bold text-black mb-4">Enviar Notificação Global</h3>
                            <p className="text-sm text-black/40 mb-6">Esta mensagem será enviada para todos os usuários da plataforma.</p>
                            <textarea 
                              rows={4}
                              value={notificationText}
                              onChange={(e) => setNotificationText(e.target.value)}
                              placeholder="Digite a mensagem..."
                              className="w-full px-4 py-3 bg-black/5 border border-black/5 rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm resize-none mb-6"
                            />
                            <div className="flex gap-3">
                              <button 
                                onClick={() => setShowNotificationModal(false)}
                                className="flex-1 py-3 bg-black/5 text-black font-bold rounded-xl hover:bg-black/10 transition-all"
                              >
                                Cancelar
                              </button>
                              <button 
                                onClick={handleSendNotification}
                                className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-black transition-all"
                              >
                                Enviar Agora
                              </button>
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>

                    {/* Activity Logs */}
                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm p-6">
                      <h3 className="font-bold text-black mb-6">Logs de Atividade</h3>
                      <div className="space-y-6">
                        {usersList.length === 0 && subscriptions.length === 0 ? (
                          <p className="text-xs text-black/20 text-center py-10">Nenhuma atividade recente.</p>
                        ) : (
                          [...usersList.map(u => ({ user: u.email, action: 'Novo cadastro', time: 'Recentemente' })),
                           ...subscriptions.map(s => ({ user: s.user, action: `Solicitou ${s.plan}`, time: 'Recentemente' }))]
                          .slice(0, 5).map((log, i) => (
                            <div key={i} className="flex gap-3">
                              <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/30">
                                <Activity size={14} />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-black">{log.user}</p>
                                <p className="text-[11px] text-black/40 mt-0.5">{log.action}</p>
                                <p className="text-[10px] text-black/20 mt-1 font-bold">{log.time}</p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                      <button className="w-full mt-8 py-3 bg-black text-white rounded-2xl text-xs font-bold hover:bg-black/80 transition-all">
                        Ver Logs Completos
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : showHistory ? (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
                  <History className="text-blue-600" /> Histórico de Criações
                </h2>
                {history.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-black/20">
                    <History className="w-12 h-12 text-black/20 mx-auto mb-4" />
                    <p className="text-black/40">Você ainda não gerou nenhum conteúdo.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {history.map((item) => {
                      const template = ALL_TEMPLATES.find(t => t.id === item.templateId);
                      return (
                        <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-black/5">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-blue-600/10 text-blue-600 rounded-lg">
                                {template ? React.createElement(IconMap[template.icon] || FileText, { size: 18 }) : <FileText size={18} />}
                              </div>
                              <div>
                                <h3 className="font-semibold text-black">{template?.name || 'Modelo Desconhecido'}</h3>
                                <p className="text-xs text-black/30">{new Date(item.timestamp).toLocaleString()}</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              {item.type === 'image' ? (
                                <button 
                                  onClick={() => downloadImage(item.content)}
                                  className="p-2 hover:bg-blue-600/5 rounded-lg text-black/30 hover:text-blue-600 transition-colors"
                                  title="Baixar Imagem"
                                >
                                  <Download size={18} />
                                </button>
                              ) : (
                                <button 
                                  onClick={() => copyToClipboard(item.content)}
                                  className="p-2 hover:bg-black/5 rounded-lg text-black/30 hover:text-blue-600 transition-colors"
                                  title="Copiar Texto"
                                >
                                  <Copy size={18} />
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="bg-black/5 p-4 rounded-xl border border-black/5">
                            {item.type === 'image' ? (
                              <img 
                                src={item.content} 
                                alt="AI Generated" 
                                className="w-full max-w-md mx-auto rounded-lg shadow-md"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="prose max-w-none text-sm text-black/70">
                                <Markdown>{item.content}</Markdown>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ) : selectedTemplate ? (
              <motion.div
                key="generator"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {/* Form Column */}
                <div className="space-y-6">
                  <button 
                    onClick={() => setSelectedTemplate(null)}
                    className="flex items-center gap-2 text-black/40 hover:text-blue-600 transition-colors text-sm font-medium"
                  >
                    <ArrowLeft size={16} /> Voltar para modelos
                  </button>
                  
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/10">
                        {React.createElement(IconMap[selectedTemplate.icon] || FileText, { size: 28 })}
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-black">{selectedTemplate.name}</h2>
                        <p className="text-black/40 text-sm">{selectedTemplate.description}</p>
                      </div>
                    </div>

                    <div className="space-y-5">
                      {selectedTemplate.inputs.map((input) => (
                        <div key={input.name} className="space-y-2">
                          <label className="text-sm font-semibold text-black/70">{input.label}</label>
                          {input.type === 'text' ? (
                            <input 
                              type="text" 
                              placeholder={input.placeholder}
                              value={formData[input.name] || ''}
                              onChange={(e) => handleInputChange(input.name, e.target.value)}
                              className="w-full px-4 py-3 bg-black/5 border border-black/5 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm"
                            />
                          ) : input.type === 'textarea' ? (
                            <textarea 
                              rows={4}
                              placeholder={input.placeholder}
                              value={formData[input.name] || ''}
                              onChange={(e) => handleInputChange(input.name, e.target.value)}
                              className="w-full px-4 py-3 bg-black/5 border border-black/5 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm resize-none"
                            />
                          ) : (
                            <select 
                              value={formData[input.name] || ''}
                              onChange={(e) => handleInputChange(input.name, e.target.value)}
                              className="w-full px-4 py-3 bg-black/5 border border-black/5 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm"
                            >
                              <option value="">Selecione uma opção</option>
                              {input.options?.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                              ))}
                            </select>
                          )}
                        </div>
                      ))}

                      <button 
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="w-full py-4 bg-blue-600 hover:bg-black disabled:bg-blue-600/40 text-white rounded-2xl font-bold shadow-xl shadow-blue-600/10 transition-all flex items-center justify-center gap-2 group"
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="animate-spin" /> Gerando...
                          </>
                        ) : (
                          <>
                            Gerar Conteúdo <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Result Column */}
                <div className="space-y-6">
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5 h-full flex flex-col min-h-[500px]">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-black flex items-center gap-2">
                        <FileText className="text-blue-600" size={20} /> Resultado
                      </h3>
                      {result && (
                        <div className="flex gap-2">
                          <button 
                            onClick={handleSave}
                            className={cn(
                              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                              isSaved ? "bg-blue-600/10 text-blue-600" : "bg-black/5 hover:bg-blue-600/5 text-black/60 hover:text-blue-600"
                            )}
                          >
                            {isSaved ? <Check size={14} /> : <Bookmark size={14} />}
                            {isSaved ? 'Salvo!' : 'Salvar'}
                          </button>
                          {selectedTemplate?.type === 'image' ? (
                            <button 
                              onClick={() => downloadImage(result)}
                              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-black text-white rounded-lg text-xs font-semibold transition-all shadow-md shadow-blue-600/10"
                            >
                              <Download size={14} /> Baixar Imagem
                            </button>
                          ) : (
                            <button 
                              onClick={() => copyToClipboard(result)}
                              className="flex items-center gap-2 px-3 py-1.5 bg-black/5 hover:bg-blue-600/5 text-black/60 hover:text-blue-600 rounded-lg text-xs font-semibold transition-all"
                            >
                              {copied ? <Check size={14} /> : <Copy size={14} />}
                              {copied ? 'Copiado!' : 'Copiar'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 bg-black/5 rounded-2xl p-6 border border-black/5 overflow-y-auto custom-scrollbar relative">
                      {!result && !isGenerating ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-black/20 p-8 text-center">
                          <Sparkles className="w-12 h-12 mb-4 opacity-20" />
                          <p className="text-sm">Preencha os campos ao lado e clique em gerar para ver a mágica acontecer.</p>
                        </div>
                      ) : isGenerating ? (
                        <div className="flex flex-col items-center justify-center h-full space-y-6">
                          <div className="relative">
                            <div className="w-20 h-20 border-4 border-blue-600/10 border-t-blue-600 rounded-full animate-spin"></div>
                            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600 w-8 h-8" />
                          </div>
                          <div className="text-center space-y-2">
                            <p className="font-bold text-black">Gerando sua criação...</p>
                            <p className="text-sm text-black/40">Isso pode levar alguns segundos.</p>
                          </div>
                        </div>
                      ) : selectedTemplate?.type === 'image' ? (
                        <div className="flex flex-col items-center gap-4">
                          <img 
                            src={result || ''} 
                            alt="AI Generated" 
                            className="w-full rounded-2xl shadow-2xl border-4 border-white"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ) : (
                        <div className="prose max-w-none text-black/80">
                          <Markdown>{result || ''}</Markdown>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="hub"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col"
              >
                <div className="mb-10 flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-extrabold text-black tracking-tight mb-2">
                      {selectedCategory === 'Todos' ? 'O que vamos criar hoje?' : `Modelos: ${selectedCategory}`}
                    </h2>
                    <p className="text-black/40">
                      {selectedCategory === 'Todos' 
                        ? 'Selecione uma categoria para explorar nossas ferramentas de IA.' 
                        : `Explore ferramentas de IA focadas em ${selectedCategory}.`}
                    </p>
                  </div>
                  {selectedCategory !== 'Todos' && (
                    <button 
                      onClick={() => setSelectedCategory('Todos')}
                      className="flex items-center gap-2 px-4 py-2 bg-black/5 hover:bg-black/10 rounded-xl text-sm font-bold transition-all"
                    >
                      <ArrowLeft size={16} /> Voltar ao Início
                    </button>
                  )}
                </div>

                {selectedCategory === 'Todos' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'Imagens AI', desc: 'Crie artes e fotos realistas', icon: ImageIcon, color: 'bg-blue-600', action: () => setSelectedCategory('Imagens AI') },
                      { name: 'Marketing & Social', desc: 'Copywriting e anúncios', icon: Megaphone, color: 'bg-indigo-600', action: () => setSelectedCategory('Marketing & Social') },
                      { name: 'Negócios & Vendas', desc: 'Plano de negócios e prospecção', icon: Briefcase, color: 'bg-emerald-600', action: () => setSelectedCategory('Negócios & Vendas') },
                      { name: 'Tecnologia & Código', desc: 'Explicação e geração de código', icon: Code, color: 'bg-amber-600', action: () => setSelectedCategory('Tecnologia & Código') },
                      { name: 'Criativo & Pessoal', desc: 'Roteiros e planos de aula', icon: Sparkles, color: 'bg-pink-600', action: () => setSelectedCategory('Criativo & Pessoal') },
                      { name: 'Assinatura', desc: 'Gerencie seu plano e limites', icon: CreditCard, color: 'bg-slate-600', action: () => setShowPricing(true) }
                    ].map((item, idx) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={item.action}
                        className="group bg-white rounded-[2.5rem] p-8 border border-black/5 shadow-sm hover:shadow-2xl hover:shadow-blue-600/10 hover:-translate-y-2 transition-all cursor-pointer flex flex-col items-center text-center relative overflow-hidden"
                      >
                        <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center mb-8 text-white shadow-xl transition-all duration-500 rotate-3 group-hover:rotate-0", item.color)}>
                          <item.icon size={40} />
                        </div>
                        
                        <h3 className="text-xl font-black text-black mb-3 tracking-tight">{item.name}</h3>
                        <p className="text-sm text-black/40 leading-relaxed mb-8">{item.desc}</p>
                        
                        <div className="mt-auto w-full pt-6 border-t border-black/5 flex items-center justify-center gap-2">
                          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Acessar</span>
                          <ArrowRight size={14} className="text-blue-600 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTemplates.map((template, idx) => (
                      <motion.div
                        key={template.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.03 }}
                        onClick={() => setSelectedTemplate(template)}
                        className="group bg-white rounded-[2rem] p-6 border border-black/5 shadow-sm hover:shadow-2xl hover:shadow-blue-600/10 hover:-translate-y-2 transition-all cursor-pointer flex flex-col items-center text-center relative overflow-hidden"
                      >
                        <div className="w-16 h-16 bg-blue-600/5 text-blue-600 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 rotate-3 group-hover:rotate-0">
                          {React.createElement(IconMap[template.icon] || FileText, { size: 32 })}
                        </div>
                        
                        <h3 className="text-lg font-black text-black mb-2 tracking-tight">{template.name}</h3>
                        <p className="text-xs text-black/40 leading-relaxed mb-6 line-clamp-2">{template.description}</p>
                        
                        <div className="mt-auto w-full pt-4 border-t border-black/5 flex items-center justify-center gap-2">
                          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Usar Modelo</span>
                          <ArrowRight size={12} className="text-blue-600 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {filteredTemplates.length === 0 && selectedCategory !== 'Todos' && (
                  <div className="text-center py-20">
                    <Search className="w-12 h-12 text-black/10 mx-auto mb-4" />
                    <p className="text-black/40">Nenhum modelo encontrado para esta categoria.</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Support & Feedback Widget */}
        <div className="fixed bottom-8 right-8 z-40 flex flex-col items-end gap-4">
          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className="bg-white rounded-3xl shadow-2xl border border-black/5 p-6 w-80 mb-2 overflow-hidden relative"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600" />
                
                {feedbackSent ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-blue-600/10 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                      <Check size={32} />
                    </div>
                    <h4 className="font-bold text-black">Obrigado!</h4>
                    <p className="text-xs text-black/40">Seu feedback foi enviado com sucesso e será analisado por nossa equipe.</p>
                  </motion.div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="font-bold text-black">Suporte & Feedback</h4>
                      <button onClick={() => setShowFeedback(false)} className="text-black/40 hover:text-black">
                        <X size={18} />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <a 
                        href="https://wa.me/5565999017812"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center gap-2 p-4 bg-green-500/10 text-green-600 rounded-2xl hover:bg-green-500 hover:text-white transition-all group"
                      >
                        <MessageCircle size={24} />
                        <span className="text-[10px] font-bold">WhatsApp</span>
                      </a>
                      <a 
                        href="mailto:comprassuporte3@gmail.com"
                        className="flex flex-col items-center gap-2 p-4 bg-blue-600/10 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all group"
                      >
                        <Mail size={24} />
                        <span className="text-[10px] font-bold">E-mail</span>
                      </a>
                    </div>

                    <div className="flex gap-2 mb-4">
                      <button
                        onClick={() => setFeedbackType('suggestion')}
                        className={cn(
                          "flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all",
                          feedbackType === 'suggestion' ? "bg-blue-600/10 border-blue-600/20 text-blue-600" : "bg-black/5 border-black/5 text-black/40 hover:border-black/10"
                        )}
                      >
                        <Lightbulb size={20} />
                        <span className="text-[10px] font-bold uppercase">Sugestão</span>
                      </button>
                      <button
                        onClick={() => setFeedbackType('bug')}
                        className={cn(
                          "flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all",
                          feedbackType === 'bug' ? "bg-black/5 border-black/10 text-black" : "bg-black/5 border-black/5 text-black/40 hover:border-black/10"
                        )}
                      >
                        <Bug size={20} />
                        <span className="text-[10px] font-bold uppercase">Bug</span>
                      </button>
                    </div>

                    <div className="relative mb-4">
                      <textarea
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        placeholder={feedbackType === 'suggestion' ? "Conte-nos sua ideia..." : "Descreva o problema encontrado..."}
                        className="w-full h-32 px-4 py-3 bg-black/5 border border-black/5 rounded-2xl focus:bg-white focus:border-blue-600/20 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all text-sm resize-none pr-12"
                      />
                      <button
                        onClick={copyFeedbackToClipboard}
                        disabled={!feedbackText.trim()}
                        className="absolute top-3 right-3 p-2 text-black/40 hover:text-blue-600 hover:bg-blue-600/5 rounded-lg transition-all disabled:opacity-0"
                        title="Copiar texto"
                      >
                        {feedbackCopied ? <Check size={16} className="text-blue-600" /> : <Copy size={16} />}
                      </button>
                    </div>

                    <button
                      onClick={handleSendFeedback}
                      disabled={!feedbackText.trim()}
                      className="w-full py-3 bg-blue-600 hover:bg-black disabled:bg-blue-600/40 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      Enviar Feedback <Send size={16} />
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setShowFeedback(!showFeedback)}
            className={cn(
              "w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative",
              showFeedback ? "bg-black text-white" : "bg-green-500 text-white shadow-green-500/20"
            )}
          >
            {showFeedback ? <X size={24} /> : <MessageCircle size={28} />}
            {!showFeedback && (
              <span className="absolute right-full mr-4 px-3 py-1.5 bg-black text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Suporte WhatsApp
              </span>
            )}
            {!showFeedback && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full animate-pulse" />
            )}
          </button>
        </div>
      </main>

    </div>
  );
}
