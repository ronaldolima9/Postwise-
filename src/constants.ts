import { Template } from './types';

export const CATEGORIES = [
  'Imagens AI',
  'Marketing & Social',
  'Negócios & Vendas',
  'Tecnologia & Código',
  'Criativo & Pessoal',
  'Saúde & Bem-estar',
  'Educação & Aprendizado',
  'Imobiliário & Arquitetura',
  'Jurídico & Compliance',
  'Gastronomia & Culinária',
  'Moda & Estilo',
  'Esportes & Fitness',
  'Finanças Pessoais',
  'Relacionamentos & Social',
  'Carreira & Produtividade',
  'Viagens & Turismo',
  'Pets & Animais',
  'Casa & Jardim',
  'Jogos & Entretenimento',
  'Espiritualidade & Autoconhecimento',
  'Crianças & Maternidade',
  'Automotivo & Veículos',
  'Meio Ambiente & Sustentabilidade',
  'História & Curiosidades',
  'Tecnologia & Gadgets',
  'Cultura Pop & Geek',
  'Arquitetura & Design de Interiores',
  'Empreendedorismo & Startups',
  'Ciência & Espaço',
  'Bem-estar Mental & Mindfulness',
  'Fotografia & Audiovisual',
  'Música & Áudio',
  'Literatura & Escrita Criativa',
  'Idiomas & Tradução',
  'Hobbies & Colecionismo',
  'DIY & Artesanato',
  'Filosofia & Sociologia',
  'Psicologia & Comportamento',
  'Política & Atualidades',
  'Economia & Mercado Financeiro',
  'Imobiliário & Real Estate',
  'Seguros & Previdência',
  'Logística & Transporte',
  'Indústria & Manufatura',
  'Agronegócio & Campo'
];

export const TEMPLATES: Template[] = [
  // --- IMAGENS AI ---
  {
    id: 'ai-image-gen',
    name: 'Gerador de Imagens Realistas',
    description: 'Crie imagens fotorealistas a partir de descrições textuais.',
    icon: 'Image',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma fotografia profissional de alta resolução de {topic}. Detalhes da cena: {description}. Estilo {style}, iluminação {lighting}.',
    inputs: [
      { label: 'Tópico Principal', placeholder: 'Ex: Um astronauta, Uma floresta mágica', name: 'topic', type: 'text' },
      { label: 'Descrição Detalhada', placeholder: 'Ex: andando em um campo de flores vermelhas sob um céu roxo', name: 'description', type: 'textarea' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Realista', 'Cinematográfico', 'Cyberpunk', 'Minimalista', 'Vintage'] },
      { label: 'Iluminação', name: 'lighting', type: 'select', options: ['Luz do dia', 'Golden Hour', 'Neon', 'Estúdio', 'Suave'] }
    ]
  },
  {
    id: 'ai-illustration',
    name: 'Ilustrador Digital',
    description: 'Gere ilustrações artísticas, desenhos e artes digitais.',
    icon: 'Palette',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma ilustração digital artística de {subject}, estilo {art_style}, cores {colors}.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Um dragão chinês azul', name: 'subject', type: 'text' },
      { label: 'Estilo Artístico', name: 'art_style', type: 'select', options: ['Aquarela', 'Óleo sobre tela', 'Pixel Art', 'Vetor', 'Anime'] },
      { label: 'Paleta de Cores', placeholder: 'Ex: Tons pastéis, Vibrante', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-logo-gen',
    name: 'Criador de Logotipos',
    description: 'Crie conceitos de logos modernos para sua marca.',
    icon: 'Zap',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um logotipo minimalista e moderno para uma empresa chamada {brand_name}, que atua no setor de {industry}. O logo deve transmitir {vibe}. Fundo branco.',
    inputs: [
      { label: 'Nome da Marca', placeholder: 'Ex: Postwise', name: 'brand_name', type: 'text' },
      { label: 'Indústria', placeholder: 'Ex: Tecnologia, Café', name: 'industry', type: 'text' },
      { label: 'Vibe/Sentimento', placeholder: 'Ex: Confiança, Inovação', name: 'vibe', type: 'text' }
    ]
  },
  {
    id: 'ai-portrait',
    name: 'Retrato Corporativo AI',
    description: 'Transforme descrições em fotos de perfil profissionais.',
    icon: 'User',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um retrato corporativo profissional de um(a) {profession} em um ambiente de {setting}. Vestindo {outfit}, expressão {expression}. Alta qualidade, iluminação de estúdio.',
    inputs: [
      { label: 'Profissão', placeholder: 'Ex: Executivo, Arquiteto', name: 'profession', type: 'text' },
      { label: 'Ambiente', placeholder: 'Ex: Escritório moderno, Fundo neutro', name: 'setting', type: 'text' },
      { label: 'Vestimenta', placeholder: 'Ex: Terno azul, Casual chic', name: 'outfit', type: 'text' },
      { label: 'Expressão', name: 'expression', type: 'select', options: ['Sorridente', 'Sério/Determinado', 'Amigável', 'Pensativo'] }
    ]
  },
  {
    id: 'ai-product-shot',
    name: 'Foto de Produto Publicitária',
    description: 'Gere fotos de catálogo para seus produtos.',
    icon: 'ShoppingBag',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma fotografia publicitária de alta qualidade de {product}. O produto está posicionado em {arrangement}. Fundo {background}, estilo de iluminação {lighting}.',
    inputs: [
      { label: 'Produto', placeholder: 'Ex: Um frasco de perfume de luxo', name: 'product', type: 'text' },
      { label: 'Arranjo/Cena', placeholder: 'Ex: sobre uma superfície de mármore com pétalas', name: 'arrangement', type: 'text' },
      { label: 'Fundo', placeholder: 'Ex: Minimalista branco, Natureza desfocada', name: 'background', type: 'text' },
      { label: 'Iluminação', name: 'lighting', type: 'select', options: ['Dramática', 'Suave', 'Natural', 'Colorida/Gel'] }
    ]
  },
  {
    id: 'ai-interior-design',
    name: 'Design de Interiores AI',
    description: 'Visualize a decoração de qualquer ambiente.',
    icon: 'Home',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um design de interiores para um(a) {room_type} no estilo {style}. Cores predominantes: {colors}. Inclua {details}. Renderização 8k, iluminação realista.',
    inputs: [
      { label: 'Tipo de Cômodo', placeholder: 'Ex: Sala de estar, Quarto de casal', name: 'room_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Escandinavo', 'Industrial', 'Boho', 'Moderno', 'Clássico'] },
      { label: 'Cores', placeholder: 'Ex: Tons de cinza e madeira', name: 'colors', type: 'text' },
      { label: 'Detalhes Extras', placeholder: 'Ex: Muitas plantas, Lareira de pedra', name: 'details', type: 'text' }
    ]
  },

  // --- MARKETING & SOCIAL ---
  {
    id: 'blog-post',
    name: 'Post para Blog (SEO)',
    description: 'Crie artigos completos e otimizados para SEO.',
    icon: 'FileText',
    category: 'Marketing & Social',
    prompt: 'Escreva um post de blog sobre {topic} com foco em {audience}. O tom deve ser {tone}. Inclua meta-descrição e palavras-chave.',
    inputs: [
      { label: 'Tópico do Blog', placeholder: 'Ex: O futuro da IA', name: 'topic', type: 'text' },
      { label: 'Público-alvo', placeholder: 'Ex: Estudantes de tecnologia', name: 'audience', type: 'text' },
      { label: 'Tom de voz', name: 'tone', type: 'select', options: ['Informativo', 'Casual', 'Profissional', 'Entusiasta'] }
    ]
  },
  {
    id: 'ad-copy',
    name: 'Copy para Anúncios',
    description: 'Textos persuasivos para Facebook e Google Ads.',
    icon: 'Megaphone',
    category: 'Marketing & Social',
    prompt: 'Crie 3 variações de copy para anúncios de {product} focando em {pain_point}.',
    inputs: [
      { label: 'Produto', name: 'product', type: 'text' },
      { label: 'Dor do Cliente', name: 'pain_point', type: 'text' }
    ]
  },
  {
    id: 'newsletter-gen',
    name: 'Gerador de Newsletter',
    description: 'Conteúdo semanal para seus inscritos.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Escreva uma newsletter semanal sobre as novidades de {industry}.',
    inputs: [
      { label: 'Indústria/Nicho', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'instagram-caption',
    name: 'Legenda Instagram',
    description: 'Legendas criativas e engajadoras para suas fotos.',
    icon: 'Instagram',
    category: 'Marketing & Social',
    prompt: 'Crie 3 opções de legendas para o Instagram sobre {post_desc}. Inclua hashtags relevantes.',
    inputs: [
      { label: 'Sobre o que é o post?', placeholder: 'Ex: Minha viagem para a praia', name: 'post_desc', type: 'textarea' }
    ]
  },
  {
    id: 'tiktok-script',
    name: 'Roteiro de TikTok/Reels',
    description: 'Vídeos curtos com alto potencial viral.',
    icon: 'Video',
    category: 'Marketing & Social',
    prompt: 'Crie um roteiro de 30 segundos para um vídeo viral sobre {topic}. Inclua ganchos iniciais e sugestão de áudio.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'youtube-script',
    name: 'Roteiro para YouTube',
    description: 'Estrutura completa para vídeos longos.',
    icon: 'Youtube',
    category: 'Marketing & Social',
    prompt: 'Crie um roteiro detalhado para um vídeo de YouTube sobre {topic}. Inclua introdução, 3 pontos principais e conclusão com CTA.',
    inputs: [
      { label: 'Tópico do Vídeo', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'linkedin-post',
    name: 'Post para LinkedIn',
    description: 'Conteúdo profissional para autoridade.',
    icon: 'Linkedin',
    category: 'Marketing & Social',
    prompt: 'Escreva um post para LinkedIn sobre {topic} focando em {insight}. Use um tom {tone}.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Insight Principal', name: 'insight', type: 'textarea' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Inspirador', 'Analítico', 'Provocador', 'Educativo'] }
    ]
  },
  {
    id: 'brand-voice-gen',
    name: 'Definição de Tom de Voz',
    description: 'Crie um guia de estilo para sua marca.',
    icon: 'Mic',
    category: 'Marketing & Social',
    prompt: 'Crie um guia de tom de voz para a marca {brand_name}. Ela atende {audience} e quer transmitir {values}.',
    inputs: [
      { label: 'Nome da Marca', name: 'brand_name', type: 'text' },
      { label: 'Público-alvo', name: 'audience', type: 'text' },
      { label: 'Valores da Marca', placeholder: 'Ex: Inovação, Sustentabilidade', name: 'values', type: 'text' }
    ]
  },

  // --- NEGÓCIOS & VENDAS ---
  {
    id: 'business-plan-summary',
    name: 'Resumo de Plano de Negócios',
    description: 'Estruture sua ideia de negócio rapidamente.',
    icon: 'Briefcase',
    category: 'Negócios & Vendas',
    prompt: 'Crie um sumário executivo para uma empresa de {business_type} que resolve o problema {problem}.',
    inputs: [
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' },
      { label: 'Problema Resolvido', name: 'problem', type: 'textarea' }
    ]
  },
  {
    id: 'mission-vision-values',
    name: 'Missão, Visão e Valores',
    description: 'Defina a identidade da sua empresa.',
    icon: 'Target',
    category: 'Negócios & Vendas',
    prompt: 'Gere Missão, Visão e Valores para uma empresa de {industry} focada em {focus}.',
    inputs: [
      { label: 'Indústria', name: 'industry', type: 'text' },
      { label: 'Foco Principal', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'email-cold',
    name: 'E-mail de Prospecção Fria',
    description: 'Abordagens de vendas por e-mail.',
    icon: 'Mail',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um e-mail de prospecção fria para {prospect_role} sobre {solution}. Foque no benefício {benefit}.',
    inputs: [
      { label: 'Cargo do Prospect', name: 'prospect_role', type: 'text' },
      { label: 'Sua Solução', name: 'solution', type: 'text' },
      { label: 'Principal Benefício', name: 'benefit', type: 'text' }
    ]
  },
  {
    id: 'sales-pitch',
    name: 'Elevator Pitch',
    description: 'Apresente seu negócio em 30 segundos.',
    icon: 'Zap',
    category: 'Negócios & Vendas',
    prompt: 'Crie um elevator pitch impactante para {company_name} que atende {target_audience}.',
    inputs: [
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' },
      { label: 'Público-alvo', name: 'target_audience', type: 'text' }
    ]
  },
  {
    id: 'swot-analysis',
    name: 'Análise SWOT (FOFA)',
    description: 'Identifique Forças, Oportunidades, Fraquezas e Ameaças.',
    icon: 'BarChart',
    category: 'Negócios & Vendas',
    prompt: 'Realize uma análise SWOT para uma empresa de {industry} que atua no mercado de {market}.',
    inputs: [
      { label: 'Indústria', name: 'industry', type: 'text' },
      { label: 'Mercado', name: 'market', type: 'text' }
    ]
  },
  {
    id: 'job-description',
    name: 'Descrição de Vaga de Emprego',
    description: 'Atraia os melhores talentos para sua equipe.',
    icon: 'Users',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma descrição de vaga para o cargo de {job_title} na empresa {company}. Requisitos: {requirements}. Benefícios: {benefits}.',
    inputs: [
      { label: 'Cargo', name: 'job_title', type: 'text' },
      { label: 'Empresa', name: 'company', type: 'text' },
      { label: 'Requisitos', name: 'requirements', type: 'textarea' },
      { label: 'Benefícios', name: 'benefits', type: 'text' }
    ]
  },

  // --- TECNOLOGIA & CÓDIGO ---
  {
    id: 'code-explainer',
    name: 'Explicação de Código',
    description: 'Entenda o que qualquer trecho de código faz.',
    icon: 'Code',
    category: 'Tecnologia & Código',
    prompt: 'Explique o que este código faz de forma simples: {code}',
    inputs: [
      { label: 'Cole seu código aqui', placeholder: 'Ex: function hello() { ... }', name: 'code', type: 'textarea' }
    ]
  },
  {
    id: 'sql-generator',
    name: 'Gerador de SQL',
    description: 'Crie queries complexas a partir de texto.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Escreva uma query SQL para {request} considerando as tabelas {tables}.',
    inputs: [
      { label: 'O que você quer buscar?', name: 'request', type: 'text' },
      { label: 'Tabelas envolvidas', name: 'tables', type: 'text' }
    ]
  },
  {
    id: 'readme-gen',
    name: 'Gerador de README.md',
    description: 'Documentação profissional para seu GitHub.',
    icon: 'FileCode',
    category: 'Tecnologia & Código',
    prompt: 'Crie um arquivo README.md completo para the project {project_name} que faz {description}.',
    inputs: [
      { label: 'Nome do Projeto', name: 'project_name', type: 'text' },
      { label: 'Descrição', name: 'description', type: 'textarea' }
    ]
  },
  {
    id: 'regex-gen',
    name: 'Gerador de Regex',
    description: 'Crie expressões regulares sem dor de cabeça.',
    icon: 'Search',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma expressão regular (Regex) para {requirement}. Explique como ela funciona.',
    inputs: [
      { label: 'O que a Regex deve validar?', placeholder: 'Ex: Validar e-mail, extrair números de uma string', name: 'requirement', type: 'text' }
    ]
  },
  {
    id: 'unit-test-gen',
    name: 'Gerador de Testes Unitários',
    description: 'Crie testes para suas funções automaticamente.',
    icon: 'CheckSquare',
    category: 'Tecnologia & Código',
    prompt: 'Escreva testes unitários usando {framework} para o seguinte código: {code}',
    inputs: [
      { label: 'Framework', name: 'framework', type: 'select', options: ['Jest', 'Vitest', 'PyTest', 'Mocha'] },
      { label: 'Código', name: 'code', type: 'textarea' }
    ]
  },
  {
    id: 'api-doc-gen',
    name: 'Documentador de API',
    description: 'Gere documentação clara para seus endpoints.',
    icon: 'Globe',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma documentação técnica para o endpoint {endpoint} ({method}). Parâmetros: {params}. Resposta esperada: {response}.',
    inputs: [
      { label: 'Endpoint', placeholder: 'Ex: /api/users', name: 'endpoint', type: 'text' },
      { label: 'Método', name: 'method', type: 'select', options: ['GET', 'POST', 'PUT', 'DELETE'] },
      { label: 'Parâmetros', name: 'params', type: 'text' },
      { label: 'Resposta', name: 'response', type: 'text' }
    ]
  },

  // --- CRIATIVO & PESSOAL ---
  {
    id: 'universal-gen',
    name: 'Gerador Universal (Qualquer Tarefa)',
    description: 'Peça qualquer coisa para a IA criar.',
    icon: 'Sparkles',
    category: 'Criativo & Pessoal',
    prompt: '{instruction}',
    inputs: [
      { label: 'O que você quer que eu faça?', placeholder: 'Ex: Escreva um poema sobre o mar azul...', name: 'instruction', type: 'textarea' }
    ]
  },
  {
    id: 'travel-itinerary',
    name: 'Roteiro de Viagem',
    description: 'Planeje sua próxima aventura dia a dia.',
    icon: 'Map',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um roteiro de viagem de {days} dias para {destination} focado em {interests}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Interesses', placeholder: 'Ex: Gastronomia, Museus', name: 'interests', type: 'text' }
    ]
  },
  {
    id: 'lesson-plan',
    name: 'Plano de Aula',
    description: 'Estrutura completa para professores.',
    icon: 'GraduationCap',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de aula sobre {subject} para alunos de {grade}. Inclua objetivos e atividades.',
    inputs: [
      { label: 'Matéria', name: 'subject', type: 'text' },
      { label: 'Série/Ano', name: 'grade', type: 'text' }
    ]
  },
  {
    id: 'recipe-gen',
    name: 'Gerador de Receitas AI',
    description: 'Crie pratos deliciosos com o que você tem.',
    icon: 'Utensils',
    category: 'Criativo & Pessoal',
    prompt: 'Crie uma receita de {dish_type} usando os ingredientes {ingredients}. Considere restrições {restrictions}.',
    inputs: [
      { label: 'Tipo de Prato', placeholder: 'Ex: Jantar rápido, Sobremesa', name: 'dish_type', type: 'text' },
      { label: 'Ingredientes disponíveis', name: 'ingredients', type: 'textarea' },
      { label: 'Restrições Alimentares', placeholder: 'Ex: Vegano, Sem glúten', name: 'restrictions', type: 'text' }
    ]
  },
  {
    id: 'gift-ideas',
    name: 'Ideias de Presentes',
    description: 'Encontre o presente perfeito para qualquer pessoa.',
    icon: 'Gift',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 5 ideias de presentes para {person} que gosta de {interests}. O orçamento é {budget}.',
    inputs: [
      { label: 'Para quem?', placeholder: 'Ex: Minha mãe, Meu melhor amigo', name: 'person', type: 'text' },
      { label: 'Interesses dela', name: 'interests', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'personal-workout',
    name: 'Treino Personalizado',
    description: 'Sua rotina de exercícios sob medida.',
    icon: 'Dumbbell',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de treino semanal para {goal}. Nível: {level}. Equipamentos disponíveis: {equipment}.',
    inputs: [
      { label: 'Objetivo', placeholder: 'Ex: Perda de peso, Ganho de massa', name: 'goal', type: 'text' },
      { label: 'Nível', name: 'level', type: 'select', options: ['Iniciante', 'Intermediário', 'Avançado'] },
      { label: 'Equipamentos', placeholder: 'Ex: Halteres, Apenas peso do corpo', name: 'equipment', type: 'text' }
    ]
  },
  // --- NOVAS FUNCIONALIDADES ---
  {
    id: 'ai-architecture',
    name: 'Arquitetura AI (Exterior)',
    description: 'Visualize projetos arquitetônicos externos.',
    icon: 'Building',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um projeto arquitetônico moderno de um(a) {building_type} em um ambiente {setting}. Estilo {style}, materiais {materials}. Renderização fotorrealista, iluminação {lighting}.',
    inputs: [
      { label: 'Tipo de Edificação', placeholder: 'Ex: Casa de luxo, Prédio comercial', name: 'building_type', type: 'text' },
      { label: 'Ambiente', placeholder: 'Ex: Beira-mar, Montanha, Urbano', name: 'setting', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Minimalista', 'Brutalista', 'Contemporâneo', 'Clássico', 'Futurista'] },
      { label: 'Materiais', placeholder: 'Ex: Vidro e concreto, Madeira e pedra', name: 'materials', type: 'text' },
      { label: 'Iluminação', name: 'lighting', type: 'select', options: ['Luz do dia', 'Crepúsculo', 'Nublado', 'Noturna'] }
    ]
  },
  {
    id: 'ai-fashion-design',
    name: 'Design de Moda AI',
    description: 'Crie conceitos de roupas e acessórios.',
    icon: 'Shirt',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um design de moda de {garment_type} para {target}. Estilo {style}, tecido {fabric}, cores {colors}. Detalhes: {details}.',
    inputs: [
      { label: 'Peça de Roupa', placeholder: 'Ex: Vestido de gala, Jaqueta techwear', name: 'garment_type', type: 'text' },
      { label: 'Público', placeholder: 'Ex: Feminino, Masculino, Unissex', name: 'target', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Avant-garde', 'Streetwear', 'Alta Costura', 'Minimalista', 'Vintage'] },
      { label: 'Tecido/Textura', placeholder: 'Ex: Seda, Couro, Algodão orgânico', name: 'fabric', type: 'text' },
      { label: 'Cores', placeholder: 'Ex: Tons terra, Neon, Monocromático', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'pinterest-pin',
    name: 'Descrição para Pinterest',
    description: 'Crie títulos e descrições otimizadas para Pins.',
    icon: 'Pin',
    category: 'Marketing & Social',
    prompt: 'Crie um título atraente e uma descrição otimizada para SEO para um Pin sobre {topic}. Inclua palavras-chave e hashtags.',
    inputs: [
      { label: 'Tópico do Pin', placeholder: 'Ex: Decoração de sala pequena', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'facebook-post',
    name: 'Post para Facebook',
    description: 'Conteúdo engajador para grupos e páginas.',
    icon: 'Facebook',
    category: 'Marketing & Social',
    prompt: 'Escreva um post para Facebook sobre {topic} focado em gerar {goal}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Objetivo', name: 'goal', type: 'select', options: ['Engajamento/Comentários', 'Compartilhamentos', 'Vendas', 'Inscrições'] },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Amigável', 'Urgente', 'Informativo', 'Humorístico'] }
    ]
  },
  {
    id: 'customer-persona',
    name: 'Gerador de Persona',
    description: 'Defina seu cliente ideal detalhadamente.',
    icon: 'UserCircle',
    category: 'Negócios & Vendas',
    prompt: 'Crie um perfil detalhado de persona para um negócio de {business_type}. Inclua nome fictício, idade, profissão, dores, desejos e hábitos de consumo.',
    inputs: [
      { label: 'Tipo de Negócio', placeholder: 'Ex: Loja de roupas sustentáveis', name: 'business_type', type: 'text' }
    ]
  },
  {
    id: 'press-release',
    name: 'Press Release (Nota à Imprensa)',
    description: 'Comunique novidades para a mídia.',
    icon: 'Newspaper',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um press release profissional sobre {news_topic}. Inclua título impactante, lide, corpo do texto e sobre a empresa {company_name}.',
    inputs: [
      { label: 'Tópico da Novidade', placeholder: 'Ex: Lançamento de novo produto', name: 'news_topic', type: 'textarea' },
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' }
    ]
  },
  {
    id: 'code-refactor',
    name: 'Refatorador de Código',
    description: 'Melhore a qualidade e legibilidade do seu código.',
    icon: 'RefreshCw',
    category: 'Tecnologia & Código',
    prompt: 'Refatore o seguinte código para torná-lo mais limpo, eficiente e seguindo as melhores práticas de {language}: {code}',
    inputs: [
      { label: 'Linguagem', name: 'language', type: 'text' },
      { label: 'Código', name: 'code', type: 'textarea' }
    ]
  },
  {
    id: 'shell-script-gen',
    name: 'Gerador de Shell Script',
    description: 'Automatize tarefas no terminal.',
    icon: 'Terminal',
    category: 'Tecnologia & Código',
    prompt: 'Crie um script {shell_type} para realizar a seguinte tarefa: {task}. Inclua comentários explicativos.',
    inputs: [
      { label: 'Tipo de Shell', name: 'shell_type', type: 'select', options: ['Bash', 'Zsh', 'PowerShell', 'Python Script'] },
      { label: 'Tarefa', placeholder: 'Ex: Backup de uma pasta e envio para S3', name: 'task', type: 'textarea' }
    ]
  },
  {
    id: 'song-lyrics',
    name: 'Gerador de Letras de Música',
    description: 'Crie composições em qualquer gênero.',
    icon: 'Music',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva a letra de uma música sobre {theme} no estilo {genre}. Inclua estrutura de verso, refrão e ponte.',
    inputs: [
      { label: 'Tema', placeholder: 'Ex: Um amor perdido, Superação', name: 'theme', type: 'text' },
      { label: 'Gênero Musical', name: 'genre', type: 'select', options: ['Pop', 'Rock', 'Sertanejo', 'Rap/Trap', 'MPB', 'Indie'] }
    ]
  },
  {
    id: 'meditation-script',
    name: 'Roteiro de Meditação',
    description: 'Crie meditações guiadas personalizadas.',
    icon: 'Wind',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um roteiro de meditação guiada de {duration} minutos focado em {focus}. O tom deve ser calmo e acolhedor.',
    inputs: [
      { label: 'Foco da Meditação', placeholder: 'Ex: Ansiedade, Foco no trabalho, Gratidão', name: 'focus', type: 'text' },
      { label: 'Duração (Minutos)', name: 'duration', type: 'text' }
    ]
  },
  {
    id: 'podcast-notes',
    name: 'Show Notes de Podcast',
    description: 'Resumos e tópicos para seus episódios.',
    icon: 'Mic2',
    category: 'Marketing & Social',
    prompt: 'Crie show notes detalhadas para um episódio de podcast sobre {topic}. Inclua resumo, tópicos principais, recursos mencionados e CTA.',
    inputs: [
      { label: 'Tópico do Episódio', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'gmb-update',
    name: 'Atualização Google Meu Negócio',
    description: 'Mantenha seu perfil comercial atualizado.',
    icon: 'Store',
    category: 'Marketing & Social',
    prompt: 'Escreva uma atualização para o Google Meu Negócio sobre {update_topic}. O tom deve ser profissional e convidativo.',
    inputs: [
      { label: 'O que há de novo?', placeholder: 'Ex: Promoção de fim de semana, Novo horário de funcionamento', name: 'update_topic', type: 'textarea' }
    ]
  },
  {
    id: 'competitive-analysis',
    name: 'Análise de Concorrência',
    description: 'Compare seu negócio com os principais rivais.',
    icon: 'SearchCode',
    category: 'Negócios & Vendas',
    prompt: 'Realize uma análise competitiva básica para {my_company} contra {competitors} no setor de {industry}.',
    inputs: [
      { label: 'Minha Empresa', name: 'my_company', type: 'text' },
      { label: 'Concorrentes', placeholder: 'Ex: Empresa A, Empresa B', name: 'competitors', type: 'text' },
      { label: 'Setor', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'legal-draft',
    name: 'Esboço de Termos/Privacidade',
    description: 'Crie rascunhos básicos de documentos legais.',
    icon: 'ShieldCheck',
    category: 'Negócios & Vendas',
    prompt: 'Crie um rascunho básico de {doc_type} para o site {site_url} que coleta {data_collected}. Aviso: Este é apenas um rascunho e deve ser revisado por um advogado.',
    inputs: [
      { label: 'Tipo de Documento', name: 'doc_type', type: 'select', options: ['Termos de Uso', 'Política de Privacidade', 'Política de Cookies'] },
      { label: 'URL do Site', name: 'site_url', type: 'text' },
      { label: 'Dados Coletados', placeholder: 'Ex: E-mail, Nome, Dados de navegação', name: 'data_collected', type: 'text' }
    ]
  },
  {
    id: 'bug-fixer',
    name: 'Corretor de Bugs AI',
    description: 'Identifique e corrija erros no seu código.',
    icon: 'Bug',
    category: 'Tecnologia & Código',
    prompt: 'Identifique o erro no seguinte código e forneça a correção: {code}. Descrição do erro: {error_desc}',
    inputs: [
      { label: 'Código com Bug', name: 'code', type: 'textarea' },
      { label: 'Descrição do Erro (Opcional)', name: 'error_desc', type: 'text' }
    ]
  },
  {
    id: 'doc-gen',
    name: 'Gerador de Documentação',
    description: 'Gere JSDoc, Docstrings ou comentários técnicos.',
    icon: 'FileJson',
    category: 'Tecnologia & Código',
    prompt: 'Gere documentação técnica (JSDoc/Docstring) para o seguinte código: {code}. Use o estilo {style}.',
    inputs: [
      { label: 'Código', name: 'code', type: 'textarea' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['JSDoc (JS/TS)', 'Docstring (Python)', 'Doxygen (C++/C#)', 'Comentários Simples'] }
    ]
  },
  {
    id: 'short-story',
    name: 'Gerador de Contos',
    description: 'Crie histórias curtas e envolventes.',
    icon: 'Book',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um conto de ficção sobre {theme} no gênero {genre}. A história deve ter um tom {tone}.',
    inputs: [
      { label: 'Tema', placeholder: 'Ex: Uma viagem no tempo acidental', name: 'theme', type: 'text' },
      { label: 'Gênero', name: 'genre', type: 'select', options: ['Ficção Científica', 'Fantasia', 'Mistério', 'Romance', 'Terror'] },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Sombrio', 'Esperançoso', 'Nostálgico', 'Cômico'] }
    ]
  },
  {
    id: 'personal-bio',
    name: 'Gerador de Bio Pessoal',
    description: 'Crie biografias para redes sociais ou portfólios.',
    icon: 'UserPlus',
    category: 'Criativo & Pessoal',
    prompt: 'Crie uma biografia curta e impactante para {name}, que é {profession} e tem como destaques {highlights}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Nome', name: 'name', type: 'text' },
      { label: 'Profissão/Ocupação', name: 'profession', type: 'text' },
      { label: 'Destaques/Conquistas', placeholder: 'Ex: 10 anos de experiência, Amante de viagens', name: 'highlights', type: 'text' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Profissional', 'Criativo', 'Minimalista', 'Engraçado'] }
    ]
  },
  {
    id: 'game-asset-gen',
    name: 'Gerador de Assets para Jogos',
    description: 'Crie sprites, itens e texturas para seus games.',
    icon: 'Gamepad2',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um asset de jogo do tipo {asset_type} no estilo {style}. Visão {view}, fundo transparente. Detalhes: {details}.',
    inputs: [
      { label: 'Tipo de Asset', placeholder: 'Ex: Espada mágica, Poção de vida, Personagem pixelado', name: 'asset_type', type: 'text' },
      { label: 'Estilo Visual', name: 'style', type: 'select', options: ['Pixel Art', 'Low Poly', 'Hand-painted', 'Realista', 'Vetor'] },
      { label: 'Visão/Ângulo', name: 'view', type: 'select', options: ['Isométrica', 'Lateral (Side-scroller)', 'Top-down', 'Frontal'] },
      { label: 'Detalhes Extras', placeholder: 'Ex: Efeito de brilho azul, Desgastado', name: 'details', type: 'text' }
    ]
  },
  {
    id: 'ai-app-icon',
    name: 'Gerador de Ícones de App',
    description: 'Crie ícones memoráveis para seu aplicativo.',
    icon: 'AppWindow',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um ícone de aplicativo para {app_type}. Estilo {style}, cores {colors}. O ícone deve representar {concept}. Fundo {background}.',
    inputs: [
      { label: 'Tipo de App', placeholder: 'Ex: App de finanças, Jogo de quebra-cabeça', name: 'app_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Flat Design', '3D/Skeuomorphic', 'Minimalista', 'Gradiente', 'Ilustrado'] },
      { label: 'Cores', name: 'colors', type: 'text' },
      { label: 'Conceito/Símbolo', placeholder: 'Ex: Um foguete, Uma moeda, Um coração', name: 'concept', type: 'text' }
    ]
  },
  {
    id: 'ai-ui-mockup',
    name: 'Mockup de Interface (UI)',
    description: 'Visualize o design de telas do seu app.',
    icon: 'LayoutTemplate',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um mockup de interface de usuário (UI) para uma tela de {screen_type} de um app de {app_niche}. Estilo {style}, paleta {palette}. Alta fidelidade, design moderno.',
    inputs: [
      { label: 'Tipo de Tela', placeholder: 'Ex: Dashboard, Login, Perfil', name: 'screen_type', type: 'text' },
      { label: 'Nicho do App', placeholder: 'Ex: E-commerce, Saúde, Educação', name: 'app_niche', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Clean/Moderno', 'Dark Mode', 'Glassmorphism', 'Neumorphism', 'Minimalista'] },
      { label: 'Paleta de Cores', name: 'palette', type: 'text' }
    ]
  },
  {
    id: 'reddit-post-gen',
    name: 'Post para Reddit',
    description: 'Crie posts que geram discussões em subreddits.',
    icon: 'Share2',
    category: 'Marketing & Social',
    prompt: 'Escreva um post para o subreddit {subreddit} sobre {topic}. O objetivo é {goal}. O tom deve ser autêntico e adequado à comunidade.',
    inputs: [
      { label: 'Subreddit', placeholder: 'Ex: r/technology, r/entrepreneur', name: 'subreddit', type: 'text' },
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Objetivo', name: 'goal', type: 'select', options: ['Pedir feedback', 'Compartilhar história', 'Gerar debate', 'Promover algo (sutil)'] }
    ]
  },
  {
    id: 'quora-answer-gen',
    name: 'Resposta para Quora',
    description: 'Respostas detalhadas para ganhar autoridade.',
    icon: 'MessageCircle',
    category: 'Marketing & Social',
    prompt: 'Escreva uma resposta detalhada e útil para a pergunta do Quora: "{question}". Use um tom {tone} e inclua {details}.',
    inputs: [
      { label: 'Pergunta do Quora', name: 'question', type: 'textarea' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Especialista', 'Amigável', 'Analítico', 'Storytelling'] },
      { label: 'Detalhes a incluir', placeholder: 'Ex: Dados estatísticos, Minha experiência pessoal', name: 'details', type: 'text' }
    ]
  },
  {
    id: 'pitch-deck-outline',
    name: 'Estrutura de Pitch Deck',
    description: 'Roteiro de slides para investidores.',
    icon: 'Presentation',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma estrutura de 10-12 slides para um pitch deck da startup {startup_name}, que atua no mercado de {market}. O foco deve ser {focus}.',
    inputs: [
      { label: 'Nome da Startup', name: 'startup_name', type: 'text' },
      { label: 'Mercado/Setor', name: 'market', type: 'text' },
      { label: 'Foco Principal', name: 'focus', type: 'select', options: ['Crescimento rápido', 'Inovação tecnológica', 'Impacto social', 'Rentabilidade'] }
    ]
  },
  {
    id: 'financial-summary-gen',
    name: 'Resumo Financeiro AI',
    description: 'Analise e resuma dados financeiros.',
    icon: 'Calculator',
    category: 'Negócios & Vendas',
    prompt: 'Crie um resumo executivo financeiro baseado nos seguintes dados: {financial_data}. Destaque {highlights}.',
    inputs: [
      { label: 'Dados Financeiros (Texto)', placeholder: 'Ex: Receita: 100k, Custos: 60k...', name: 'financial_data', type: 'textarea' },
      { label: 'Destaques desejados', placeholder: 'Ex: Margem de lucro, ROI, Projeção', name: 'highlights', type: 'text' }
    ]
  },
  {
    id: 'dockerfile-gen',
    name: 'Gerador de Dockerfile',
    description: 'Crie arquivos de configuração Docker.',
    icon: 'Box',
    category: 'Tecnologia & Código',
    prompt: 'Crie um Dockerfile otimizado para uma aplicação {app_type} usando {base_image}. Requisitos: {requirements}.',
    inputs: [
      { label: 'Tipo de Aplicação', placeholder: 'Ex: Node.js Express, Python Flask', name: 'app_type', type: 'text' },
      { label: 'Imagem Base', placeholder: 'Ex: node:18-alpine, python:3.9-slim', name: 'base_image', type: 'text' },
      { label: 'Requisitos/Comandos', placeholder: 'Ex: Instalar ffmpeg, Expor porta 8080', name: 'requirements', type: 'textarea' }
    ]
  },
  {
    id: 'git-commit-gen',
    name: 'Gerador de Mensagem Git',
    description: 'Mensagens de commit seguindo padrões.',
    icon: 'GitBranch',
    category: 'Tecnologia & Código',
    prompt: 'Escreva uma mensagem de commit profissional seguindo o padrão Conventional Commits para as seguintes mudanças: {changes}.',
    inputs: [
      { label: 'O que foi alterado?', placeholder: 'Ex: Corrigido erro de login, Adicionado botão de logout', name: 'changes', type: 'textarea' }
    ]
  },
  {
    id: 'dream-interpreter',
    name: 'Intérprete de Sonhos AI',
    description: 'Descubra possíveis significados para seus sonhos.',
    icon: 'Moon',
    category: 'Criativo & Pessoal',
    prompt: 'Analise o seguinte sonho e forneça uma interpretação psicológica e simbólica: {dream_desc}.',
    inputs: [
      { label: 'Descreva seu sonho', name: 'dream_desc', type: 'textarea' }
    ]
  },
  {
    id: 'movie-rec-gen',
    name: 'Recomendador de Filmes',
    description: 'Sugestões baseadas no seu gosto.',
    icon: 'Clapperboard',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 5 filmes para alguém que gosta de {movies} e está procurando algo com a vibe {vibe}.',
    inputs: [
      { label: 'Filmes que você gosta', placeholder: 'Ex: Inception, Matrix', name: 'movies', type: 'text' },
      { label: 'Vibe desejada', placeholder: 'Ex: Suspense psicológico, Comédia leve', name: 'vibe', type: 'text' }
    ]
  },
  {
    id: 'ai-3d-character',
    name: 'Personagem 3D AI',
    description: 'Crie personagens 3D estilizados para animação.',
    icon: 'Smile',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um personagem 3D estilizado de um(a) {character_type}. Estilo {style}, renderização {render_engine}. Detalhes: {details}. Fundo neutro.',
    inputs: [
      { label: 'Tipo de Personagem', placeholder: 'Ex: Robô amigável, Guerreiro viking', name: 'character_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Pixar/Disney', 'Low Poly', 'Realista', 'Cartoon', 'Claymation'] },
      { label: 'Motor de Renderização', name: 'render_engine', type: 'select', options: ['Octane Render', 'Unreal Engine 5', 'Blender Cycles', 'Ray Tracing'] },
      { label: 'Detalhes', placeholder: 'Ex: Olhos grandes, Armadura brilhante', name: 'details', type: 'text' }
    ]
  },
  {
    id: 'ai-food-photo',
    name: 'Fotografia de Comida AI',
    description: 'Imagens gastronômicas de dar água na boca.',
    icon: 'Pizza',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma fotografia profissional de {food_item}. Estilo {style}, iluminação {lighting}. O prato está em {setting}. Alta resolução, foco seletivo.',
    inputs: [
      { label: 'Prato/Comida', placeholder: 'Ex: Hambúrguer artesanal suculento', name: 'food_item', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Rústico', 'Minimalista', 'Fine Dining', 'Street Food'] },
      { label: 'Iluminação', name: 'lighting', type: 'select', options: ['Natural', 'Dramática', 'Suave', 'Neon'] },
      { label: 'Cenário', placeholder: 'Ex: Mesa de madeira, Prato de cerâmica preta', name: 'setting', type: 'text' }
    ]
  },
  {
    id: 'ai-tattoo-design',
    name: 'Design de Tatuagem AI',
    description: 'Crie artes exclusivas para sua próxima tattoo.',
    icon: 'PenTool',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um design de tatuagem de {subject} no estilo {style}. Cores: {colors}. Fundo branco, traços {linework}.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Uma fênix renascendo', name: 'subject', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Blackwork', 'Old School', 'Realismo', 'Geométrico', 'Aquarela', 'Minimalista'] },
      { label: 'Cores', placeholder: 'Ex: Apenas preto, Tons de azul e roxo', name: 'colors', type: 'text' },
      { label: 'Traçado', name: 'linework', type: 'select', options: ['Fino e delicado', 'Grosso e marcante', 'Sombreado suave'] }
    ]
  },
  {
    id: 'twitter-thread-gen',
    name: 'Thread para Twitter (X)',
    description: 'Transforme ideias em sequências virais.',
    icon: 'List',
    category: 'Marketing & Social',
    prompt: 'Crie uma thread de 5-7 tweets sobre {topic}. O primeiro tweet deve ser um gancho irresistível. O tom deve ser {tone}.',
    inputs: [
      { label: 'Tópico da Thread', name: 'topic', type: 'text' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Informativo', 'Polêmico', 'Inspirador', 'Humorístico'] }
    ]
  },
  {
    id: 'email-subject-gen',
    name: 'Assuntos de E-mail (Open Rate)',
    description: 'Títulos que garantem cliques e aberturas.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Gere 10 opções de assuntos de e-mail para uma campanha sobre {campaign_topic}. O objetivo é {goal}. Use gatilhos de {trigger}.',
    inputs: [
      { label: 'Tópico da Campanha', name: 'campaign_topic', type: 'text' },
      { label: 'Objetivo', name: 'goal', type: 'select', options: ['Vendas', 'Inscrição em Webinar', 'Leitura de Blog', 'Reengajamento'] },
      { label: 'Gatilho Mental', name: 'trigger', type: 'select', options: ['Urgência', 'Curiosidade', 'Benefício Direto', 'Escassez'] }
    ]
  },
  {
    id: 'pricing-strategy',
    name: 'Estratégia de Preços',
    description: 'Defina o valor ideal para seu produto ou serviço.',
    icon: 'Coins',
    category: 'Negócios & Vendas',
    prompt: 'Sugira uma estratégia de precificação para {product_name} no mercado de {market}. O custo de produção é {cost} e o público é {audience}.',
    inputs: [
      { label: 'Nome do Produto', name: 'product_name', type: 'text' },
      { label: 'Mercado', name: 'market', type: 'text' },
      { label: 'Custo de Produção', name: 'cost', type: 'text' },
      { label: 'Público-alvo', name: 'audience', type: 'text' }
    ]
  },
  {
    id: 'sales-script-gen',
    name: 'Roteiro de Vendas (Call)',
    description: 'Script para chamadas de vendas de alta conversão.',
    icon: 'Mic',
    category: 'Negócios & Vendas',
    prompt: 'Crie um roteiro de vendas para uma call com {prospect_type} sobre o produto {product}. Inclua quebra de objeções sobre {objection}.',
    inputs: [
      { label: 'Tipo de Prospect', placeholder: 'Ex: Dono de agência, Gerente de RH', name: 'prospect_type', type: 'text' },
      { label: 'Produto/Serviço', name: 'product', type: 'text' },
      { label: 'Objeção Comum', placeholder: 'Ex: Preço alto, Falta de tempo', name: 'objection', type: 'text' }
    ]
  },
  {
    id: 'cron-job-gen',
    name: 'Gerador de Cron Job',
    description: 'Agende tarefas no servidor sem erros.',
    icon: 'Clock',
    category: 'Tecnologia & Código',
    prompt: 'Gere a expressão cron para {schedule} e explique o que ela faz. Também forneça um exemplo de comando para {task}.',
    inputs: [
      { label: 'Frequência desejada', placeholder: 'Ex: Todo dia às 3 da manhã, A cada 15 minutos', name: 'schedule', type: 'text' },
      { label: 'Tarefa/Comando', placeholder: 'Ex: Rodar script de backup', name: 'task', type: 'text' }
    ]
  },
  {
    id: 'css-animation-gen',
    name: 'Gerador de Animação CSS',
    description: 'Crie efeitos visuais incríveis com código.',
    icon: 'Play',
    category: 'Tecnologia & Código',
    prompt: 'Crie o código CSS (@keyframes) para uma animação de {animation_type}. O efeito deve ser {vibe}.',
    inputs: [
      { label: 'Tipo de Animação', placeholder: 'Ex: Botão pulsante, Texto surgindo', name: 'animation_type', type: 'text' },
      { label: 'Vibe/Estilo', name: 'vibe', type: 'select', options: ['Suave', 'Energética', 'Elástica', 'Minimalista'] }
    ]
  },
  {
    id: 'poem-gen',
    name: 'Gerador de Poemas',
    description: 'Transforme sentimentos em versos.',
    icon: 'Feather',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um poema sobre {theme} no estilo de {author_style}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Tema', name: 'theme', type: 'text' },
      { label: 'Estilo de Autor/Época', placeholder: 'Ex: Fernando Pessoa, Romantismo', name: 'author_style', type: 'text' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Melancólico', 'Apaixonado', 'Reflexivo', 'Alegre'] }
    ]
  },
  {
    id: 'trivia-quiz-gen',
    name: 'Gerador de Quiz/Trivia',
    description: 'Crie perguntas e respostas para testes.',
    icon: 'HelpCircle',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um quiz de 5 perguntas sobre {topic} com nível de dificuldade {difficulty}. Inclua as respostas corretas.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Dificuldade', name: 'difficulty', type: 'select', options: ['Fácil', 'Médio', 'Difícil', 'Expert'] }
    ]
  },
  {
    id: 'ai-landscape-gen',
    name: 'Natureza & Paisagem AI',
    description: 'Crie cenários naturais deslumbrantes.',
    icon: 'Mountain',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma paisagem cinematográfica de {landscape_type}. Estilo {style}, clima {weather}, iluminação {lighting}. Alta resolução, 8k, detalhado.',
    inputs: [
      { label: 'Tipo de Paisagem', placeholder: 'Ex: Montanhas nevadas, Floresta tropical, Deserto ao pôr do sol', name: 'landscape_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Fotorealista', 'Pintura a óleo', 'Fantasia', 'Minimalista', 'Cyberpunk'] },
      { label: 'Clima', name: 'weather', type: 'select', options: ['Ensolarado', 'Nublado', 'Tempestuoso', 'Nevoeiro'] },
      { label: 'Iluminação', name: 'lighting', type: 'select', options: ['Golden Hour', 'Luz do dia', 'Noturno', 'Aurora Boreal'] }
    ]
  },
  {
    id: 'ai-anime-gen',
    name: 'Personagem Anime AI',
    description: 'Crie personagens no estilo de animação japonesa.',
    icon: 'Smile',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um personagem de anime {gender} com {hair_color} cabelo e {eye_color} olhos. Vestindo {outfit}. Estilo {anime_style}, fundo {background}.',
    inputs: [
      { label: 'Gênero', name: 'gender', type: 'select', options: ['Masculino', 'Feminino', 'Andrógino'] },
      { label: 'Cor do Cabelo', name: 'hair_color', type: 'text' },
      { label: 'Cor dos Olhos', name: 'eye_color', type: 'text' },
      { label: 'Roupa/Traje', name: 'outfit', type: 'text' },
      { label: 'Estilo de Anime', name: 'anime_style', type: 'select', options: ['Studio Ghibli', 'Shonen Moderno', 'Cyberpunk Edge', '90s Retro'] }
    ]
  },
  {
    id: 'google-ads-gen',
    name: 'Copy para Google Ads',
    description: 'Anúncios de pesquisa que convertem.',
    icon: 'Search',
    category: 'Marketing & Social',
    prompt: 'Gere 3 variações de anúncios para Google Search (Títulos e Descrições) para {product}. O foco é {focus}. Use a palavra-chave {keyword}.',
    inputs: [
      { label: 'Produto/Serviço', name: 'product', type: 'text' },
      { label: 'Foco do Anúncio', name: 'focus', type: 'select', options: ['Venda Direta', 'Geração de Leads', 'Brand Awareness'] },
      { label: 'Palavra-chave Principal', name: 'keyword', type: 'text' }
    ]
  },
  {
    id: 'influencer-outreach-gen',
    name: 'Abordagem de Influenciadores',
    description: 'Scripts para parcerias de sucesso.',
    icon: 'Users',
    category: 'Marketing & Social',
    prompt: 'Escreva uma mensagem de abordagem para um influenciador do nicho de {niche}. Proposta: {proposal}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Nicho do Influenciador', name: 'niche', type: 'text' },
      { label: 'Proposta de Parceria', placeholder: 'Ex: Envio de produto para review, Publipost', name: 'proposal', type: 'text' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Profissional', 'Descontraído', 'Entusiasta'] }
    ]
  },
  {
    id: 'business-name-gen',
    name: 'Gerador de Nomes de Negócios',
    description: 'Encontre o nome perfeito para sua marca.',
    icon: 'Lightbulb',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 15 nomes criativos e memoráveis para uma empresa de {industry}. A vibe da marca é {vibe}. Os nomes devem ser {name_style}.',
    inputs: [
      { label: 'Ramo/Indústria', name: 'industry', type: 'text' },
      { label: 'Vibe da Marca', placeholder: 'Ex: Tecnológica, Ecológica, Luxuosa', name: 'vibe', type: 'text' },
      { label: 'Estilo dos Nomes', name: 'name_style', type: 'select', options: ['Moderno/Curto', 'Clássico/Elegante', 'Abstrato', 'Composto'] }
    ]
  },
  {
    id: 'slogan-gen',
    name: 'Gerador de Slogans',
    description: 'Frases de impacto para sua marca.',
    icon: 'Type',
    category: 'Negócios & Vendas',
    prompt: 'Crie 10 slogans impactantes para {brand_name}, uma empresa de {industry}. O objetivo é transmitir {message}.',
    inputs: [
      { label: 'Nome da Marca', name: 'brand_name', type: 'text' },
      { label: 'Indústria', name: 'industry', type: 'text' },
      { label: 'Mensagem Principal', placeholder: 'Ex: Confiança, Inovação, Rapidez', name: 'message', type: 'text' }
    ]
  },
  {
    id: 'python-script-gen',
    name: 'Gerador de Script Python',
    description: 'Automatize tarefas com Python rapidamente.',
    icon: 'Terminal',
    category: 'Tecnologia & Código',
    prompt: 'Escreva um script Python completo e comentado para {task}. Use as bibliotecas {libraries}.',
    inputs: [
      { label: 'Tarefa do Script', placeholder: 'Ex: Web scraping de notícias, Limpeza de dados CSV', name: 'task', type: 'text' },
      { label: 'Bibliotecas Necessárias', placeholder: 'Ex: pandas, requests, BeautifulSoup', name: 'libraries', type: 'text' }
    ]
  },
  {
    id: 'react-component-gen',
    name: 'Gerador de Componente React',
    description: 'Crie componentes UI modernos com Tailwind.',
    icon: 'Code',
    category: 'Tecnologia & Código',
    prompt: 'Crie um componente React funcional usando Tailwind CSS para {component_name}. O componente deve ser {style}. Inclua props para {props}.',
    inputs: [
      { label: 'Nome do Componente', placeholder: 'Ex: Card de Produto, Navbar Responsiva', name: 'component_name', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Glassmorphism', 'Neumorphism', 'Minimalista', 'Moderno'] },
      { label: 'Props/Funcionalidades', placeholder: 'Ex: título, imagem, preço, botão de clique', name: 'props', type: 'text' }
    ]
  },
  {
    id: 'daily-affirmations-gen',
    name: 'Afirmações Diárias',
    description: 'Comece o dia com positividade.',
    icon: 'Sun',
    category: 'Criativo & Pessoal',
    prompt: 'Gere 5 afirmações positivas diárias focadas em {focus}. O objetivo é {goal}.',
    inputs: [
      { label: 'Foco das Afirmações', placeholder: 'Ex: Autoconfiança, Prosperidade, Saúde Mental', name: 'focus', type: 'text' },
      { label: 'Objetivo', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'joke-gen',
    name: 'Gerador de Piadas',
    description: 'Um pouco de humor para o seu dia.',
    icon: 'Laugh',
    category: 'Criativo & Pessoal',
    prompt: 'Conte 3 piadas engraçadas sobre {topic}. O estilo deve ser {style}.',
    inputs: [
      { label: 'Tópico', placeholder: 'Ex: Programação, Escritório, Animais', name: 'topic', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Tiozão (Dad Jokes)', 'Sarcástico', 'Inteligente', 'Inocente'] }
    ]
  },
  {
    id: 'ai-car-design',
    name: 'Design de Carros AI',
    description: 'Conceitos automotivos futuristas.',
    icon: 'Car',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um carro {car_type} futurista no estilo {style}. Cor {color}, cenário {setting}. Renderização fotorealista, 8k.',
    inputs: [
      { label: 'Tipo de Carro', placeholder: 'Ex: Superesportivo, SUV Elétrico, Carro voador', name: 'car_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Cyberpunk', 'Minimalista', 'Retrô-futurista', 'Orgânico'] },
      { label: 'Cor Principal', name: 'color', type: 'text' },
      { label: 'Cenário', placeholder: 'Ex: Cidade neon, Deserto de sal, Garagem high-tech', name: 'setting', type: 'text' }
    ]
  },
  {
    id: 'ai-jewelry-design',
    name: 'Design de Joias AI',
    description: 'Criação de peças luxuosas e exclusivas.',
    icon: 'Gem',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma joia de luxo: {jewelry_type} feita de {material} com {gemstone}. Estilo {style}. Fundo macro, iluminação de estúdio.',
    inputs: [
      { label: 'Tipo de Joia', placeholder: 'Ex: Anel de noivado, Colar de gala', name: 'jewelry_type', type: 'text' },
      { label: 'Material', placeholder: 'Ex: Ouro branco, Platina, Rose Gold', name: 'material', type: 'text' },
      { label: 'Pedra Preciosa', placeholder: 'Ex: Diamante azul, Esmeralda, Rubi', name: 'gemstone', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Art Déco', 'Moderno', 'Vitoriano', 'Minimalista'] }
    ]
  },
  {
    id: 'seo-meta-gen',
    name: 'Meta Tags SEO',
    description: 'Otimize seu site para o Google.',
    icon: 'Search',
    category: 'Marketing & Social',
    prompt: 'Gere Meta Title e Meta Description otimizados para a página {page_topic}. Palavra-chave foco: {keyword}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Tópico da Página', name: 'page_topic', type: 'text' },
      { label: 'Palavra-chave Foco', name: 'keyword', type: 'text' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Persuasivo', 'Informativo', 'Urgente'] }
    ]
  },
  {
    id: 'youtube-tag-gen',
    name: 'Tags para YouTube',
    description: 'Aumente o alcance dos seus vídeos.',
    icon: 'Tag',
    category: 'Marketing & Social',
    prompt: 'Gere uma lista de 20 tags relevantes para um vídeo de YouTube sobre {video_topic}. Inclua tags de cauda longa e termos de busca comuns.',
    inputs: [
      { label: 'Tópico do Vídeo', name: 'video_topic', type: 'text' }
    ]
  },
  {
    id: 'email-sequence-gen',
    name: 'Sequência de E-mails',
    description: 'Automação de vendas em 5 passos.',
    icon: 'Mail',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma sequência de 5 e-mails de nutrição para {product}. Público: {audience}. Objetivo final: {goal}.',
    inputs: [
      { label: 'Produto/Serviço', name: 'product', type: 'text' },
      { label: 'Público-alvo', name: 'audience', type: 'text' },
      { label: 'Objetivo Final', placeholder: 'Ex: Agendar demonstração, Compra direta', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'faq-gen',
    name: 'Gerador de FAQ',
    description: 'Respostas para as dúvidas dos seus clientes.',
    icon: 'HelpCircle',
    category: 'Negócios & Vendas',
    prompt: 'Gere uma lista de 10 perguntas e respostas frequentes (FAQ) para {business_type}. Foque em dúvidas sobre {focus}.',
    inputs: [
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' },
      { label: 'Foco das Dúvidas', placeholder: 'Ex: Entrega, Pagamento, Garantia', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'typescript-interface-gen',
    name: 'Interfaces TypeScript',
    description: 'Tipagem robusta para seu código.',
    icon: 'FileCode',
    category: 'Tecnologia & Código',
    prompt: 'Crie interfaces TypeScript detalhadas para um sistema de {system_type}. Inclua tipos para {entities}. Use boas práticas e JSDoc.',
    inputs: [
      { label: 'Tipo de Sistema', placeholder: 'Ex: E-commerce, Dashboard Financeiro', name: 'system_type', type: 'text' },
      { label: 'Entidades Principais', placeholder: 'Ex: Usuário, Pedido, Produto, Carrinho', name: 'entities', type: 'text' }
    ]
  },
  {
    id: 'api-endpoint-gen',
    name: 'Design de Endpoint API',
    description: 'Planeje sua arquitetura REST.',
    icon: 'Globe',
    category: 'Tecnologia & Código',
    prompt: 'Desenhe a estrutura de um endpoint API REST para {action}. Inclua URL, Método, Headers, Body (JSON) e possíveis respostas (200, 400, 500).',
    inputs: [
      { label: 'Ação/Funcionalidade', placeholder: 'Ex: Cadastro de novo usuário, Upload de arquivo', name: 'action', type: 'text' }
    ]
  },
  {
    id: 'recipe-remix-gen',
    name: 'Remix de Receitas',
    description: 'Adapte pratos para suas necessidades.',
    icon: 'Utensils',
    category: 'Criativo & Pessoal',
    prompt: 'Adapte a receita de {original_recipe} para uma versão {diet_type}. Substitua ingredientes se necessário e mantenha o sabor.',
    inputs: [
      { label: 'Receita Original', name: 'original_recipe', type: 'text' },
      { label: 'Tipo de Dieta', name: 'diet_type', type: 'select', options: ['Vegana', 'Low Carb', 'Sem Glúten', 'Sem Lactose', 'Proteica'] }
    ]
  },
  {
    id: 'workout-plan-gen',
    name: 'Plano de Treino Detalhado',
    description: 'Rotina completa de exercícios.',
    icon: 'Dumbbell',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de treino de {days_per_week} dias por semana para {goal}. Nível: {level}. Inclua séries, repetições e tempo de descanso.',
    inputs: [
      { label: 'Dias por Semana', name: 'days_per_week', type: 'select', options: ['3', '4', '5', '6'] },
      { label: 'Objetivo', name: 'goal', type: 'select', options: ['Hipertrofia', 'Emagrecimento', 'Condicionamento', 'Força'] },
      { label: 'Nível', name: 'level', type: 'select', options: ['Iniciante', 'Intermediário', 'Avançado'] }
    ]
  },
  // --- MAIS 100+ FUNCIONALIDADES (BATCH 1) ---
  {
    id: 'ai-cyberpunk-city',
    name: 'Cidade Cyberpunk AI',
    description: 'Crie metrópoles futuristas com neon.',
    icon: 'Building',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma metrópole futurista no estilo cyberpunk, luzes de neon {color}, chuva leve, reflexos no asfalto, drones no céu. Estilo {style}.',
    inputs: [
      { label: 'Cor do Neon', placeholder: 'Ex: Azul e Rosa, Verde Ácido', name: 'color', type: 'text' },
      { label: 'Estilo Visual', name: 'style', type: 'select', options: ['Realista', 'Anime', 'Pintura Digital', 'Vetor'] }
    ]
  },
  {
    id: 'ai-pixel-character',
    name: 'Personagem Pixel Art',
    description: 'Sprites para jogos retro.',
    icon: 'Gamepad2',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um personagem {class} em pixel art de {bit} bits. Paleta de cores {palette}, fundo transparente.',
    inputs: [
      { label: 'Classe/Tipo', placeholder: 'Ex: Mago, Guerreiro, Robô', name: 'class', type: 'text' },
      { label: 'Resolução', name: 'bit', type: 'select', options: ['8-bit', '16-bit', '32-bit'] },
      { label: 'Paleta', placeholder: 'Ex: Gameboy, NES, Vibrante', name: 'palette', type: 'text' }
    ]
  },
  {
    id: 'ai-isometric-room',
    name: 'Quarto Isométrico AI',
    description: 'Design de interiores em visão isométrica.',
    icon: 'Home',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um quarto {room_type} em visão isométrica 3D. Estilo {style}, iluminação {lighting}. Detalhes: {details}. Renderização Octane.',
    inputs: [
      { label: 'Tipo de Cômodo', placeholder: 'Ex: Setup Gamer, Cozinha Moderna', name: 'room_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Minimalista', 'Lo-fi', 'Futurista', 'Vintage'] },
      { label: 'Detalhes', name: 'details', type: 'text' }
    ]
  },
  {
    id: 'ai-double-exposure',
    name: 'Arte de Dupla Exposição',
    description: 'Combine duas imagens em uma obra de arte.',
    icon: 'Layers',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma arte de dupla exposição combinando {subject1} e {subject2}. Estilo {style}, cores {colors}.',
    inputs: [
      { label: 'Assunto 1', placeholder: 'Ex: Perfil de um lobo', name: 'subject1', type: 'text' },
      { label: 'Assunto 2', placeholder: 'Ex: Uma floresta de pinheiros', name: 'subject2', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Preto e Branco', 'Surrealista', 'Minimalista'] }
    ]
  },
  {
    id: 'ai-pop-art',
    name: 'Retrato Pop Art',
    description: 'Estilo Andy Warhol para suas fotos.',
    icon: 'Palette',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um retrato de {subject} no estilo Pop Art clássico. Cores vibrantes, pontos de retícula, contornos fortes.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Um gato, Uma celebridade', name: 'subject', type: 'text' }
    ]
  },
  {
    id: 'tiktok-trend-gen',
    name: 'Ideias de Trends TikTok',
    description: 'Descubra o que está viralizando.',
    icon: 'Video',
    category: 'Marketing & Social',
    prompt: 'Sugira 5 ideias de vídeos para o TikTok baseadas no nicho {niche}. Inclua sugestão de áudio e hashtags.',
    inputs: [
      { label: 'Seu Nicho', placeholder: 'Ex: Culinária, Fitness, Tecnologia', name: 'niche', type: 'text' }
    ]
  },
  {
    id: 'linkedin-headline-gen',
    name: 'Headline para LinkedIn',
    description: 'Títulos profissionais que chamam atenção.',
    icon: 'Linkedin',
    category: 'Marketing & Social',
    prompt: 'Crie 5 variações de headline para o LinkedIn para um profissional de {profession} especializado em {skills}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Profissão', name: 'profession', type: 'text' },
      { label: 'Habilidades', name: 'skills', type: 'text' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Autoridade', 'Criativo', 'Direto'] }
    ]
  },
  {
    id: 'podcast-script-gen',
    name: 'Roteiro de Podcast',
    description: 'Estrutura para episódios de áudio.',
    icon: 'Mic2',
    category: 'Marketing & Social',
    prompt: 'Crie um roteiro de introdução e tópicos principais para um podcast sobre {topic}. O convidado é {guest}.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Convidado (Opcional)', name: 'guest', type: 'text' }
    ]
  },
  {
    id: 'brand-identity-brief',
    name: 'Briefing de Identidade Visual',
    description: 'Guia para designers criarem sua marca.',
    icon: 'PenTool',
    category: 'Marketing & Social',
    prompt: 'Gere um briefing completo de identidade visual para a empresa {brand_name}. Inclua valores, público, cores sugeridas e tipografia.',
    inputs: [
      { label: 'Nome da Marca', name: 'brand_name', type: 'text' }
    ]
  },
  {
    id: 'referral-program-gen',
    name: 'Programa de Indicação',
    description: 'Estratégias para crescer organicamente.',
    icon: 'Users',
    category: 'Marketing & Social',
    prompt: 'Crie uma estratégia de programa de indicação para {business_type}. Defina a recompensa para quem indica e para quem é indicado.',
    inputs: [
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' }
    ]
  },
  {
    id: 'financial-projection-gen',
    name: 'Projeção Financeira Simples',
    description: 'Estimativas de receita e custos.',
    icon: 'Calculator',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma projeção financeira de 12 meses para um negócio de {business_type} com investimento inicial de {investment}.',
    inputs: [
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' },
      { label: 'Investimento Inicial', name: 'investment', type: 'text' }
    ]
  },
  {
    id: 'partnership-proposal-gen',
    name: 'Proposta de Parceria',
    description: 'Texto para abordar potenciais parceiros.',
    icon: 'Briefcase',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma proposta de parceria estratégica entre {my_company} e {partner_company}. O objetivo é {goal}.',
    inputs: [
      { label: 'Minha Empresa', name: 'my_company', type: 'text' },
      { label: 'Empresa Parceira', name: 'partner_company', type: 'text' },
      { label: 'Objetivo', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'meeting-agenda-gen',
    name: 'Pauta de Reunião',
    description: 'Organize suas reuniões de forma produtiva.',
    icon: 'List',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma pauta de reunião para discutir {topic}. Duração de {duration} minutos. Inclua objetivos e responsáveis.',
    inputs: [
      { label: 'Tópico da Reunião', name: 'topic', type: 'text' },
      { label: 'Duração', name: 'duration', type: 'text' }
    ]
  },
  {
    id: 'risk-assessment-gen',
    name: 'Avaliação de Riscos',
    description: 'Identifique ameaças ao seu projeto.',
    icon: 'ShieldCheck',
    category: 'Negócios & Vendas',
    prompt: 'Realize uma avaliação de riscos para o projeto {project_name}. Identifique riscos técnicos, financeiros e de mercado.',
    inputs: [
      { label: 'Nome do Projeto', name: 'project_name', type: 'text' }
    ]
  },
  {
    id: 'customer-journey-map',
    name: 'Mapa da Jornada do Cliente',
    description: 'Entenda os pontos de contato do seu cliente.',
    icon: 'Compass',
    category: 'Negócios & Vendas',
    prompt: 'Crie um mapa da jornada do cliente para {product}. Desde a descoberta até o pós-venda.',
    inputs: [
      { label: 'Produto/Serviço', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'unit-test-jest',
    name: 'Testes Jest (React)',
    description: 'Gere testes para componentes React.',
    icon: 'CheckSquare',
    category: 'Tecnologia & Código',
    prompt: 'Escreva testes unitários usando Jest e React Testing Library para o componente: {code}.',
    inputs: [
      { label: 'Código do Componente', name: 'code', type: 'textarea' }
    ]
  },
  {
    id: 'db-schema-design',
    name: 'Design de Schema de Banco',
    description: 'Estrutura de tabelas e relacionamentos.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Desenhe o schema de um banco de dados {db_type} para um sistema de {system_type}. Inclua tabelas e chaves estrangeiras.',
    inputs: [
      { label: 'Tipo de Banco', name: 'db_type', type: 'select', options: ['PostgreSQL', 'MongoDB', 'MySQL'] },
      { label: 'Tipo de Sistema', name: 'system_type', type: 'text' }
    ]
  },
  {
    id: 'security-audit-checklist',
    name: 'Checklist de Auditoria de Segurança',
    description: 'Verifique vulnerabilidades no seu código.',
    icon: 'ShieldCheck',
    category: 'Tecnologia & Código',
    prompt: 'Gere um checklist de segurança para uma aplicação web feita em {stack}. Foque em OWASP Top 10.',
    inputs: [
      { label: 'Stack Tecnológica', placeholder: 'Ex: Node.js, React, AWS', name: 'stack', type: 'text' }
    ]
  },
  {
    id: 'json-to-typescript',
    name: 'JSON para TypeScript',
    description: 'Converta objetos JSON em interfaces.',
    icon: 'FileJson',
    category: 'Tecnologia & Código',
    prompt: 'Converta o seguinte JSON em interfaces TypeScript: {json_data}.',
    inputs: [
      { label: 'Dados JSON', name: 'json_data', type: 'textarea' }
    ]
  },
  {
    id: 'markdown-table-gen',
    name: 'Gerador de Tabela Markdown',
    description: 'Crie tabelas para seu README rapidamente.',
    icon: 'List',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma tabela em Markdown com as seguintes colunas: {columns} e dados: {data}.',
    inputs: [
      { label: 'Colunas', placeholder: 'Ex: Nome, Idade, Cargo', name: 'columns', type: 'text' },
      { label: 'Dados', placeholder: 'Ex: João, 25, Dev; Maria, 30, Designer', name: 'data', type: 'textarea' }
    ]
  },
  {
    id: 'stand-up-comedy-bit',
    name: 'Texto de Stand-up Comedy',
    description: 'Piadas estruturadas para palco.',
    icon: 'Laugh',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um bit de stand-up comedy de 2 minutos sobre {topic}. Use o estilo {style}.',
    inputs: [
      { label: 'Tópico', placeholder: 'Ex: Vida de casado, Tecnologia, Academia', name: 'topic', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Observacional', 'Autodepreciativo', 'Sarcástico'] }
    ]
  },
  {
    id: 'riddle-gen',
    name: 'Gerador de Charadas',
    description: 'Desafie seus amigos com enigmas.',
    icon: 'HelpCircle',
    category: 'Criativo & Pessoal',
    prompt: 'Crie 3 charadas difíceis sobre {topic}. Inclua as respostas separadamente.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'meal-plan-gen',
    name: 'Plano de Refeições Semanal',
    description: 'Organize sua dieta com saúde.',
    icon: 'Utensils',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de refeições para 7 dias focado em {goal}. Calorias diárias aproximadas: {calories}.',
    inputs: [
      { label: 'Objetivo', name: 'goal', type: 'select', options: ['Ganho de Massa', 'Perda de Peso', 'Manutenção'] },
      { label: 'Calorias', placeholder: 'Ex: 2000', name: 'calories', type: 'text' }
    ]
  },
  {
    id: 'travel-packing-list',
    name: 'Lista de Bagagem',
    description: 'Não esqueça nada na sua viagem.',
    icon: 'Map',
    category: 'Criativo & Pessoal',
    prompt: 'Crie uma lista de bagagem para uma viagem de {days} dias para {destination}. O clima esperado é {weather}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração', name: 'days', type: 'text' },
      { label: 'Clima', name: 'weather', type: 'text' }
    ]
  },
  {
    id: 'hobby-suggestion',
    name: 'Sugestão de Hobby',
    description: 'Encontre algo novo para fazer.',
    icon: 'Sparkles',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 3 hobbies para alguém que gosta de {interests} e tem um orçamento de {budget}.',
    inputs: [
      { label: 'Interesses', name: 'interests', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'select', options: ['Baixo', 'Médio', 'Alto'] }
    ]
  },
  // --- BATCH 2 ---
  {
    id: 'ai-synthwave-gen',
    name: 'Fundo Synthwave AI',
    description: 'Estética retro-futurista dos anos 80.',
    icon: 'Moon',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um fundo synthwave com um sol gigante ao fundo, grade de perspectiva roxa, montanhas neon, palmeiras estilizadas. Cores: {colors}.',
    inputs: [
      { label: 'Cores Dominantes', placeholder: 'Ex: Roxo e Rosa, Azul e Laranja', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-fantasy-map',
    name: 'Mapa de Fantasia AI',
    description: 'Cartografia para RPGs e livros.',
    icon: 'Map',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um mapa de fantasia detalhado de um continente chamado {world_name}. Estilo {style}, pergaminho antigo, ícones de cidades e florestas.',
    inputs: [
      { label: 'Nome do Mundo', name: 'world_name', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Pergaminho Antigo', 'Colorido Moderno', 'Esboço a Lápis'] }
    ]
  },
  {
    id: 'ai-low-poly-scene',
    name: 'Cena Low Poly AI',
    description: 'Estilo geométrico minimalista.',
    icon: 'Box',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma cena low poly de {subject}. Estilo geométrico, cores {colors}, iluminação suave, renderização 3D.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Uma ilha flutuante, Uma floresta', name: 'subject', type: 'text' },
      { label: 'Cores', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-charcoal-sketch',
    name: 'Esboço a Carvão AI',
    description: 'Arte clássica feita à mão.',
    icon: 'Feather',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um esboço a carvão detalhado de {subject}. Textura de papel, traços expressivos, alto contraste de sombras.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Um rosto idoso, Uma estátua grega', name: 'subject', type: 'text' }
    ]
  },
  {
    id: 'ai-blueprint-gen',
    name: 'Planta Arquitetônica AI',
    description: 'Visualização técnica de projetos.',
    icon: 'LayoutTemplate',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma planta arquitetônica (blueprint) de {building_type}. Linhas brancas em fundo azul, anotações técnicas, vista superior.',
    inputs: [
      { label: 'Tipo de Construção', placeholder: 'Ex: Casa moderna de 2 andares, Museu futurista', name: 'building_type', type: 'text' }
    ]
  },
  {
    id: 'social-media-calendar',
    name: 'Calendário Editorial',
    description: 'Planeje 30 dias de conteúdo.',
    icon: 'Clock',
    category: 'Marketing & Social',
    prompt: 'Crie um calendário editorial de 30 dias para as redes sociais de um(a) {business_type}. Inclua temas de posts, formatos e legendas curtas.',
    inputs: [
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' }
    ]
  },
  {
    id: 'app-store-seo',
    name: 'SEO para App Store',
    description: 'Otimize seu app para downloads.',
    icon: 'AppWindow',
    category: 'Marketing & Social',
    prompt: 'Escreva o título, subtítulo e descrição otimizada para ASO (App Store Optimization) para um app de {app_type}. Palavras-chave: {keywords}.',
    inputs: [
      { label: 'Tipo de App', name: 'app_type', type: 'text' },
      { label: 'Palavras-chave', name: 'keywords', type: 'text' }
    ]
  },
  {
    id: 'brand-voice-guide',
    name: 'Guia de Tom de Voz',
    description: 'Defina como sua marca se comunica.',
    icon: 'Mic2',
    category: 'Marketing & Social',
    prompt: 'Crie um guia de tom de voz para a marca {brand_name}. Defina o que dizer, o que não dizer e exemplos de frases.',
    inputs: [
      { label: 'Nome da Marca', name: 'brand_name', type: 'text' }
    ]
  },
  {
    id: 'webinar-outline-gen',
    name: 'Roteiro de Webinar',
    description: 'Estrutura para eventos online.',
    icon: 'Presentation',
    category: 'Marketing & Social',
    prompt: 'Crie um roteiro detalhado para um webinar de 45 minutos sobre {topic}. Inclua introdução, 3 pontos principais e fechamento com oferta.',
    inputs: [
      { label: 'Tópico do Webinar', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'press-release-gen',
    name: 'Press Release Profissional',
    description: 'Comunique novidades à imprensa.',
    icon: 'Newspaper',
    category: 'Marketing & Social',
    prompt: 'Escreva um press release profissional sobre {news_topic} da empresa {company}. Siga o formato padrão de jornalismo.',
    inputs: [
      { label: 'Tópico da Notícia', name: 'news_topic', type: 'text' },
      { label: 'Nome da Empresa', name: 'company', type: 'text' }
    ]
  },
  {
    id: 'swot-analysis-gen',
    name: 'Análise SWOT (FOFA)',
    description: 'Planejamento estratégico completo.',
    icon: 'BarChart',
    category: 'Negócios & Vendas',
    prompt: 'Realize uma análise SWOT para {business_name}. Identifique Forças, Oportunidades, Fraquezas e Ameaças.',
    inputs: [
      { label: 'Nome do Negócio', name: 'business_name', type: 'text' }
    ]
  },
  {
    id: 'business-plan-summary',
    name: 'Resumo de Plano de Negócios',
    description: 'Sua ideia de negócio em uma página.',
    icon: 'FileText',
    category: 'Negócios & Vendas',
    prompt: 'Crie um resumo executivo de um plano de negócios para {business_idea}. Inclua proposta de valor, mercado e monetização.',
    inputs: [
      { label: 'Ideia de Negócio', name: 'business_idea', type: 'text' }
    ]
  },
  {
    id: 'mission-vision-values',
    name: 'Missão, Visão e Valores',
    description: 'A base da cultura da sua empresa.',
    icon: 'Target',
    category: 'Negócios & Vendas',
    prompt: 'Escreva a Missão, Visão e Valores para a empresa {company_name}, que atua no setor de {industry}.',
    inputs: [
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' },
      { label: 'Indústria', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'job-description-gen',
    name: 'Descrição de Vaga',
    description: 'Atraia os melhores talentos.',
    icon: 'Briefcase',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma descrição de vaga para o cargo de {job_title}. Inclua responsabilidades, requisitos e benefícios.',
    inputs: [
      { label: 'Cargo', name: 'job_title', type: 'text' }
    ]
  },
  {
    id: 'product-roadmap-gen',
    name: 'Roadmap de Produto',
    description: 'Planejamento de lançamentos.',
    icon: 'GitBranch',
    category: 'Negócios & Vendas',
    prompt: 'Crie um roadmap de produto para os próximos 6 meses para {product_name}. Divida por trimestres.',
    inputs: [
      { label: 'Nome do Produto', name: 'product_name', type: 'text' }
    ]
  },
  {
    id: 'code-explainer-gen',
    name: 'Explicador de Código',
    description: 'Entenda o que cada linha faz.',
    icon: 'HelpCircle',
    category: 'Tecnologia & Código',
    prompt: 'Explique detalhadamente o que este código faz e como funciona: {code}.',
    inputs: [
      { label: 'Código', name: 'code', type: 'textarea' }
    ]
  },
  {
    id: 'sql-query-gen',
    name: 'Gerador de Query SQL',
    description: 'Consultas complexas sem esforço.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Escreva uma query SQL para {task} usando as tabelas {tables}.',
    inputs: [
      { label: 'Tarefa', placeholder: 'Ex: Buscar usuários que compraram nos últimos 30 dias', name: 'task', type: 'text' },
      { label: 'Tabelas', placeholder: 'Ex: users, orders, products', name: 'tables', type: 'text' }
    ]
  },
  {
    id: 'readme-gen',
    name: 'Gerador de README.md',
    description: 'Documentação profissional para GitHub.',
    icon: 'FileCode',
    category: 'Tecnologia & Código',
    prompt: 'Gere um arquivo README.md completo para o projeto {project_name}. Inclua descrição, instalação, uso e tecnologias.',
    inputs: [
      { label: 'Nome do Projeto', name: 'project_name', type: 'text' }
    ]
  },
  {
    id: 'regex-gen',
    name: 'Gerador de Regex',
    description: 'Expressões regulares sem dor de cabeça.',
    icon: 'SearchCode',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma expressão regular (Regex) para {pattern_description}. Explique como ela funciona.',
    inputs: [
      { label: 'Descrição do Padrão', placeholder: 'Ex: Validar CPF, Extrair URLs de um texto', name: 'pattern_description', type: 'text' }
    ]
  },
  {
    id: 'dockerfile-gen',
    name: 'Gerador de Dockerfile',
    description: 'Containerize sua aplicação.',
    icon: 'Box',
    category: 'Tecnologia & Código',
    prompt: 'Crie um Dockerfile otimizado para uma aplicação {stack}. Inclua passos de build e runtime.',
    inputs: [
      { label: 'Stack', placeholder: 'Ex: Node.js com Vite, Python Flask', name: 'stack', type: 'text' }
    ]
  },
  {
    id: 'travel-itinerary-gen',
    name: 'Roteiro de Viagem',
    description: 'Planeje cada dia da sua aventura.',
    icon: 'Map',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um roteiro de viagem de {days} dias para {destination}. O foco é {focus}. Inclua sugestões de manhã, tarde e noite.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Foco', name: 'focus', type: 'select', options: ['Gastronomia', 'Cultura/História', 'Aventura', 'Relaxamento'] }
    ]
  },
  {
    id: 'lesson-plan-gen',
    name: 'Plano de Aula',
    description: 'Estrutura para professores e tutores.',
    icon: 'GraduationCap',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de aula para o tema {topic}. Público: {audience}. Duração: {duration}. Inclua objetivos e atividades.',
    inputs: [
      { label: 'Tema da Aula', name: 'topic', type: 'text' },
      { label: 'Público', placeholder: 'Ex: Alunos de 5º ano, Universitários', name: 'audience', type: 'text' },
      { label: 'Duração', name: 'duration', type: 'text' }
    ]
  },
  {
    id: 'gift-ideas-gen',
    name: 'Ideias de Presentes',
    description: 'Encontre o presente perfeito.',
    icon: 'Gift',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 5 ideias de presentes para {person} que gosta de {interests}. Orçamento: {budget}.',
    inputs: [
      { label: 'Para quem?', placeholder: 'Ex: Minha namorada, Meu pai', name: 'person', type: 'text' },
      { label: 'Interesses', name: 'interests', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'meditation-script-gen',
    name: 'Roteiro de Meditação',
    description: 'Texto para guiar momentos de paz.',
    icon: 'Wind',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um roteiro de meditação guiada de 5 minutos focado em {focus}.',
    inputs: [
      { label: 'Foco', placeholder: 'Ex: Alívio de estresse, Foco no trabalho', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'song-lyrics-gen',
    name: 'Letra de Música',
    description: 'Componha sua próxima canção.',
    icon: 'Music',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva a letra de uma música sobre {theme} no estilo {genre}. Inclua versos e refrão.',
    inputs: [
      { label: 'Tema', name: 'theme', type: 'text' },
      { label: 'Gênero', name: 'genre', type: 'select', options: ['Pop', 'Rock', 'Sertanejo', 'Trap', 'Indie'] }
    ]
  },
  // --- BATCH 3 ---
  {
    id: 'ai-3d-icon-gen',
    name: 'Ícone 3D AI',
    description: 'Design de ícones com profundidade.',
    icon: 'Box',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um ícone 3D de {subject} no estilo {style}. Renderização suave, cores pastéis, iluminação volumétrica, fundo branco.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Um foguete, Uma engrenagem', name: 'subject', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Claymorphism', 'Glassmorphism', 'Minimalista'] }
    ]
  },
  {
    id: 'ai-watercolor-landscape',
    name: 'Paisagem em Aquarela AI',
    description: 'Pinturas fluidas e artísticas.',
    icon: 'Palette',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma pintura em aquarela de {landscape}. Cores suaves, manchas de tinta visíveis, estilo artístico e relaxante.',
    inputs: [
      { label: 'Paisagem', placeholder: 'Ex: Um lago ao amanhecer, Campo de lavanda', name: 'landscape', type: 'text' }
    ]
  },
  {
    id: 'ai-product-mockup',
    name: 'Mockup de Produto AI',
    description: 'Visualize sua marca em embalagens.',
    icon: 'ShoppingBag',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um mockup de {product_type} com design {style}. Fundo de estúdio, iluminação profissional, alta resolução.',
    inputs: [
      { label: 'Tipo de Produto', placeholder: 'Ex: Garrafa de vinho, Caixa de cosméticos', name: 'product_type', type: 'text' },
      { label: 'Estilo do Design', name: 'style', type: 'select', options: ['Minimalista', 'Luxuoso', 'Ecológico', 'Vibrante'] }
    ]
  },
  {
    id: 'ai-fantasy-creature',
    name: 'Criatura Fantástica AI',
    description: 'Monstros e seres de outro mundo.',
    icon: 'Ghost',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma criatura fantástica que é uma mistura de {animal1} e {animal2}. Estilo {style}, detalhes realistas, habitat {habitat}.',
    inputs: [
      { label: 'Animal 1', name: 'animal1', type: 'text' },
      { label: 'Animal 2', name: 'animal2', type: 'text' },
      { label: 'Habitat', placeholder: 'Ex: Caverna de gelo, Floresta mágica', name: 'habitat', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Realista', 'Ilustração', 'Dark Fantasy'] }
    ]
  },
  {
    id: 'pinterest-description-gen',
    name: 'Descrição para Pinterest',
    description: 'Pins que geram tráfego.',
    icon: 'Pin',
    category: 'Marketing & Social',
    prompt: 'Escreva um título e uma descrição otimizada para o Pinterest sobre {topic}. Inclua 5 hashtags relevantes.',
    inputs: [
      { label: 'Tópico do Pin', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'cold-email-gen',
    name: 'E-mail de Prospecção (Frio)',
    description: 'Abordagem direta para novos clientes.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Escreva um e-mail de prospecção fria para {prospect_name} da empresa {company}. O objetivo é {goal}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Nome do Prospect', name: 'prospect_name', type: 'text' },
      { label: 'Empresa', name: 'company', type: 'text' },
      { label: 'Objetivo', name: 'goal', type: 'text' },
      { label: 'Tom', name: 'tone', type: 'select', options: ['Profissional', 'Curioso', 'Direto'] }
    ]
  },
  {
    id: 'case-study-draft',
    name: 'Esboço de Estudo de Caso',
    description: 'Mostre seus resultados reais.',
    icon: 'FileText',
    category: 'Marketing & Social',
    prompt: 'Crie um esboço de estudo de caso para o cliente {client}. Problema: {problem}. Solução: {solution}. Resultado: {result}.',
    inputs: [
      { label: 'Cliente', name: 'client', type: 'text' },
      { label: 'Problema', name: 'problem', type: 'textarea' },
      { label: 'Solução', name: 'solution', type: 'textarea' },
      { label: 'Resultado', name: 'result', type: 'text' }
    ]
  },
  {
    id: 'google-my-business-post',
    name: 'Post Google Meu Negócio',
    description: 'Atualize seu perfil local.',
    icon: 'Store',
    category: 'Marketing & Social',
    prompt: 'Crie um post de atualização para o Google Meu Negócio sobre {topic}. Inclua uma chamada para ação (CTA).',
    inputs: [
      { label: 'Tópico/Novidade', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'executive-summary-gen',
    name: 'Sumário Executivo',
    description: 'A essência do seu projeto para investidores.',
    icon: 'Briefcase',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um sumário executivo para o projeto {project_name}. Foque em {focus}. Máximo de 300 palavras.',
    inputs: [
      { label: 'Nome do Projeto', name: 'project_name', type: 'text' },
      { label: 'Foco Principal', placeholder: 'Ex: Inovação tecnológica, Impacto social', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'company-values-gen',
    name: 'Valores da Empresa',
    description: 'Defina a cultura do seu negócio.',
    icon: 'Target',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 5 valores fundamentais para uma empresa de {industry} que preza por {culture}. Explique cada um.',
    inputs: [
      { label: 'Indústria', name: 'industry', type: 'text' },
      { label: 'Cultura Desejada', placeholder: 'Ex: Transparência, Inovação, Foco no Cliente', name: 'culture', type: 'text' }
    ]
  },
  {
    id: 'market-research-questions',
    name: 'Perguntas de Pesquisa de Mercado',
    description: 'Entenda seu público profundamente.',
    icon: 'Search',
    category: 'Negócios & Vendas',
    prompt: 'Gere 10 perguntas de pesquisa de mercado para entender o comportamento de consumidores de {product}.',
    inputs: [
      { label: 'Produto/Serviço', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'budget-plan-gen',
    name: 'Planejamento de Orçamento',
    description: 'Controle seus gastos de projeto.',
    icon: 'Calculator',
    category: 'Negócios & Vendas',
    prompt: 'Crie um esboço de orçamento para um projeto de {project_type} com verba total de {total_budget}. Divida por categorias.',
    inputs: [
      { label: 'Tipo de Projeto', name: 'project_type', type: 'text' },
      { label: 'Verba Total', name: 'total_budget', type: 'text' }
    ]
  },
  {
    id: 'api-documentation-gen',
    name: 'Documentação de API',
    description: 'Explique seus endpoints profissionalmente.',
    icon: 'FileCode',
    category: 'Tecnologia & Código',
    prompt: 'Gere a documentação em Markdown para the endpoint {endpoint}. Método: {method}. Parâmetros: {params}. Exemplo de resposta: {response}.',
    inputs: [
      { label: 'Endpoint', placeholder: 'Ex: /api/v1/users', name: 'endpoint', type: 'text' },
      { label: 'Método', name: 'method', type: 'select', options: ['GET', 'POST', 'PUT', 'DELETE'] },
      { label: 'Parâmetros', name: 'params', type: 'text' },
      { label: 'Exemplo de Resposta', name: 'response', type: 'textarea' }
    ]
  },
  {
    id: 'code-refactor-gen',
    name: 'Sugestão de Refatoração',
    description: 'Melhore a qualidade do seu código.',
    icon: 'RefreshCw',
    category: 'Tecnologia & Código',
    prompt: 'Analise o seguinte código e sugira melhorias de legibilidade, performance e boas práticas: {code}.',
    inputs: [
      { label: 'Código', name: 'code', type: 'textarea' }
    ]
  },
  {
    id: 'git-commit-msg-gen',
    name: 'Mensagem de Commit Git',
    description: 'Commits claros e padronizados.',
    icon: 'GitBranch',
    category: 'Tecnologia & Código',
    prompt: 'Gere uma mensagem de commit seguindo o padrão Conventional Commits para as seguintes alterações: {changes}.',
    inputs: [
      { label: 'Alterações Realizadas', name: 'changes', type: 'textarea' }
    ]
  },
  {
    id: 'html-boilerplate-gen',
    name: 'Boilerplate HTML5',
    description: 'Estrutura inicial para seu site.',
    icon: 'Code2',
    category: 'Tecnologia & Código',
    prompt: 'Gere um boilerplate HTML5 moderno incluindo {features}. Use Tailwind via CDN.',
    inputs: [
      { label: 'Funcionalidades Extras', placeholder: 'Ex: Navbar, Footer, Font Awesome', name: 'features', type: 'text' }
    ]
  },
  {
    id: 'short-story-prompt',
    name: 'Prompt de Conto Curto',
    description: 'Ideias para sua próxima história.',
    icon: 'BookOpen',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um prompt detalhado para um conto de {genre} que envolva {element}.',
    inputs: [
      { label: 'Gênero', name: 'genre', type: 'select', options: ['Ficção Científica', 'Fantasia', 'Suspense', 'Romance'] },
      { label: 'Elemento Obrigatório', placeholder: 'Ex: Um relógio parado, Uma carta misteriosa', name: 'element', type: 'text' }
    ]
  },
  {
    id: 'movie-script-scene',
    name: 'Cena de Roteiro de Filme',
    description: 'Escreva diálogos e ações cinematográficas.',
    icon: 'Clapperboard',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva uma cena de roteiro entre {char1} e {char2} sobre {situation}. Estilo {style}.',
    inputs: [
      { label: 'Personagem 1', name: 'char1', type: 'text' },
      { label: 'Personagem 2', name: 'char2', type: 'text' },
      { label: 'Situação', name: 'situation', type: 'textarea' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Drama', 'Comédia', 'Ação', 'Terror'] }
    ]
  },
  {
    id: 'life-goal-planner',
    name: 'Planejador de Metas de Vida',
    description: 'Organize seus sonhos em passos reais.',
    icon: 'Target',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de ação para atingir a meta: {goal}. Divida em curto, médio e longo prazo.',
    inputs: [
      { label: 'Sua Meta', placeholder: 'Ex: Aprender japonês, Comprar uma casa', name: 'goal', type: 'text' }
    ]
  },
  // --- BATCH 4 ---
  {
    id: 'ai-isometric-room',
    name: 'Quarto Isométrico AI',
    description: 'Design de interiores em 3D estilizado.',
    icon: 'Home',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um quarto isométrico de {room_type} no estilo {style}. Cores {colors}, iluminação suave, renderização 3D de alta qualidade.',
    inputs: [
      { label: 'Tipo de Quarto', placeholder: 'Ex: Quarto de gamer, Escritório minimalista', name: 'room_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Cyberpunk', 'Escandinavo', 'Retrô', 'Moderno'] },
      { label: 'Cores', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-pixel-art-character',
    name: 'Personagem Pixel Art AI',
    description: 'Sprites para jogos e avatares.',
    icon: 'Gamepad2',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um personagem em pixel art de {character_type}. Estilo {bit_style}, fundo transparente, pose de frente.',
    inputs: [
      { label: 'Tipo de Personagem', placeholder: 'Ex: Cavaleiro medieval, Robô futurista', name: 'character_type', type: 'text' },
      { label: 'Estilo de Bits', name: 'bit_style', type: 'select', options: ['8-bit', '16-bit', '32-bit'] }
    ]
  },
  {
    id: 'ai-pop-art-portrait',
    name: 'Retrato Pop Art AI',
    description: 'Estilo Andy Warhol e quadrinhos.',
    icon: 'Palette',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um retrato pop art de {subject}. Cores vibrantes, pontos de Ben-Day, contornos pretos fortes, estilo quadrinhos clássicos.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Uma mulher sorrindo, Um gato de óculos', name: 'subject', type: 'text' }
    ]
  },
  {
    id: 'ai-origami-sculpture',
    name: 'Escultura de Origami AI',
    description: 'Arte em papel dobrado.',
    icon: 'Layers',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma escultura de origami de {subject}. Papel {color}, dobras precisas, iluminação de estúdio, fundo minimalista.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Um dragão, Um pássaro tsuru', name: 'subject', type: 'text' },
      { label: 'Cor do Papel', name: 'color', type: 'text' }
    ]
  },
  {
    id: 'tiktok-script-gen',
    name: 'Roteiro para TikTok/Reels',
    description: 'Vídeos curtos que viralizam.',
    icon: 'Video',
    category: 'Marketing & Social',
    prompt: 'Crie um roteiro de 30 segundos para um TikTok/Reels sobre {topic}. Inclua o gancho (hook), o conteúdo e o CTA.',
    inputs: [
      { label: 'Tópico do Vídeo', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'quora-answer-gen',
    name: 'Resposta para Quora',
    description: 'Autoridade e tráfego orgânico.',
    icon: 'HelpCircle',
    category: 'Marketing & Social',
    prompt: 'Escreva uma resposta detalhada e útil para a pergunta do Quora: "{question}". O tom deve ser de especialista.',
    inputs: [
      { label: 'Pergunta do Quora', name: 'question', type: 'text' }
    ]
  },
  {
    id: 'podcast-intro-gen',
    name: 'Introdução de Podcast',
    description: 'Comece seus episódios com impacto.',
    icon: 'Mic',
    category: 'Marketing & Social',
    prompt: 'Escreva uma introdução cativante para um episódio de podcast sobre {topic}. Nome do Podcast: {podcast_name}.',
    inputs: [
      { label: 'Nome do Podcast', name: 'podcast_name', type: 'text' },
      { label: 'Tópico do Episódio', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'sales-objection-handler',
    name: 'Quebra de Objeções',
    description: 'Respostas prontas para fechar vendas.',
    icon: 'ShieldCheck',
    category: 'Negócios & Vendas',
    prompt: 'Como responder à objeção de venda: "{objection}" para o produto {product}? Dê 3 opções de resposta.',
    inputs: [
      { label: 'Objeção do Cliente', placeholder: 'Ex: Está muito caro, Preciso falar com meu sócio', name: 'objection', type: 'text' },
      { label: 'Produto/Serviço', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'elevator-pitch-gen',
    name: 'Elevator Pitch',
    description: 'Sua ideia em 30 segundos.',
    icon: 'Zap',
    category: 'Negócios & Vendas',
    prompt: 'Crie um elevator pitch impactante para {business_idea}. Foque no problema que resolve e no diferencial.',
    inputs: [
      { label: 'Ideia de Negócio', name: 'business_idea', type: 'text' }
    ]
  },
  {
    id: 'user-persona-gen',
    name: 'Gerador de Persona',
    description: 'Conheça seu cliente ideal.',
    icon: 'User',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma persona detalhada para um comprador de {product}. Inclua nome, idade, dores, desejos e comportamentos.',
    inputs: [
      { label: 'Produto/Serviço', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'unit-test-gen',
    name: 'Gerador de Teste Unitário',
    description: 'Garanta a qualidade do seu código.',
    icon: 'CheckSquare',
    category: 'Tecnologia & Código',
    prompt: 'Escreva testes unitários usando {framework} para o seguinte código: {code}.',
    inputs: [
      { label: 'Framework', placeholder: 'Ex: Jest, Pytest, JUnit', name: 'framework', type: 'text' },
      { label: 'Código', name: 'code', type: 'textarea' }
    ]
  },
  {
    id: 'bash-script-gen',
    name: 'Gerador de Script Bash',
    description: 'Automatize tarefas no terminal.',
    icon: 'Terminal',
    category: 'Tecnologia & Código',
    prompt: 'Crie um script Bash para {task}. Inclua comentários explicando cada comando.',
    inputs: [
      { label: 'Tarefa', placeholder: 'Ex: Backup de uma pasta, Renomear arquivos em massa', name: 'task', type: 'text' }
    ]
  },
  {
    id: 'json-to-typescript',
    name: 'JSON para TypeScript',
    description: 'Converta objetos em interfaces.',
    icon: 'FileJson',
    category: 'Tecnologia & Código',
    prompt: 'Converta este objeto JSON em interfaces TypeScript: {json_data}.',
    inputs: [
      { label: 'Dados JSON', name: 'json_data', type: 'textarea' }
    ]
  },
  {
    id: 'daily-journal-prompts',
    name: 'Prompts de Diário Diário',
    description: 'Reflexões para seu autoconhecimento.',
    icon: 'PenTool',
    category: 'Criativo & Pessoal',
    prompt: 'Gere 5 perguntas de reflexão para o meu diário hoje, focadas em {focus}.',
    inputs: [
      { label: 'Foco do Dia', placeholder: 'Ex: Gratidão, Produtividade, Emoções', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'language-learning-plan',
    name: 'Plano de Estudo de Idiomas',
    description: 'Aprenda uma nova língua com método.',
    icon: 'Globe2',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de estudos semanal para aprender {language}. Meu nível atual é {level}. Tenho {time} por dia.',
    inputs: [
      { label: 'Idioma', name: 'language', type: 'text' },
      { label: 'Nível Atual', name: 'level', type: 'select', options: ['Zero', 'Básico', 'Intermediário'] },
      { label: 'Tempo Diário', placeholder: 'Ex: 30 minutos', name: 'time', type: 'text' }
    ]
  },
  // --- BATCH 5 (70+ NOVAS FUNCIONALIDADES) ---
  {
    id: 'ai-watercolor-landscape',
    name: 'Aquarela de Paisagem AI',
    description: 'Pinturas fluidas e artísticas.',
    icon: 'Palette',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma pintura em aquarela de {landscape}. Cores suaves, manchas de tinta, estilo artístico fluido.',
    inputs: [{ label: 'Paisagem', placeholder: 'Ex: Campo de lavanda na França', name: 'landscape', type: 'text' }]
  },
  {
    id: 'ai-cyberpunk-portrait',
    name: 'Retrato Cyberpunk AI',
    description: 'Estética futurista com luzes neon.',
    icon: 'User',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um retrato de {subject} no estilo cyberpunk. Luzes neon {color}, implantes cibernéticos, fundo urbano futurista.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Uma mulher samurai', name: 'subject', type: 'text' },
      { label: 'Cor do Neon', name: 'color', type: 'text' }
    ]
  },
  {
    id: 'ai-3d-isometric-icon',
    name: 'Ícone 3D Isométrico',
    description: 'Ícones modernos para apps e sites.',
    icon: 'Box',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um ícone 3D isométrico de {object}. Estilo {style}, cores vibrantes, renderização suave, fundo transparente.',
    inputs: [
      { label: 'Objeto', placeholder: 'Ex: Um foguete, Uma carteira digital', name: 'object', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Claymorphism', 'Glassmorphism', 'Minimalista'] }
    ]
  },
  {
    id: 'ai-oil-painting-pet',
    name: 'Retrato Pet (Óleo)',
    description: 'Pintura clássica do seu animal de estimação.',
    icon: 'Ghost',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma pintura a óleo clássica de um {pet_type}. Estilo renascentista, moldura dourada, iluminação dramática.',
    inputs: [{ label: 'Tipo de Pet', placeholder: 'Ex: Cachorro Golden Retriever', name: 'pet_type', type: 'text' }]
  },
  {
    id: 'ai-street-photography',
    name: 'Fotografia de Rua AI',
    description: 'Capturas urbanas autênticas.',
    icon: 'Camera',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma fotografia de rua em {city}. Estilo {style}, momento espontâneo, iluminação natural, alta granulação.',
    inputs: [
      { label: 'Cidade/Local', name: 'city', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Preto e Branco', 'Cinematográfico', 'Vintage'] }
    ]
  },
  {
    id: 'ai-architectural-sketch',
    name: 'Esboço Arquitetônico',
    description: 'Desenhos técnicos feitos à mão.',
    icon: 'Building',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um esboço arquitetônico feito a caneta e nanquim de {building}. Perspectiva de dois pontos, hachuras, papel texturizado.',
    inputs: [{ label: 'Edifício', placeholder: 'Ex: Catedral gótica, Casa moderna', name: 'building', type: 'text' }]
  },
  {
    id: 'ai-space-nebula',
    name: 'Nébula Espacial AI',
    description: 'Cenários cósmicos deslumbrantes.',
    icon: 'Moon',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma nébula espacial vibrante com cores {colors}. Estrelas cintilantes, poeira cósmica, galáxias distantes, 8k.',
    inputs: [{ label: 'Cores da Nébula', name: 'colors', type: 'text' }]
  },
  {
    id: 'ai-vintage-poster',
    name: 'Pôster de Viagem Vintage',
    description: 'Estilo retro dos anos 50 e 60.',
    icon: 'Map',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um pôster de viagem vintage para {destination}. Estilo ilustrado, cores pastéis, tipografia clássica, visual retrô.',
    inputs: [{ label: 'Destino', name: 'destination', type: 'text' }]
  },
  {
    id: 'ai-macro-nature',
    name: 'Fotografia Macro Natureza',
    description: 'Detalhes extremos do mundo natural.',
    icon: 'Sun',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma fotografia macro de {subject}. Detalhes extremos, gotas de orvalho, profundidade de campo rasa, iluminação suave.',
    inputs: [{ label: 'Assunto', placeholder: 'Ex: Olho de uma abelha, Pétala de rosa', name: 'subject', type: 'text' }]
  },
  {
    id: 'ai-low-poly-animal',
    name: 'Animal Low Poly AI',
    description: 'Modelos geométricos estilizados.',
    icon: 'Gamepad2',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um animal {animal} em estilo low poly 3D. Cores {colors}, fundo minimalista, renderização limpa.',
    inputs: [
      { label: 'Animal', name: 'animal', type: 'text' },
      { label: 'Cores', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-steampunk-machine',
    name: 'Máquina Steampunk AI',
    description: 'Engrenagens e vapor vitoriano.',
    icon: 'Cpu',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma máquina complexa de {purpose} no estilo steampunk. Bronze, engrenagens, vapor, estética vitoriana industrial.',
    inputs: [{ label: 'Propósito da Máquina', placeholder: 'Ex: Relógio de tempo, Veículo voador', name: 'purpose', type: 'text' }]
  },
  {
    id: 'ai-claymation-char',
    name: 'Personagem de Massinha',
    description: 'Estilo stop-motion clássico.',
    icon: 'Smile',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um personagem {description} no estilo claymation (massinha). Textura de impressões digitais, cores vibrantes, iluminação de estúdio.',
    inputs: [{ label: 'Descrição do Personagem', name: 'description', type: 'text' }]
  },
  {
    id: 'ai-glitch-art',
    name: 'Arte Glitch AI',
    description: 'Estética de erro digital e distorção.',
    icon: 'Zap',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma arte glitch de {subject}. Distorção de cores, linhas de varredura, estética de erro digital, visual experimental.',
    inputs: [{ label: 'Assunto', name: 'subject', type: 'text' }]
  },
  {
    id: 'ai-pencil-portrait',
    name: 'Retrato a Lápis Realista',
    description: 'Desenho clássico em grafite.',
    icon: 'PenTool',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um retrato a lápis grafite altamente detalhado de {subject}. Sombreamento suave, textura de papel, hiper-realista.',
    inputs: [{ label: 'Assunto', name: 'subject', type: 'text' }]
  },
  {
    id: 'facebook-ad-copy',
    name: 'Copy para Facebook Ads',
    description: 'Anúncios que param o scroll.',
    icon: 'Facebook',
    category: 'Marketing & Social',
    prompt: 'Escreva uma copy persuasiva para Facebook Ads para o produto {product}. Foque no benefício {benefit} e use o gatilho de {trigger}.',
    inputs: [
      { label: 'Produto', name: 'product', type: 'text' },
      { label: 'Principal Benefício', name: 'benefit', type: 'text' },
      { label: 'Gatilho Mental', name: 'trigger', type: 'select', options: ['Escassez', 'Urgência', 'Prova Social', 'Curiosidade'] }
    ]
  },
  {
    id: 'instagram-reels-idea',
    name: 'Ideias para Reels',
    description: 'Conteúdo dinâmico para engajamento.',
    icon: 'Instagram',
    category: 'Marketing & Social',
    prompt: 'Sugira 3 ideias de Reels para {niche} que usem áudios em alta. Inclua o roteiro visual e a legenda.',
    inputs: [{ label: 'Seu Nicho', name: 'niche', type: 'text' }]
  },
  {
    id: 'youtube-title-gen',
    name: 'Títulos para YouTube (CTR)',
    description: 'Títulos impossíveis de não clicar.',
    icon: 'Youtube',
    category: 'Marketing & Social',
    prompt: 'Gere 10 opções de títulos para um vídeo de YouTube sobre {topic}. Use técnicas de clickbait ético e SEO.',
    inputs: [{ label: 'Tópico do Vídeo', name: 'topic', type: 'text' }]
  },
  {
    id: 'twitter-growth-tips',
    name: 'Dicas de Crescimento X',
    description: 'Estratégias para ganhar seguidores.',
    icon: 'Twitter',
    category: 'Marketing & Social',
    prompt: 'Crie uma lista de 5 estratégias de conteúdo para crescer no Twitter (X) no nicho de {niche}.',
    inputs: [{ label: 'Nicho', name: 'niche', type: 'text' }]
  },
  {
    id: 'pinterest-description',
    name: 'Descrição para Pinterest',
    description: 'Otimização para busca visual.',
    icon: 'Pin',
    category: 'Marketing & Social',
    prompt: 'Escreva uma descrição otimizada para Pinterest para um Pin sobre {topic}. Inclua palavras-chave e hashtags.',
    inputs: [{ label: 'Tópico do Pin', name: 'topic', type: 'text' }]
  },
  {
    id: 'email-welcome-series',
    name: 'Série de Boas-vindas',
    description: 'Primeiros passos para novos leads.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Escreva uma sequência de 3 e-mails de boas-vindas para novos inscritos da {brand_name}.',
    inputs: [{ label: 'Nome da Marca', name: 'brand_name', type: 'text' }]
  },
  {
    id: 'linkedin-article-outline',
    name: 'Estrutura de Artigo LinkedIn',
    description: 'Conteúdo longo para autoridade.',
    icon: 'Linkedin',
    category: 'Marketing & Social',
    prompt: 'Crie a estrutura (títulos e subtítulos) para um artigo de LinkedIn sobre {topic}.',
    inputs: [{ label: 'Tópico do Artigo', name: 'topic', type: 'text' }]
  },
  {
    id: 'google-business-post',
    name: 'Post Google Meu Negócio',
    description: 'Atualizações para busca local.',
    icon: 'Store',
    category: 'Marketing & Social',
    prompt: 'Escreva uma atualização para o Google Meu Negócio sobre {update}. Inclua um CTA para {cta}.',
    inputs: [
      { label: 'Novidade/Atualização', name: 'update', type: 'textarea' },
      { label: 'Chamada para Ação', name: 'cta', type: 'text' }
    ]
  },
  {
    id: 'podcast-show-notes',
    name: 'Show Notes de Podcast',
    description: 'Resumo e links do episódio.',
    icon: 'Mic2',
    category: 'Marketing & Social',
    prompt: 'Escreva as show notes para um episódio de podcast sobre {topic}. Inclua timestamps e links mencionados.',
    inputs: [{ label: 'Tópico do Episódio', name: 'topic', type: 'text' }]
  },
  {
    id: 'quora-marketing-answer',
    name: 'Resposta Estratégica Quora',
    description: 'Gere tráfego respondendo dúvidas.',
    icon: 'MessageCircle',
    category: 'Marketing & Social',
    prompt: 'Responda à pergunta "{question}" de forma que posicione a {brand_name} como autoridade no assunto.',
    inputs: [
      { label: 'Pergunta', name: 'question', type: 'textarea' },
      { label: 'Sua Marca', name: 'brand_name', type: 'text' }
    ]
  },
  {
    id: 'reddit-community-post',
    name: 'Post para Subreddit',
    description: 'Engajamento em comunidades específicas.',
    icon: 'Share2',
    category: 'Marketing & Social',
    prompt: 'Escreva um post para o subreddit {subreddit} sobre {topic}. O tom deve ser autêntico e não-vendedor.',
    inputs: [
      { label: 'Subreddit', name: 'subreddit', type: 'text' },
      { label: 'Tópico', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'influencer-briefing',
    name: 'Briefing para Influenciador',
    description: 'Instruções claras para parcerias.',
    icon: 'Users',
    category: 'Marketing & Social',
    prompt: 'Crie um briefing de campanha para um influenciador promover o {product}. Inclua objetivos, do\'s e don\'ts.',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'webinar-title-gen',
    name: 'Títulos para Webinar',
    description: 'Atraia inscritos para seu evento.',
    icon: 'Presentation',
    category: 'Marketing & Social',
    prompt: 'Gere 5 títulos magnéticos para um webinar sobre {topic}.',
    inputs: [{ label: 'Tópico do Webinar', name: 'topic', type: 'text' }]
  },
  {
    id: 'social-media-bio',
    name: 'Bio para Redes Sociais',
    description: 'Sua apresentação em poucas palavras.',
    icon: 'UserPlus',
    category: 'Marketing & Social',
    prompt: 'Escreva 3 opções de bio para {platform} focadas em {niche}. Use emojis e CTAs.',
    inputs: [
      { label: 'Plataforma', name: 'platform', type: 'select', options: ['Instagram', 'TikTok', 'Twitter'] },
      { label: 'Seu Nicho/Ocupação', name: 'niche', type: 'text' }
    ]
  },
  {
    id: 'business-model-canvas',
    name: 'Business Model Canvas',
    description: 'Estruture seu modelo de negócio.',
    icon: 'Briefcase',
    category: 'Negócios & Vendas',
    prompt: 'Preencha os 9 blocos do Business Model Canvas para uma empresa de {business_type}.',
    inputs: [{ label: 'Tipo de Negócio', name: 'business_type', type: 'text' }]
  },
  {
    id: 'swot-analysis-gen',
    name: 'Análise SWOT (FOFA)',
    description: 'Forças, Fraquezas, Oportunidades e Ameaças.',
    icon: 'BarChart',
    category: 'Negócios & Vendas',
    prompt: 'Realize uma análise SWOT detalhada para a empresa {company_name} no setor de {industry}.',
    inputs: [
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' },
      { label: 'Setor', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'sales-pitch-deck',
    name: 'Estrutura de Pitch Deck',
    description: 'Roteiro de slides para investidores.',
    icon: 'Presentation',
    category: 'Negócios & Vendas',
    prompt: 'Crie a estrutura de 10 slides para um pitch deck da startup {startup_name}.',
    inputs: [{ label: 'Nome da Startup', name: 'startup_name', type: 'text' }]
  },
  {
    id: 'competitor-analysis',
    name: 'Análise de Concorrência',
    description: 'Compare-se com os líderes do mercado.',
    icon: 'SearchCode',
    category: 'Negócios & Vendas',
    prompt: 'Compare a {my_company} com o principal concorrente {competitor} nos quesitos: preço, produto e marketing.',
    inputs: [
      { label: 'Minha Empresa', name: 'my_company', type: 'text' },
      { label: 'Concorrente', name: 'competitor', type: 'text' }
    ]
  },
  {
    id: 'customer-persona-detail',
    name: 'Persona Detalhada',
    description: 'Perfil completo do seu cliente ideal.',
    icon: 'UserCircle',
    category: 'Negócios & Vendas',
    prompt: 'Crie um perfil de persona detalhado para {product}. Inclua nome, idade, dores, desejos e canais de consumo.',
    inputs: [{ label: 'Produto/Serviço', name: 'product', type: 'text' }]
  },
  {
    id: 'pricing-strategy-gen',
    name: 'Estratégia de Precificação',
    description: 'Defina o valor do seu produto.',
    icon: 'DollarSign',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 3 modelos de precificação para o produto {product} considerando o mercado de {market}.',
    inputs: [
      { label: 'Produto', name: 'product', type: 'text' },
      { label: 'Mercado', name: 'market', type: 'text' }
    ]
  },
  {
    id: 'job-description-gen',
    name: 'Descrição de Vaga',
    description: 'Atraia os melhores talentos.',
    icon: 'Users',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma descrição de vaga para o cargo de {job_title}. Inclua responsabilidades, requisitos e benefícios.',
    inputs: [{ label: 'Cargo', name: 'job_title', type: 'text' }]
  },
  {
    id: 'partnership-email',
    name: 'E-mail de Parceria',
    description: 'Abordagem para colaborações B2B.',
    icon: 'Mail',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um e-mail de abordagem para propor uma parceria entre a {my_company} e a {target_company}.',
    inputs: [
      { label: 'Minha Empresa', name: 'my_company', type: 'text' },
      { label: 'Empresa Alvo', name: 'target_company', type: 'text' }
    ]
  },
  {
    id: 'mission-vision-values-gen',
    name: 'Missão, Visão e Valores',
    description: 'A alma da sua empresa.',
    icon: 'Target',
    category: 'Negócios & Vendas',
    prompt: 'Gere a Missão, Visão e Valores para uma empresa que atua no ramo de {industry}.',
    inputs: [{ label: 'Ramo de Atuação', name: 'industry', type: 'text' }]
  },
  {
    id: 'sales-script-cold-call',
    name: 'Script de Cold Call',
    description: 'Roteiro para ligações de vendas.',
    icon: 'Mic',
    category: 'Negócios & Vendas',
    prompt: 'Crie um roteiro de 2 minutos para uma cold call vendendo {product} para {prospect_type}.',
    inputs: [
      { label: 'Produto', name: 'product', type: 'text' },
      { label: 'Tipo de Prospect', name: 'prospect_type', type: 'text' }
    ]
  },
  {
    id: 'business-plan-summary-gen',
    name: 'Resumo de Plano de Negócio',
    description: 'Sua ideia estruturada em uma página.',
    icon: 'FileText',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um sumário executivo para um novo negócio de {business_type}.',
    inputs: [{ label: 'Tipo de Negócio', name: 'business_type', type: 'text' }]
  },
  {
    id: 'okr-generator',
    name: 'Gerador de OKRs',
    description: 'Objetivos e Resultados Chave.',
    icon: 'TrendingUp',
    category: 'Negócios & Vendas',
    prompt: 'Crie 3 Objetivos e 3 Resultados Chave (KRs) para o time de {department} focados em {goal}.',
    inputs: [
      { label: 'Departamento', name: 'department', type: 'text' },
      { label: 'Meta Principal', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'customer-feedback-survey',
    name: 'Pesquisa de Satisfação',
    description: 'Perguntas para ouvir seu cliente.',
    icon: 'MessageCircle',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma pesquisa de satisfação (NPS) com 5 perguntas para clientes da {brand_name}.',
    inputs: [{ label: 'Nome da Marca', name: 'brand_name', type: 'text' }]
  },
  {
    id: 'referral-program-strategy',
    name: 'Estratégia de Indicação',
    description: 'Cresça através dos seus clientes.',
    icon: 'Users',
    category: 'Negócios & Vendas',
    prompt: 'Desenvolva um programa de indicação para {product}. Defina as regras e as recompensas.',
    inputs: [{ label: 'Produto/Serviço', name: 'product', type: 'text' }]
  },
  {
    id: 'code-refactor-gen',
    name: 'Refatorador de Código',
    description: 'Melhore a qualidade do seu código.',
    icon: 'RefreshCw',
    category: 'Tecnologia & Código',
    prompt: 'Refatore o seguinte código para torná-lo mais limpo e eficiente: {code}.',
    inputs: [{ label: 'Código', name: 'code', type: 'textarea' }]
  },
  {
    id: 'sql-query-gen',
    name: 'Gerador de SQL',
    description: 'Queries complexas em segundos.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Escreva uma query SQL para {task} considerando as tabelas {tables}.',
    inputs: [
      { label: 'Tarefa', name: 'task', type: 'text' },
      { label: 'Tabelas', name: 'tables', type: 'text' }
    ]
  },
  {
    id: 'readme-generator',
    name: 'Gerador de README.md',
    description: 'Documentação profissional para GitHub.',
    icon: 'FileCode',
    category: 'Tecnologia & Código',
    prompt: 'Crie um arquivo README.md completo para o projeto {project_name} que faz {description}.',
    inputs: [
      { label: 'Nome do Projeto', name: 'project_name', type: 'text' },
      { label: 'Descrição', name: 'description', type: 'textarea' }
    ]
  },
  {
    id: 'regex-generator',
    name: 'Gerador de Regex',
    description: 'Expressões regulares sem complicação.',
    icon: 'Search',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma expressão regular para validar {requirement}. Explique como ela funciona.',
    inputs: [{ label: 'Requisito de Validação', name: 'requirement', type: 'text' }]
  },
  {
    id: 'api-documentation-gen',
    name: 'Documentador de API',
    description: 'Gere docs claros para seus endpoints.',
    icon: 'Globe',
    category: 'Tecnologia & Código',
    prompt: 'Escreva a documentação técnica para o endpoint {endpoint} ({method}).',
    inputs: [
      { label: 'Endpoint', name: 'endpoint', type: 'text' },
      { label: 'Método', name: 'method', type: 'select', options: ['GET', 'POST', 'PUT', 'DELETE'] }
    ]
  },
  {
    id: 'git-commit-message-gen',
    name: 'Mensagem de Commit',
    description: 'Siga o padrão Conventional Commits.',
    icon: 'GitBranch',
    category: 'Tecnologia & Código',
    prompt: 'Escreva uma mensagem de commit profissional para as seguintes mudanças: {changes}.',
    inputs: [{ label: 'Mudanças Realizadas', name: 'changes', type: 'textarea' }]
  },
  {
    id: 'dockerfile-generator',
    name: 'Gerador de Dockerfile',
    description: 'Containerize sua aplicação.',
    icon: 'Box',
    category: 'Tecnologia & Código',
    prompt: 'Crie um Dockerfile otimizado para uma aplicação {app_type} usando a imagem base {base_image}.',
    inputs: [
      { label: 'Tipo de App', name: 'app_type', type: 'text' },
      { label: 'Imagem Base', name: 'base_image', type: 'text' }
    ]
  },
  {
    id: 'shell-script-generator',
    name: 'Gerador de Shell Script',
    description: 'Automatize tarefas no Linux/Mac.',
    icon: 'Terminal',
    category: 'Tecnologia & Código',
    prompt: 'Escreva um script shell para {task}. Inclua tratamento de erros.',
    inputs: [{ label: 'Tarefa', name: 'task', type: 'text' }]
  },
  {
    id: 'css-flexbox-gen',
    name: 'Gerador de Flexbox CSS',
    description: 'Layouts modernos com facilidade.',
    icon: 'LayoutTemplate',
    category: 'Tecnologia & Código',
    prompt: 'Gere o código CSS para um container flexbox que alinhe os itens {alignment}.',
    inputs: [{ label: 'Alinhamento Desejado', name: 'alignment', type: 'text' }]
  },
  {
    id: 'html-email-template',
    name: 'Template de E-mail HTML',
    description: 'E-mails que funcionam em todos os clientes.',
    icon: 'Mail',
    category: 'Tecnologia & Código',
    prompt: 'Crie um template de e-mail HTML responsivo para {purpose}.',
    inputs: [{ label: 'Propósito do E-mail', name: 'purpose', type: 'text' }]
  },
  {
    id: 'js-function-doc',
    name: 'Documentador de Função JS',
    description: 'Gere JSDoc automaticamente.',
    icon: 'FileJson',
    category: 'Tecnologia & Código',
    prompt: 'Escreva os comentários JSDoc para a seguinte função: {code}.',
    inputs: [{ label: 'Código da Função', name: 'code', type: 'textarea' }]
  },
  {
    id: 'python-pandas-helper',
    name: 'Auxiliar de Pandas (Python)',
    description: 'Manipulação de dados simplificada.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Escreva o código Python usando Pandas para {task}.',
    inputs: [{ label: 'Tarefa com Dados', name: 'task', type: 'text' }]
  },
  {
    id: 'cron-expression-gen',
    name: 'Expressão Cron',
    description: 'Agende tarefas no servidor.',
    icon: 'Clock',
    category: 'Tecnologia & Código',
    prompt: 'Gere a expressão cron para rodar uma tarefa {schedule}.',
    inputs: [{ label: 'Frequência', name: 'schedule', type: 'text' }]
  },
  {
    id: 'markdown-table-generator',
    name: 'Tabela Markdown',
    description: 'Formate dados para documentação.',
    icon: 'List',
    category: 'Tecnologia & Código',
    prompt: 'Converta os seguintes dados em uma tabela Markdown: {data}.',
    inputs: [{ label: 'Dados (CSV ou Texto)', name: 'data', type: 'textarea' }]
  },
  {
    id: 'short-story-gen',
    name: 'Gerador de Contos',
    description: 'Histórias curtas e envolventes.',
    icon: 'Book',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um conto de ficção sobre {theme} no gênero {genre}.',
    inputs: [
      { label: 'Tema', name: 'theme', type: 'text' },
      { label: 'Gênero', name: 'genre', type: 'select', options: ['Ficção Científica', 'Fantasia', 'Mistério', 'Terror'] }
    ]
  },
  {
    id: 'poem-generator',
    name: 'Gerador de Poemas',
    description: 'Versos e rimas sob medida.',
    icon: 'Feather',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um poema sobre {subject} no estilo {style}.',
    inputs: [
      { label: 'Assunto', name: 'subject', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Soneto', 'Verso Livre', 'Haiku'] }
    ]
  },
  {
    id: 'song-lyrics-gen',
    name: 'Letras de Música',
    description: 'Componha sua próxima canção.',
    icon: 'Music',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva a letra de uma música sobre {theme} no gênero {genre}.',
    inputs: [
      { label: 'Tema', name: 'theme', type: 'text' },
      { label: 'Gênero', name: 'genre', type: 'text' }
    ]
  },
  {
    id: 'travel-itinerary-gen',
    name: 'Roteiro de Viagem',
    description: 'Planeje sua próxima aventura.',
    icon: 'Map',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um roteiro de viagem de {days} dias para {destination} focado em {interests}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Interesses', name: 'interests', type: 'text' }
    ]
  },
  {
    id: 'recipe-generator',
    name: 'Gerador de Receitas',
    description: 'Cozinhe com o que tem em casa.',
    icon: 'Utensils',
    category: 'Criativo & Pessoal',
    prompt: 'Crie uma receita usando os ingredientes: {ingredients}. Considere a dieta {diet}.',
    inputs: [
      { label: 'Ingredientes', name: 'ingredients', type: 'textarea' },
      { label: 'Dieta', name: 'diet', type: 'select', options: ['Nenhuma', 'Vegana', 'Low Carb', 'Sem Glúten'] }
    ]
  },
  {
    id: 'meditation-script-gen',
    name: 'Roteiro de Meditação',
    description: 'Paz e foco guiados por IA.',
    icon: 'Wind',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um roteiro de meditação guiada de {duration} minutos focado em {focus}.',
    inputs: [
      { label: 'Duração (Minutos)', name: 'duration', type: 'text' },
      { label: 'Foco', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'gift-ideas-gen',
    name: 'Ideias de Presentes',
    description: 'O presente perfeito para qualquer um.',
    icon: 'Gift',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 5 ideias de presentes para {person} que gosta de {interests}. Orçamento: {budget}.',
    inputs: [
      { label: 'Para quem?', name: 'person', type: 'text' },
      { label: 'Interesses', name: 'interests', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'workout-plan-generator',
    name: 'Plano de Treino',
    description: 'Sua rotina fitness personalizada.',
    icon: 'Dumbbell',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de treino semanal para {goal} focando em {focus}.',
    inputs: [
      { label: 'Objetivo', name: 'goal', type: 'text' },
      { label: 'Foco', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'movie-recommendation',
    name: 'Recomendação de Filmes',
    description: 'O que assistir hoje à noite?',
    icon: 'Clapperboard',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 3 filmes baseados no meu gosto por {movies} e na vibe {vibe}.',
    inputs: [
      { label: 'Filmes Favoritos', name: 'movies', type: 'text' },
      { label: 'Vibe Desejada', name: 'vibe', type: 'text' }
    ]
  },
  {
    id: 'book-summary-gen',
    name: 'Resumo de Livro',
    description: 'Os pontos principais de qualquer obra.',
    icon: 'Book',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um resumo detalhado do livro {book_title} de {author}. Destaque os 3 principais aprendizados.',
    inputs: [
      { label: 'Título do Livro', name: 'book_title', type: 'text' },
      { label: 'Autor', name: 'author', type: 'text' }
    ]
  },
  {
    id: 'personal-finance-tips',
    name: 'Dicas de Finanças Pessoais',
    description: 'Organize seu dinheiro.',
    icon: 'Coins',
    category: 'Criativo & Pessoal',
    prompt: 'Dê 5 dicas para economizar dinheiro focando em {focus}. Minha renda mensal é {income}.',
    inputs: [
      { label: 'Foco da Economia', name: 'focus', type: 'text' },
      { label: 'Renda Mensal', name: 'income', type: 'text' }
    ]
  },
  {
    id: 'dream-interpretation',
    name: 'Interpretação de Sonhos',
    description: 'O que seu subconsciente diz.',
    icon: 'Moon',
    category: 'Criativo & Pessoal',
    prompt: 'Interprete o seguinte sonho: {dream_description}. Use uma abordagem {approach}.',
    inputs: [
      { label: 'Descrição do Sonho', name: 'dream_description', type: 'textarea' },
      { label: 'Abordagem', name: 'approach', type: 'select', options: ['Psicológica', 'Mística', 'Científica'] }
    ]
  },
  {
    id: 'riddle-generator',
    name: 'Gerador de Charadas',
    description: 'Desafios mentais divertidos.',
    icon: 'HelpCircle',
    category: 'Criativo & Pessoal',
    prompt: 'Crie 3 charadas sobre {topic} com as respostas no final.',
    inputs: [{ label: 'Tópico', name: 'topic', type: 'text' }]
  },
  {
    id: 'daily-affirmation-gen',
    name: 'Afirmações Positivas',
    description: 'Mantenha o foco e a motivação.',
    icon: 'Sun',
    category: 'Criativo & Pessoal',
    prompt: 'Gere 5 afirmações positivas para {goal}.',
    inputs: [{ label: 'Seu Objetivo', name: 'goal', type: 'text' }]
  },
  // --- BATCH 6 (70 NOVAS FUNCIONALIDADES) ---
  {
    id: 'ai-cyberpunk-city',
    name: 'Cidade Cyberpunk AI',
    description: 'Metrópoles futuristas e neon.',
    icon: 'Building',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma cidade cyberpunk futurista à noite. Luzes neon {colors}, chuva, reflexos no asfalto, drones voando, estilo cinematográfico.',
    inputs: [{ label: 'Cores do Neon', placeholder: 'Ex: Azul e Rosa', name: 'colors', type: 'text' }]
  },
  {
    id: 'ai-fantasy-map',
    name: 'Mapa de Fantasia AI',
    description: 'Cartografia para RPG e livros.',
    icon: 'Map',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um mapa de fantasia de {region_name}. Estilo pergaminho antigo, montanhas, rios, cidades marcadas, ilustrações de monstros marinhos.',
    inputs: [{ label: 'Nome da Região', name: 'region_name', type: 'text' }]
  },
  {
    id: 'ai-minimalist-logo',
    name: 'Logo Minimalista AI',
    description: 'Identidade visual limpa e moderna.',
    icon: 'Palette',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um logo minimalista para {business_name}. Símbolo {symbol}, estilo {style}, fundo branco, design profissional.',
    inputs: [
      { label: 'Nome do Negócio', name: 'business_name', type: 'text' },
      { label: 'Símbolo Principal', placeholder: 'Ex: Uma folha, Um raio', name: 'symbol', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Geométrico', 'Linear', 'Abstrato'] }
    ]
  },
  {
    id: 'ai-surreal-landscape',
    name: 'Paisagem Surrealista AI',
    description: 'Mundos oníricos e impossíveis.',
    icon: 'Mountain',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma paisagem surrealista inspirada em Salvador Dalí. {elements}, cores vibrantes, perspectiva distorcida, atmosfera de sonho.',
    inputs: [{ label: 'Elementos Surreais', placeholder: 'Ex: Relógios derretendo, Elefantes com pernas longas', name: 'elements', type: 'text' }]
  },
  {
    id: 'ai-anime-background',
    name: 'Cenário de Anime AI',
    description: 'Fundos estilo Studio Ghibli ou Makoto Shinkai.',
    icon: 'Image',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um cenário de anime de {location}. Estilo {style}, iluminação mágica, cores saturadas, nuvens detalhadas.',
    inputs: [
      { label: 'Localização', placeholder: 'Ex: Uma estação de trem rural, Uma floresta mágica', name: 'location', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Ghibli', 'Shinkai', 'Cyberpunk Anime'] }
    ]
  },
  {
    id: 'ai-steampunk-portrait',
    name: 'Retrato Steampunk AI',
    description: 'Personagens com engrenagens e vapor.',
    icon: 'User',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um retrato de {subject} no estilo steampunk. Roupas vitorianas, óculos de proteção, engrenagens, fundo industrial a vapor.',
    inputs: [{ label: 'Assunto', placeholder: 'Ex: Um inventor, Uma aviadora', name: 'subject', type: 'text' }]
  },
  {
    id: 'ai-low-poly-landscape',
    name: 'Paisagem Low Poly AI',
    description: 'Cenários geométricos estilizados.',
    icon: 'Layers',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma paisagem low poly de {landscape}. Cores {colors}, iluminação suave, estilo geométrico limpo.',
    inputs: [
      { label: 'Paisagem', name: 'landscape', type: 'text' },
      { label: 'Cores', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-pixel-art-landscape',
    name: 'Cenário Pixel Art AI',
    description: 'Ambientes para jogos retro.',
    icon: 'Gamepad2',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um cenário em pixel art de {location}. Estilo {bit_style}, cores vibrantes, visual de jogo clássico.',
    inputs: [
      { label: 'Localização', name: 'location', type: 'text' },
      { label: 'Estilo', name: 'bit_style', type: 'select', options: ['8-bit', '16-bit', '32-bit'] }
    ]
  },
  {
    id: 'ai-glassmorphism-ui',
    name: 'Interface Glassmorphism',
    description: 'Design de UI moderno com efeito de vidro.',
    icon: 'AppWindow',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma interface de usuário (UI) para {app_type} no estilo glassmorphism. Fundo colorido, cartões translúcidos, ícones modernos.',
    inputs: [{ label: 'Tipo de App', placeholder: 'Ex: App de Finanças, Player de Música', name: 'app_type', type: 'text' }]
  },
  {
    id: 'ai-double-exposure',
    name: 'Dupla Exposição AI',
    description: 'Fusão artística de duas imagens.',
    icon: 'Aperture',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma imagem de dupla exposição fundindo {subject1} e {subject2}. Estilo artístico, cores suaves, composição criativa.',
    inputs: [
      { label: 'Assunto 1', placeholder: 'Ex: Perfil de uma pessoa', name: 'subject1', type: 'text' },
      { label: 'Assunto 2', placeholder: 'Ex: Uma floresta de pinheiros', name: 'subject2', type: 'text' }
    ]
  },
  {
    id: 'ai-charcoal-sketch',
    name: 'Esboço a Carvão AI',
    description: 'Desenhos expressivos em preto e branco.',
    icon: 'PenTool',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um esboço a carvão de {subject}. Traços fortes, sombreamento dramático, textura de papel, estilo artístico expressivo.',
    inputs: [{ label: 'Assunto', name: 'subject', type: 'text' }]
  },
  {
    id: 'ai-synthwave-art',
    name: 'Arte Synthwave AI',
    description: 'Estética retro-futurista dos anos 80.',
    icon: 'Zap',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma arte synthwave com {elements}. Sol retro, grade de perspectiva, cores neon rosa e azul, visual anos 80.',
    inputs: [{ label: 'Elementos', placeholder: 'Ex: Um carro esporte, Uma palmeira', name: 'elements', type: 'text' }]
  },
  {
    id: 'ai-origami-animal',
    name: 'Animal de Origami AI',
    description: 'Esculturas de papel dobrado.',
    icon: 'Layers',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um animal de origami de {animal}. Papel {color}, dobras precisas, iluminação de estúdio, fundo minimalista.',
    inputs: [
      { label: 'Animal', name: 'animal', type: 'text' },
      { label: 'Cor do Papel', name: 'color', type: 'text' }
    ]
  },
  {
    id: 'ai-3d-character-render',
    name: 'Render de Personagem 3D',
    description: 'Personagens estilo Pixar ou Disney.',
    icon: 'Smile',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um personagem 3D de {description}. Estilo animação moderna, cores vibrantes, iluminação suave, renderização de alta qualidade.',
    inputs: [{ label: 'Descrição do Personagem', name: 'description', type: 'text' }]
  },
  {
    id: 'ai-blueprint-design',
    name: 'Blueprint de Engenharia',
    description: 'Desenhos técnicos em azul.',
    icon: 'FileCode',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um blueprint técnico de {object}. Fundo azul, linhas brancas, anotações técnicas, estilo desenho de engenharia.',
    inputs: [{ label: 'Objeto', placeholder: 'Ex: Um motor a jato, Uma ponte suspensa', name: 'object', type: 'text' }]
  },
  {
    id: 'marketing-hook-gen',
    name: 'Ganchos de Atenção',
    description: 'Frases iniciais para prender o público.',
    icon: 'Zap',
    category: 'Marketing & Social',
    prompt: 'Gere 5 ganchos (hooks) de atenção para um post sobre {topic}. Use diferentes ângulos: curiosidade, medo, benefício.',
    inputs: [{ label: 'Tópico', name: 'topic', type: 'text' }]
  },
  {
    id: 'social-media-calendar',
    name: 'Calendário de Conteúdo',
    description: 'Planeje sua semana de postagens.',
    icon: 'Calendar',
    category: 'Marketing & Social',
    prompt: 'Crie um calendário de conteúdo de 7 dias para {niche}. Inclua o tipo de post, o tema e o objetivo.',
    inputs: [{ label: 'Seu Nicho', name: 'niche', type: 'text' }]
  },
  {
    id: 'brand-voice-guide',
    name: 'Guia de Voz da Marca',
    description: 'Defina como sua marca se comunica.',
    icon: 'Mic2',
    category: 'Marketing & Social',
    prompt: 'Crie um guia de voz de marca para {brand_name}. Defina o tom, as palavras-chave e o que evitar.',
    inputs: [{ label: 'Nome da Marca', name: 'brand_name', type: 'text' }]
  },
  {
    id: 'influencer-outreach-email',
    name: 'E-mail para Influenciadores',
    description: 'Abordagem profissional para parcerias.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Escreva um e-mail de abordagem para convidar o influenciador {influencer_name} para uma parceria com a {brand_name}.',
    inputs: [
      { label: 'Nome do Influenciador', name: 'influencer_name', type: 'text' },
      { label: 'Sua Marca', name: 'brand_name', type: 'text' }
    ]
  },
  {
    id: 'product-launch-sequence',
    name: 'Sequência de Lançamento',
    description: 'E-mails e posts para vender seu produto.',
    icon: 'Rocket',
    category: 'Marketing & Social',
    prompt: 'Crie uma sequência de 5 dias de conteúdo para o lançamento do produto {product}.',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'customer-case-study',
    name: 'Estudo de Caso',
    description: 'Transforme resultados em vendas.',
    icon: 'FileText',
    category: 'Marketing & Social',
    prompt: 'Escreva um estudo de caso sobre como o cliente {client_name} obteve {result} usando o {product}.',
    inputs: [
      { label: 'Nome do Cliente', name: 'client_name', type: 'text' },
      { label: 'Resultado Obtido', name: 'result', type: 'text' },
      { label: 'Produto/Serviço', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'newsletter-subject-lines',
    name: 'Assuntos de Newsletter',
    description: 'Aumente sua taxa de abertura.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Gere 10 opções de assuntos de e-mail para uma newsletter sobre {topic}.',
    inputs: [{ label: 'Tópico da Newsletter', name: 'topic', type: 'text' }]
  },
  {
    id: 'seo-meta-description',
    name: 'Meta Descrição SEO',
    description: 'Melhore seu ranking no Google.',
    icon: 'Search',
    category: 'Marketing & Social',
    prompt: 'Escreva uma meta descrição SEO otimizada para a palavra-chave "{keyword}" para uma página sobre {topic}.',
    inputs: [
      { label: 'Palavra-chave', name: 'keyword', type: 'text' },
      { label: 'Tópico da Página', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'press-release-gen',
    name: 'Press Release (Nota de Imprensa)',
    description: 'Comunique novidades para a mídia.',
    icon: 'Newspaper',
    category: 'Marketing & Social',
    prompt: 'Escreva um press release profissional sobre {news_topic} da empresa {company_name}.',
    inputs: [
      { label: 'Tópico da Novidade', name: 'news_topic', type: 'textarea' },
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' }
    ]
  },
  {
    id: 'viral-thread-idea',
    name: 'Ideias de Threads Virais',
    description: 'Conteúdo em série para o Twitter/X.',
    icon: 'Twitter',
    category: 'Marketing & Social',
    prompt: 'Sugira 3 ideias de threads virais para o Twitter sobre {topic}. Inclua o primeiro tweet de cada uma.',
    inputs: [{ label: 'Tópico', name: 'topic', type: 'text' }]
  },
  {
    id: 'community-engagement-posts',
    name: 'Posts de Engajamento',
    description: 'Faça sua comunidade interagir.',
    icon: 'Users',
    category: 'Marketing & Social',
    prompt: 'Crie 5 posts de perguntas ou enquetes para aumentar o engajamento no grupo de {community_topic}.',
    inputs: [{ label: 'Tópico da Comunidade', name: 'community_topic', type: 'text' }]
  },
  {
    id: 'app-store-optimization',
    name: 'Otimização de App Store (ASO)',
    description: 'Descrições para Apple Store e Play Store.',
    icon: 'Smartphone',
    category: 'Marketing & Social',
    prompt: 'Escreva a descrição otimizada para a App Store do aplicativo {app_name} que faz {app_function}.',
    inputs: [
      { label: 'Nome do App', name: 'app_name', type: 'text' },
      { label: 'Função Principal', name: 'app_function', type: 'text' }
    ]
  },
  {
    id: 'webinar-landing-page-copy',
    name: 'Copy de Landing Page',
    description: 'Converta visitantes em inscritos.',
    icon: 'LayoutTemplate',
    category: 'Marketing & Social',
    prompt: 'Escreva a copy para a landing page de um webinar sobre {topic}. Inclua promessa, benefícios e CTA.',
    inputs: [{ label: 'Tópico do Webinar', name: 'topic', type: 'text' }]
  },
  {
    id: 'podcast-guest-invitation',
    name: 'Convite para Convidado',
    description: 'Traga grandes nomes para seu podcast.',
    icon: 'Mic',
    category: 'Marketing & Social',
    prompt: 'Escreva um convite profissional para o convidado {guest_name} participar do podcast {podcast_name}.',
    inputs: [
      { label: 'Nome do Convidado', name: 'guest_name', type: 'text' },
      { label: 'Nome do Podcast', name: 'podcast_name', type: 'text' }
    ]
  },
  {
    id: 'social-media-contest-rules',
    name: 'Regras de Sorteio/Concurso',
    description: 'Organize promoções legais e claras.',
    icon: 'Trophy',
    category: 'Marketing & Social',
    prompt: 'Crie as regras e a legenda para um sorteio no Instagram sobre {prize}.',
    inputs: [{ label: 'Prêmio', name: 'prize', type: 'text' }]
  },
  {
    id: 'financial-projection-gen',
    name: 'Projeção Financeira',
    description: 'Estimativas de receita e custos.',
    icon: 'BarChart',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma projeção financeira simplificada para os primeiros 12 meses de um negócio de {business_type}.',
    inputs: [{ label: 'Tipo de Negócio', name: 'business_type', type: 'text' }]
  },
  {
    id: 'partnership-proposal-gen',
    name: 'Proposta de Parceria',
    description: 'Documento formal para colaborações.',
    icon: 'Handshake',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma proposta de parceria formal entre {company1} e {company2} focada em {objective}.',
    inputs: [
      { label: 'Minha Empresa', name: 'company1', type: 'text' },
      { label: 'Empresa Parceira', name: 'company2', type: 'text' },
      { label: 'Objetivo da Parceria', name: 'objective', type: 'text' }
    ]
  },
  {
    id: 'meeting-agenda-gen',
    name: 'Pauta de Reunião',
    description: 'Reuniões produtivas e focadas.',
    icon: 'Clock',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma pauta de reunião de 60 minutos para discutir {topic}. Inclua tempos para cada item.',
    inputs: [{ label: 'Tópico da Reunião', name: 'topic', type: 'text' }]
  },
  {
    id: 'risk-assessment-gen',
    name: 'Avaliação de Riscos',
    description: 'Identifique ameaças ao seu projeto.',
    icon: 'Shield',
    category: 'Negócios & Vendas',
    prompt: 'Identifique 5 riscos potenciais para o projeto {project_name} e sugira planos de mitigação.',
    inputs: [{ label: 'Nome do Projeto', name: 'project_name', type: 'text' }]
  },
  {
    id: 'customer-journey-map',
    name: 'Mapa da Jornada do Cliente',
    description: 'Entenda os pontos de contato do cliente.',
    icon: 'MapPin',
    category: 'Negócios & Vendas',
    prompt: 'Crie um mapa da jornada do cliente para o produto {product}, desde a descoberta até o pós-venda.',
    inputs: [{ label: 'Produto/Serviço', name: 'product', type: 'text' }]
  },
  {
    id: 'sales-follow-up-sequence',
    name: 'Sequência de Follow-up',
    description: 'Não perca vendas por falta de contato.',
    icon: 'Mail',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma sequência de 3 e-mails de follow-up para um lead que não respondeu à proposta de {product}.',
    inputs: [{ label: 'Produto/Serviço', name: 'product', type: 'text' }]
  },
  {
    id: 'business-exit-strategy',
    name: 'Estratégia de Saída',
    description: 'Planeje o futuro a longo prazo.',
    icon: 'LogOut',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 3 estratégias de saída (exit strategy) para um negócio de {business_type}.',
    inputs: [{ label: 'Tipo de Negócio', name: 'business_type', type: 'text' }]
  },
  {
    id: 'supply-chain-optimization',
    name: 'Otimização de Cadeia de Suprimentos',
    description: 'Melhore a eficiência logística.',
    icon: 'Truck',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 5 melhorias para a cadeia de suprimentos de uma empresa de {industry}.',
    inputs: [{ label: 'Indústria/Setor', name: 'industry', type: 'text' }]
  },
  {
    id: 'employee-onboarding-plan',
    name: 'Plano de Onboarding',
    description: 'Receba novos funcionários com excelência.',
    icon: 'UserPlus',
    category: 'Negócios & Vendas',
    prompt: 'Crie um plano de onboarding de 30 dias para um novo {job_role}.',
    inputs: [{ label: 'Cargo', name: 'job_role', type: 'text' }]
  },
  {
    id: 'franchise-strategy-gen',
    name: 'Estratégia de Franquia',
    description: 'Expanda seu modelo de negócio.',
    icon: 'Store',
    category: 'Negócios & Vendas',
    prompt: 'Escreva os passos iniciais para transformar o negócio {business_name} em uma franquia.',
    inputs: [{ label: 'Nome do Negócio', name: 'business_name', type: 'text' }]
  },
  {
    id: 'market-entry-strategy',
    name: 'Estratégia de Entrada no Mercado',
    description: 'Como conquistar um novo setor.',
    icon: 'TrendingUp',
    category: 'Negócios & Vendas',
    prompt: 'Desenvolva uma estratégia de entrada no mercado de {target_market} para a empresa {company_name}.',
    inputs: [
      { label: 'Mercado Alvo', name: 'target_market', type: 'text' },
      { label: 'Sua Empresa', name: 'company_name', type: 'text' }
    ]
  },
  {
    id: 'brand-positioning-statement',
    name: 'Declaração de Posicionamento',
    description: 'Defina seu lugar no mercado.',
    icon: 'Target',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma declaração de posicionamento de marca para {brand_name} que atende {target_audience}.',
    inputs: [
      { label: 'Nome da Marca', name: 'brand_name', type: 'text' },
      { label: 'Público Alvo', name: 'target_audience', type: 'text' }
    ]
  },
  {
    id: 'sales-commission-structure',
    name: 'Estrutura de Comissionamento',
    description: 'Motive seu time de vendas.',
    icon: 'Coins',
    category: 'Negócios & Vendas',
    prompt: 'Sugira uma estrutura de comissionamento para vendedores de {product}.',
    inputs: [{ label: 'Produto/Serviço', name: 'product', type: 'text' }]
  },
  {
    id: 'business-continuity-plan',
    name: 'Plano de Continuidade de Negócio',
    description: 'Prepare-se para imprevistos.',
    icon: 'ShieldCheck',
    category: 'Negócios & Vendas',
    prompt: 'Crie um plano de continuidade de negócio simplificado para uma empresa de {business_type} em caso de {disruption}.',
    inputs: [
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' },
      { label: 'Tipo de Interrupção', placeholder: 'Ex: Falha no servidor, Desastre natural', name: 'disruption', type: 'text' }
    ]
  },
  {
    id: 'customer-retention-strategy',
    name: 'Estratégia de Retenção',
    description: 'Mantenha seus clientes por mais tempo.',
    icon: 'Heart',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 5 táticas de retenção de clientes para um serviço de {service_type}.',
    inputs: [{ label: 'Tipo de Serviço', name: 'service_type', type: 'text' }]
  },
  {
    id: 'jest-unit-test-gen',
    name: 'Testes Jest (React)',
    description: 'Garanta a qualidade dos seus componentes.',
    icon: 'CheckSquare',
    category: 'Tecnologia & Código',
    prompt: 'Escreva testes unitários usando Jest e React Testing Library para o seguinte componente: {code}.',
    inputs: [{ label: 'Código do Componente', name: 'code', type: 'textarea' }]
  },
  {
    id: 'database-schema-design',
    name: 'Design de Schema de Banco',
    description: 'Estruture seus dados corretamente.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Crie o schema de banco de dados (tabelas e relacionamentos) para um sistema de {system_type}.',
    inputs: [{ label: 'Tipo de Sistema', placeholder: 'Ex: E-commerce, Rede Social', name: 'system_type', type: 'text' }]
  },
  {
    id: 'security-audit-checklist',
    name: 'Checklist de Auditoria de Segurança',
    description: 'Proteja sua aplicação.',
    icon: 'Shield',
    category: 'Tecnologia & Código',
    prompt: 'Gere um checklist de segurança para uma aplicação web construída com {tech_stack}.',
    inputs: [{ label: 'Stack Tecnológica', name: 'tech_stack', type: 'text' }]
  },
  {
    id: 'api-error-handling-gen',
    name: 'Tratamento de Erros de API',
    description: 'Padronize as respostas de erro.',
    icon: 'Bug',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma estrutura de tratamento de erros para uma API em {language} que lide com {error_types}.',
    inputs: [
      { label: 'Linguagem', name: 'language', type: 'text' },
      { label: 'Tipos de Erro', placeholder: 'Ex: Auth, Validação, Not Found', name: 'error_types', type: 'text' }
    ]
  },
  {
    id: 'graphql-schema-gen',
    name: 'Gerador de Schema GraphQL',
    description: 'Defina tipos e queries GraphQL.',
    icon: 'Share2',
    category: 'Tecnologia & Código',
    prompt: 'Escreva o schema GraphQL (Types, Queries e Mutations) para {feature}.',
    inputs: [{ label: 'Funcionalidade', name: 'feature', type: 'text' }]
  },
  {
    id: 'kubernetes-manifest-gen',
    name: 'Manifesto Kubernetes',
    description: 'Deploy de containers com K8s.',
    icon: 'Box',
    category: 'Tecnologia & Código',
    prompt: 'Crie um manifesto Kubernetes (Deployment e Service) para uma aplicação {app_name}.',
    inputs: [{ label: 'Nome da Aplicação', name: 'app_name', type: 'text' }]
  },
  {
    id: 'performance-optimization-tips',
    name: 'Dicas de Performance Web',
    description: 'Deixe seu site mais rápido.',
    icon: 'Zap',
    category: 'Tecnologia & Código',
    prompt: 'Sugira 5 otimizações de performance para um site construído com {framework}.',
    inputs: [{ label: 'Framework/Biblioteca', name: 'framework', type: 'text' }]
  },
  {
    id: 'ci-cd-pipeline-gen',
    name: 'Pipeline CI/CD',
    description: 'Automatize seu fluxo de deploy.',
    icon: 'RefreshCw',
    category: 'Tecnologia & Código',
    prompt: 'Crie um arquivo de configuração de pipeline ({tool}) para um projeto {language}.',
    inputs: [
      { label: 'Ferramenta', name: 'tool', type: 'select', options: ['GitHub Actions', 'GitLab CI', 'Jenkins'] },
      { label: 'Linguagem/Framework', name: 'language', type: 'text' }
    ]
  },
  {
    id: 'typescript-interface-gen',
    name: 'Interfaces TypeScript',
    description: 'Tipagem forte para seu código.',
    icon: 'Code2',
    category: 'Tecnologia & Código',
    prompt: 'Gere interfaces TypeScript baseadas no seguinte objeto ou resposta de API: {data}.',
    inputs: [{ label: 'Dados/JSON', name: 'data', type: 'textarea' }]
  },
  {
    id: 'python-web-scraper-gen',
    name: 'Web Scraper (Python)',
    description: 'Extraia dados de sites.',
    icon: 'SearchCode',
    category: 'Tecnologia & Código',
    prompt: 'Escreva um script Python usando {library} para extrair {data_to_extract} do site {url}.',
    inputs: [
      { label: 'Biblioteca', name: 'library', type: 'select', options: ['BeautifulSoup', 'Scrapy', 'Selenium'] },
      { label: 'O que extrair', name: 'data_to_extract', type: 'text' },
      { label: 'URL', name: 'url', type: 'text' }
    ]
  },
  {
    id: 'nginx-config-gen',
    name: 'Configuração Nginx',
    description: 'Configure seu servidor web.',
    icon: 'Server',
    category: 'Tecnologia & Código',
    prompt: 'Crie um arquivo de configuração Nginx para um servidor que hospeda {app_type} no domínio {domain}.',
    inputs: [
      { label: 'Tipo de App', name: 'app_type', type: 'text' },
      { label: 'Domínio', name: 'domain', type: 'text' }
    ]
  },
  {
    id: 'git-ignore-gen',
    name: 'Gerador de .gitignore',
    description: 'Mantenha seu repositório limpo.',
    icon: 'GitBranch',
    category: 'Tecnologia & Código',
    prompt: 'Gere um arquivo .gitignore completo para um projeto {tech_stack}.',
    inputs: [{ label: 'Stack Tecnológica', name: 'tech_stack', type: 'text' }]
  },
  {
    id: 'react-hook-gen',
    name: 'Gerador de Custom Hook',
    description: 'Reutilize lógica no React.',
    icon: 'RefreshCw',
    category: 'Tecnologia & Código',
    prompt: 'Escreva um custom hook do React chamado use{hook_name} que faz {functionality}.',
    inputs: [
      { label: 'Nome do Hook', name: 'hook_name', type: 'text' },
      { label: 'Funcionalidade', name: 'functionality', type: 'text' }
    ]
  },
  {
    id: 'markdown-documentation-gen',
    name: 'Documentação Markdown',
    description: 'Escreva docs claros e formatados.',
    icon: 'FileText',
    category: 'Tecnologia & Código',
    prompt: 'Escreva a documentação técnica em Markdown para a funcionalidade {feature}.',
    inputs: [{ label: 'Funcionalidade', name: 'feature', type: 'text' }]
  },
  {
    id: 'tailwind-config-gen',
    name: 'Configuração Tailwind',
    description: 'Personalize seu CSS utilitário.',
    icon: 'Palette',
    category: 'Tecnologia & Código',
    prompt: 'Gere um arquivo tailwind.config.js com as seguintes cores e fontes personalizadas: {config_details}.',
    inputs: [{ label: 'Detalhes da Configuração', name: 'config_details', type: 'textarea' }]
  },
  {
    id: 'stand-up-comedy-bits',
    name: 'Bits de Stand-up Comedy',
    description: 'Piadas e observações engraçadas.',
    icon: 'Laugh',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um bit de stand-up comedy de 2 minutos sobre {topic}. O tom deve ser {tone}.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Tom do Humor', name: 'tone', type: 'select', options: ['Sarcástico', 'Autodepreciativo', 'Observacional'] }
    ]
  },
  {
    id: 'meal-planner-gen',
    name: 'Planejador de Refeições',
    description: 'Organize sua alimentação semanal.',
    icon: 'Utensils',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um plano de refeições para {days} dias focado em {diet_goal}.',
    inputs: [
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Objetivo da Dieta', placeholder: 'Ex: Ganho de massa, Perda de peso', name: 'diet_goal', type: 'text' }
    ]
  },
  {
    id: 'travel-packing-list',
    name: 'Lista de Bagagem',
    description: 'Não esqueça nada na sua viagem.',
    icon: 'Package',
    category: 'Criativo & Pessoal',
    prompt: 'Crie uma lista de bagagem para uma viagem de {days} dias para {destination} no clima {weather}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração', name: 'days', type: 'text' },
      { label: 'Clima Esperado', name: 'weather', type: 'text' }
    ]
  },
  {
    id: 'hobby-suggestions',
    name: 'Sugestões de Hobbies',
    description: 'Encontre algo novo para fazer.',
    icon: 'Compass',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 3 hobbies para alguém que gosta de {interests} e tem {time} livre por semana.',
    inputs: [
      { label: 'Interesses', name: 'interests', type: 'text' },
      { label: 'Tempo Livre', name: 'time', type: 'text' }
    ]
  },
  {
    id: 'personal-bio-gen',
    name: 'Bio Pessoal Profissional',
    description: 'Sua apresentação para o mundo.',
    icon: 'User',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva uma bio profissional de 3 parágrafos para {name}, que atua como {profession} e tem experiência em {experience}.',
    inputs: [
      { label: 'Nome', name: 'name', type: 'text' },
      { label: 'Profissão', name: 'profession', type: 'text' },
      { label: 'Experiência Principal', name: 'experience', type: 'text' }
    ]
  },
  {
    id: 'party-theme-ideas',
    name: 'Ideias de Temas de Festa',
    description: 'Torne seu evento inesquecível.',
    icon: 'Pizza',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 3 temas criativos para uma festa de {event_type}. Inclua ideias de decoração e comida.',
    inputs: [{ label: 'Tipo de Evento', placeholder: 'Ex: Aniversário de 30 anos, Chá de bebê', name: 'event_type', type: 'text' }]
  },
  {
    id: 'pet-name-generator',
    name: 'Gerador de Nomes para Pets',
    description: 'O nome ideal para seu melhor amigo.',
    icon: 'Ghost',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 10 nomes criativos para um {pet_type} que é {personality}.',
    inputs: [
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' },
      { label: 'Personalidade', placeholder: 'Ex: Brincalhão, Calmo, Valente', name: 'personality', type: 'text' }
    ]
  },
  {
    id: 'habit-tracker-gen',
    name: 'Rastreador de Hábitos',
    description: 'Crie rotinas saudáveis e produtivas.',
    icon: 'CheckCircle2',
    category: 'Criativo & Pessoal',
    prompt: 'Crie uma lista de 5 hábitos diários para melhorar minha {area_of_life}.',
    inputs: [{ label: 'Área da Vida', placeholder: 'Ex: Saúde mental, Carreira, Finanças', name: 'area_of_life', type: 'text' }]
  },
  {
    id: 'motivational-speech-gen',
    name: 'Discurso Motivacional',
    description: 'Inspirando pessoas a agir.',
    icon: 'Mic',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um discurso motivacional curto para {audience} sobre {topic}.',
    inputs: [
      { label: 'Público', name: 'audience', type: 'text' },
      { label: 'Tópico', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'language-phrasebook-gen',
    name: 'Guia de Frases de Viagem',
    description: 'Frases essenciais em qualquer língua.',
    icon: 'Languages',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um guia com as 10 frases mais importantes em {language} para um turista.',
    inputs: [{ label: 'Idioma', name: 'language', type: 'text' }]
  },
  // --- SAÚDE & BEM-ESTAR ---
  {
    id: 'health-diet-plan',
    name: 'Plano de Dieta Personalizado',
    description: 'Sugestões de refeições baseadas em seus objetivos.',
    icon: 'Apple',
    category: 'Saúde & Bem-estar',
    prompt: 'Crie um plano de dieta de {days} dias para {goal}. Restrições: {restrictions}.',
    inputs: [
      { label: 'Objetivo', placeholder: 'Ex: Perda de peso, Ganho muscular', name: 'goal', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Restrições Alimentares', placeholder: 'Ex: Vegano, Sem glúten', name: 'restrictions', type: 'text' }
    ]
  },
  {
    id: 'health-workout-routine',
    name: 'Rotina de Treino em Casa',
    description: 'Exercícios sem equipamentos para fazer em qualquer lugar.',
    icon: 'Dumbbell',
    category: 'Saúde & Bem-estar',
    prompt: 'Crie uma rotina de treino de {duration} minutos focada em {focus}. Nível: {level}.',
    inputs: [
      { label: 'Foco do Treino', placeholder: 'Ex: Cardio, Força, Flexibilidade', name: 'focus', type: 'text' },
      { label: 'Duração (Minutos)', name: 'duration', type: 'text' },
      { label: 'Nível', name: 'level', type: 'select', options: ['Iniciante', 'Intermediário', 'Avançado'] }
    ]
  },
  {
    id: 'health-meditation-guide',
    name: 'Guia de Meditação Guiada',
    description: 'Roteiros para relaxamento e foco.',
    icon: 'Wind',
    category: 'Saúde & Bem-estar',
    prompt: 'Escreva um roteiro de meditação guiada de {minutes} minutos para {purpose}.',
    inputs: [
      { label: 'Propósito', placeholder: 'Ex: Reduzir ansiedade, Melhorar o sono', name: 'purpose', type: 'text' },
      { label: 'Duração (Minutos)', name: 'minutes', type: 'text' }
    ]
  },
  {
    id: 'health-sleep-tips',
    name: 'Dicas para Melhorar o Sono',
    description: 'Hábitos para uma noite de descanso perfeita.',
    icon: 'Moon',
    category: 'Saúde & Bem-estar',
    prompt: 'Dê 7 dicas práticas para melhorar a qualidade do sono de alguém que sofre de {problem}.',
    inputs: [{ label: 'Problema de Sono', placeholder: 'Ex: Insônia, Sono agitado', name: 'problem', type: 'text' }]
  },
  {
    id: 'health-mental-health-tips',
    name: 'Dicas de Saúde Mental',
    description: 'Estratégias para o bem-estar emocional.',
    icon: 'Heart',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira 5 exercícios diários para melhorar a saúde mental e reduzir o estresse no trabalho de um {profession}.',
    inputs: [{ label: 'Sua Profissão', name: 'profession', type: 'text' }]
  },
  // --- EDUCAÇÃO & APRENDIZADO ---
  {
    id: 'edu-study-schedule',
    name: 'Cronograma de Estudos',
    description: 'Organize seu tempo para aprender mais.',
    icon: 'Calendar',
    category: 'Educação & Aprendizado',
    prompt: 'Crie um cronograma de estudos semanal para a matéria {subject}. Objetivo: {goal}. Disponibilidade: {hours} horas por dia.',
    inputs: [
      { label: 'Matéria/Assunto', name: 'subject', type: 'text' },
      { label: 'Objetivo', placeholder: 'Ex: Passar no ENEM, Concurso Público', name: 'goal', type: 'text' },
      { label: 'Horas Disponíveis/Dia', name: 'hours', type: 'text' }
    ]
  },
  {
    id: 'edu-summary-gen',
    name: 'Resumidor de Textos Acadêmicos',
    description: 'Transforme textos longos em pontos-chave.',
    icon: 'FileText',
    category: 'Educação & Aprendizado',
    prompt: 'Resuma o seguinte texto acadêmico em 5 pontos principais: {text}.',
    inputs: [{ label: 'Texto para Resumir', name: 'text', type: 'textarea' }]
  },
  {
    id: 'edu-flashcards-gen',
    name: 'Gerador de Flashcards',
    description: 'Crie perguntas e respostas para memorização.',
    icon: 'Layers',
    category: 'Educação & Aprendizado',
    prompt: 'Crie 10 flashcards (Pergunta e Resposta) sobre o tema {topic}.',
    inputs: [{ label: 'Tema', name: 'topic', type: 'text' }]
  },
  {
    id: 'edu-essay-outline',
    name: 'Estrutura de Redação',
    description: 'Esboços para redações nota 1000.',
    icon: 'PenTool',
    category: 'Educação & Aprendizado',
    prompt: 'Crie a estrutura (Introdução, 2 parágrafos de Desenvolvimento e Conclusão) para uma redação sobre o tema: {theme}.',
    inputs: [{ label: 'Tema da Redação', name: 'theme', type: 'text' }]
  },
  {
    id: 'edu-language-vocab',
    name: 'Vocabulário por Contexto',
    description: 'Aprenda palavras novas em situações reais.',
    icon: 'Languages',
    category: 'Educação & Aprendizado',
    prompt: 'Gere uma lista de 20 palavras essenciais em {language} para a situação: {context}.',
    inputs: [
      { label: 'Idioma', name: 'language', type: 'text' },
      { label: 'Contexto', placeholder: 'Ex: No aeroporto, Em um restaurante', name: 'context', type: 'text' }
    ]
  },
  // --- IMOBILIÁRIO & ARQUITETURA ---
  {
    id: 'real-estate-listing',
    name: 'Descrição de Imóvel',
    description: 'Anúncios persuasivos para vender ou alugar.',
    icon: 'Home',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Escreva uma descrição atraente para o anúncio de um(a) {property_type} localizado(a) em {location}. Características: {features}.',
    inputs: [
      { label: 'Tipo de Imóvel', placeholder: 'Ex: Apartamento, Casa de praia', name: 'property_type', type: 'text' },
      { label: 'Localização', name: 'location', type: 'text' },
      { label: 'Características Principais', placeholder: 'Ex: 3 quartos, suíte, varanda gourmet', name: 'features', type: 'textarea' }
    ]
  },
  {
    id: 'real-estate-investment',
    name: 'Análise de Investimento Imobiliário',
    description: 'Avalie a viabilidade de um negócio.',
    icon: 'TrendingUp',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Analise o potencial de investimento de um imóvel em {location} com valor de {price}. Considere o mercado atual.',
    inputs: [
      { label: 'Localização', name: 'location', type: 'text' },
      { label: 'Valor do Imóvel', name: 'price', type: 'text' }
    ]
  },
  {
    id: 'arch-interior-design-tips',
    name: 'Dicas de Design de Interiores',
    description: 'Sugestões para decorar e otimizar espaços.',
    icon: 'Palette',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Dê 5 dicas de design de interiores para um(a) {room} de estilo {style}.',
    inputs: [
      { label: 'Cômodo', placeholder: 'Ex: Sala de estar pequena, Quarto de casal', name: 'room', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Moderno', 'Industrial', 'Escandinavo', 'Boho', 'Minimalista'] }
    ]
  },
  {
    id: 'arch-renovation-plan',
    name: 'Plano de Reforma',
    description: 'Passo a passo para sua obra.',
    icon: 'Hammer',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Crie um plano de etapas para a reforma de um(a) {area}. Orçamento: {budget}.',
    inputs: [
      { label: 'Área da Reforma', placeholder: 'Ex: Cozinha, Banheiro social', name: 'area', type: 'text' },
      { label: 'Orçamento Estimado', name: 'budget', type: 'text' }
    ]
  },
  // --- JURÍDICO & COMPLIANCE ---
  {
    id: 'legal-contract-summary',
    name: 'Resumo de Contrato',
    description: 'Entenda as cláusulas principais rapidamente.',
    icon: 'Gavel',
    category: 'Jurídico & Compliance',
    prompt: 'Resuma os pontos principais e possíveis riscos deste contrato: {contract_text}.',
    inputs: [{ label: 'Texto do Contrato', name: 'contract_text', type: 'textarea' }]
  },
  {
    id: 'legal-privacy-policy',
    name: 'Gerador de Política de Privacidade',
    description: 'Esboços para sites e aplicativos.',
    icon: 'Shield',
    category: 'Jurídico & Compliance',
    prompt: 'Gere um esboço de Política de Privacidade para o site {site_name} que coleta {data_collected}.',
    inputs: [
      { label: 'Nome do Site/App', name: 'site_name', type: 'text' },
      { label: 'Dados Coletados', placeholder: 'Ex: Nome, E-mail, Cookies', name: 'data_collected', type: 'text' }
    ]
  },
  {
    id: 'legal-terms-of-service',
    name: 'Termos de Uso',
    description: 'Regras para sua plataforma digital.',
    icon: 'FileText',
    category: 'Jurídico & Compliance',
    prompt: 'Crie um esboço de Termos de Uso para uma plataforma de {platform_type}.',
    inputs: [{ label: 'Tipo de Plataforma', placeholder: 'Ex: E-commerce, Rede Social', name: 'platform_type', type: 'text' }]
  },
  {
    id: 'legal-compliance-checklist',
    name: 'Checklist de Compliance LGPD',
    description: 'Verifique se sua empresa está conforme a lei.',
    icon: 'CheckSquare',
    category: 'Jurídico & Compliance',
    prompt: 'Gere um checklist de 10 pontos para conformidade com a LGPD em uma empresa de {industry}.',
    inputs: [{ label: 'Setor da Empresa', name: 'industry', type: 'text' }]
  },
  // --- GASTRONOMIA & CULINÁRIA ---
  {
    id: 'food-recipe-gen',
    name: 'Criador de Receitas Criativas',
    description: 'Novos pratos com ingredientes inusitados.',
    icon: 'Utensils',
    category: 'Gastronomia & Culinária',
    prompt: 'Crie uma receita gourmet usando {ingredients}. Nome do prato: {dish_name}.',
    inputs: [
      { label: 'Ingredientes Base', name: 'ingredients', type: 'text' },
      { label: 'Nome Sugerido (Opcional)', name: 'dish_name', type: 'text' }
    ]
  },
  {
    id: 'food-menu-planner',
    name: 'Planejador de Cardápio Semanal',
    description: 'Refeições variadas para toda a semana.',
    icon: 'List',
    category: 'Gastronomia & Culinária',
    prompt: 'Crie um cardápio semanal (Almoço e Jantar) para uma família de {people} pessoas. Preferência: {preference}.',
    inputs: [
      { label: 'Número de Pessoas', name: 'people', type: 'text' },
      { label: 'Preferência Alimentar', placeholder: 'Ex: Saudável, Econômica, Italiana', name: 'preference', type: 'text' }
    ]
  },
  {
    id: 'food-wine-pairing',
    name: 'Harmonização de Vinhos',
    description: 'O vinho certo para cada prato.',
    icon: 'Wine',
    category: 'Gastronomia & Culinária',
    prompt: 'Sugira 3 tipos de vinhos que harmonizam perfeitamente com o prato: {dish}. Explique o porquê.',
    inputs: [{ label: 'Prato Principal', name: 'dish', type: 'text' }]
  },
  {
    id: 'food-restaurant-review',
    name: 'Gerador de Review de Restaurante',
    description: 'Escreva críticas gastronômicas profissionais.',
    icon: 'Star',
    category: 'Gastronomia & Culinária',
    prompt: 'Escreva uma crítica gastronômica para o restaurante {restaurant_name}. Prato provado: {dish}. Nota: {rating}/5.',
    inputs: [
      { label: 'Nome do Restaurante', name: 'restaurant_name', type: 'text' },
      { label: 'Prato Provado', name: 'dish', type: 'text' },
      { label: 'Nota', name: 'rating', type: 'select', options: ['1', '2', '3', '4', '5'] }
    ]
  },
  // --- MAIS IMAGENS AI ---
  {
    id: 'ai-fantasy-creature',
    name: 'Criatura de Fantasia AI',
    description: 'Design de monstros e seres mágicos.',
    icon: 'Ghost',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma criatura de fantasia que é uma mistura de {animal1} e {animal2}. Estilo {style}, ambiente {environment}.',
    inputs: [
      { label: 'Animal 1', name: 'animal1', type: 'text' },
      { label: 'Animal 2', name: 'animal2', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Realista', 'Ilustração', '3D Render'] },
      { label: 'Ambiente', name: 'environment', type: 'text' }
    ]
  },
  {
    id: 'ai-cyberpunk-vehicle',
    name: 'Veículo Futurista AI',
    description: 'Carros e naves do futuro.',
    icon: 'Car',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um veículo futurista de {type} no estilo cyberpunk. Cores {colors}, luzes neon, alta tecnologia.',
    inputs: [
      { label: 'Tipo de Veículo', placeholder: 'Ex: Carro voador, Moto urbana', name: 'type', type: 'text' },
      { label: 'Cores', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-pixel-art-portrait',
    name: 'Retrato Pixel Art AI',
    description: 'Avatares estilo jogos clássicos.',
    icon: 'User',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um retrato em pixel art de {subject}. Estilo {bit_style}, fundo {bg_color}.',
    inputs: [
      { label: 'Assunto', placeholder: 'Ex: Um pirata, Uma astronauta', name: 'subject', type: 'text' },
      { label: 'Estilo', name: 'bit_style', type: 'select', options: ['8-bit', '16-bit', '32-bit'] },
      { label: 'Cor do Fundo', name: 'bg_color', type: 'text' }
    ]
  },
  {
    id: 'ai-watercolor-animal',
    name: 'Animal em Aquarela AI',
    description: 'Pinturas fluidas e delicadas.',
    icon: 'Palette',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma pintura em aquarela de um {animal}. Cores suaves, estilo artístico fluido, fundo branco.',
    inputs: [{ label: 'Animal', name: 'animal', type: 'text' }]
  },
  {
    id: 'ai-3d-isometric-room',
    name: 'Quarto Isométrico 3D',
    description: 'Design de interiores estilizado.',
    icon: 'Box',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um quarto isométrico 3D de {room_type}. Estilo {style}, iluminação suave, renderização limpa.',
    inputs: [
      { label: 'Tipo de Quarto', placeholder: 'Ex: Quarto de gamer, Escritório minimalista', name: 'room_type', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Moderno', 'Retrô', 'Cyberpunk', 'Cozy'] }
    ]
  },
  // --- MAIS MARKETING & SOCIAL ---
  {
    id: 'social-twitter-thread',
    name: 'Thread para Twitter (X)',
    description: 'Conteúdo em série para viralizar.',
    icon: 'Twitter',
    category: 'Marketing & Social',
    prompt: 'Crie uma thread de 7 tweets sobre {topic}. O primeiro tweet deve ser um gancho irresistível.',
    inputs: [{ label: 'Tópico da Thread', name: 'topic', type: 'text' }]
  },
  {
    id: 'social-tiktok-script',
    name: 'Roteiro para TikTok',
    description: 'Vídeos curtos e dinâmicos.',
    icon: 'Video',
    category: 'Marketing & Social',
    prompt: 'Escreva um roteiro de 30 segundos para um TikTok sobre {topic}. Inclua indicações de cena e texto na tela.',
    inputs: [{ label: 'Tópico do Vídeo', name: 'topic', type: 'text' }]
  },
  {
    id: 'social-linkedin-post',
    name: 'Post para LinkedIn Profissional',
    description: 'Autoridade e networking.',
    icon: 'Linkedin',
    category: 'Marketing & Social',
    prompt: 'Escreva um post para o LinkedIn sobre {topic}. O tom deve ser profissional e inspirador.',
    inputs: [{ label: 'Tópico do Post', name: 'topic', type: 'text' }]
  },
  {
    id: 'social-instagram-caption',
    name: 'Legenda para Instagram',
    description: 'Engajamento e estilo para suas fotos.',
    icon: 'Instagram',
    category: 'Marketing & Social',
    prompt: 'Escreva uma legenda criativa para uma foto de {photo_desc}. Estilo {style}. Inclua hashtags.',
    inputs: [
      { label: 'O que tem na foto?', name: 'photo_desc', type: 'text' },
      { label: 'Estilo da Legenda', name: 'style', type: 'select', options: ['Engraçada', 'Inspiradora', 'Minimalista', 'Informativa'] }
    ]
  },
  {
    id: 'social-youtube-script',
    name: 'Roteiro para Vídeo de YouTube',
    description: 'Estrutura completa para seus vídeos.',
    icon: 'Youtube',
    category: 'Marketing & Social',
    prompt: 'Crie um roteiro completo para um vídeo de YouTube sobre {topic}. Inclua Introdução, Conteúdo e CTA.',
    inputs: [{ label: 'Tópico do Vídeo', name: 'topic', type: 'text' }]
  },
  // --- MAIS NEGÓCIOS & VENDAS ---
  {
    id: 'biz-elevator-pitch',
    name: 'Elevator Pitch',
    description: 'Sua ideia de negócio em 30 segundos.',
    icon: 'Zap',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um elevator pitch de 30 segundos para a startup {startup_name} que resolve o problema {problem}.',
    inputs: [
      { label: 'Nome da Startup', name: 'startup_name', type: 'text' },
      { label: 'Problema que Resolve', name: 'problem', type: 'text' }
    ]
  },
  {
    id: 'biz-sales-email',
    name: 'E-mail de Vendas Frio',
    description: 'Abordagem direta para novos clientes.',
    icon: 'Mail',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um e-mail de vendas frio para oferecer {product} para {target_audience}. Foque no benefício {benefit}.',
    inputs: [
      { label: 'Produto/Serviço', name: 'product', type: 'text' },
      { label: 'Público Alvo', name: 'target_audience', type: 'text' },
      { label: 'Principal Benefício', name: 'benefit', type: 'text' }
    ]
  },
  {
    id: 'biz-swot-analysis',
    name: 'Análise SWOT',
    description: 'Forças, Fraquezas, Oportunidades e Ameaças.',
    icon: 'BarChart',
    category: 'Negócios & Vendas',
    prompt: 'Realize uma análise SWOT para a empresa {company_name} que atua no setor de {industry}.',
    inputs: [
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' },
      { label: 'Setor', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'biz-okr-gen',
    name: 'Gerador de OKRs',
    description: 'Objetivos e Resultados Chave.',
    icon: 'Target',
    category: 'Negócios & Vendas',
    prompt: 'Crie 3 Objetivos e 3 Resultados Chave (KRs) para o time de {team} para o próximo trimestre.',
    inputs: [{ label: 'Time/Departamento', name: 'team', type: 'text' }]
  },
  {
    id: 'biz-job-description',
    name: 'Descrição de Vaga de Emprego',
    description: 'Atraia os melhores talentos.',
    icon: 'Users',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma descrição de vaga para o cargo de {job_title}. Inclua responsabilidades e requisitos.',
    inputs: [{ label: 'Cargo', name: 'job_title', type: 'text' }]
  },
  // --- MAIS TECNOLOGIA & CÓDIGO ---
  {
    id: 'tech-sql-gen',
    name: 'Gerador de Query SQL',
    description: 'Queries complexas sem esforço.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Escreva uma query SQL para {task} considerando as tabelas {tables}.',
    inputs: [
      { label: 'Tarefa', placeholder: 'Ex: Selecionar usuários que compraram nos últimos 30 dias', name: 'task', type: 'text' },
      { label: 'Tabelas Envolvidas', name: 'tables', type: 'text' }
    ]
  },
  {
    id: 'tech-regex-gen',
    name: 'Gerador de Regex',
    description: 'Expressões regulares simplificadas.',
    icon: 'Search',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma expressão regular para validar {requirement}. Explique como ela funciona.',
    inputs: [{ label: 'Requisito de Validação', placeholder: 'Ex: E-mail, Senha forte, CPF', name: 'requirement', type: 'text' }]
  },
  {
    id: 'tech-readme-gen',
    name: 'Gerador de README.md',
    description: 'Documentação profissional para seu projeto.',
    icon: 'FileCode',
    category: 'Tecnologia & Código',
    prompt: 'Crie um arquivo README.md completo para o projeto {project_name} que faz {description}.',
    inputs: [
      { label: 'Nome do Projeto', name: 'project_name', type: 'text' },
      { label: 'Descrição Curta', name: 'description', type: 'text' }
    ]
  },
  {
    id: 'tech-dockerfile-gen',
    name: 'Gerador de Dockerfile',
    description: 'Containerize sua aplicação.',
    icon: 'Box',
    category: 'Tecnologia & Código',
    prompt: 'Crie um Dockerfile para uma aplicação {app_type} usando a imagem base {base_image}.',
    inputs: [
      { label: 'Tipo de Aplicação', placeholder: 'Ex: Node.js, Python Flask', name: 'app_type', type: 'text' },
      { label: 'Imagem Base', name: 'base_image', type: 'text' }
    ]
  },
  {
    id: 'tech-git-commit-gen',
    name: 'Gerador de Mensagem de Commit',
    description: 'Siga o padrão Conventional Commits.',
    icon: 'GitBranch',
    category: 'Tecnologia & Código',
    prompt: 'Escreva uma mensagem de commit profissional para as seguintes mudanças: {changes}.',
    inputs: [{ label: 'Mudanças Realizadas', name: 'changes', type: 'textarea' }]
  },
  // --- MAIS CRIATIVO & PESSOAL ---
  {
    id: 'creative-short-story',
    name: 'Gerador de Contos Curtos',
    description: 'Histórias rápidas para ler e compartilhar.',
    icon: 'Book',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um conto curto de {genre} sobre {topic}.',
    inputs: [
      { label: 'Gênero', name: 'genre', type: 'select', options: ['Ficção Científica', 'Fantasia', 'Suspense', 'Romance'] },
      { label: 'Tópico/Ideia', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'creative-poem-gen',
    name: 'Gerador de Poemas',
    description: 'Versos e rimas sob medida.',
    icon: 'Feather',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um poema sobre {subject} no estilo {style}.',
    inputs: [
      { label: 'Assunto', name: 'subject', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'select', options: ['Soneto', 'Verso Livre', 'Haiku'] }
    ]
  },
  {
    id: 'creative-song-lyrics',
    name: 'Letras de Música',
    description: 'Componha sua próxima canção.',
    icon: 'Music',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva a letra de uma música de {genre} sobre {theme}. Inclua Verso e Refrão.',
    inputs: [
      { label: 'Gênero Musical', name: 'genre', type: 'text' },
      { label: 'Tema', name: 'theme', type: 'text' }
    ]
  },
  {
    id: 'creative-gift-ideas',
    name: 'Ideias de Presentes',
    description: 'O presente perfeito para qualquer um.',
    icon: 'Gift',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 5 ideias de presentes para {person} que gosta de {interests}. Orçamento: {budget}.',
    inputs: [
      { label: 'Para quem?', name: 'person', type: 'text' },
      { label: 'Interesses', name: 'interests', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'creative-travel-itinerary',
    name: 'Roteiro de Viagem',
    description: 'Planeje sua próxima aventura.',
    icon: 'Map',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um roteiro de viagem de {days} dias para {destination} focado em {interests}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Interesses', name: 'interests', type: 'text' }
    ]
  },
  // --- MODA & ESTILO ---
  {
    id: 'fashion-outfit-gen',
    name: 'Gerador de Outfits',
    description: 'Combine peças para o look perfeito.',
    icon: 'Shirt',
    category: 'Moda & Estilo',
    prompt: 'Sugira 3 combinações de roupas para a ocasião {occasion} considerando o estilo {style}.',
    inputs: [
      { label: 'Ocasião', placeholder: 'Ex: Casamento, Entrevista de emprego, Date', name: 'occasion', type: 'text' },
      { label: 'Seu Estilo', name: 'style', type: 'select', options: ['Casual', 'Formal', 'Streetwear', 'Vintage', 'Minimalista'] }
    ]
  },
  {
    id: 'fashion-trend-report',
    name: 'Relatório de Tendências',
    description: 'O que está em alta no mundo da moda.',
    icon: 'TrendingUp',
    category: 'Moda & Estilo',
    prompt: 'Gere um relatório sobre as principais tendências de moda para a estação {season} de {year}.',
    inputs: [
      { label: 'Estação', name: 'season', type: 'select', options: ['Primavera/Verão', 'Outono/Inverno'] },
      { label: 'Ano', name: 'year', type: 'text' }
    ]
  },
  {
    id: 'fashion-capsule-wardrobe',
    name: 'Guarda-roupa Cápsula',
    description: 'Menos peças, mais combinações.',
    icon: 'Box',
    category: 'Moda & Estilo',
    prompt: 'Crie uma lista de 15 peças essenciais para um guarda-roupa cápsula de estilo {style}.',
    inputs: [{ label: 'Estilo', name: 'style', type: 'text' }]
  },
  {
    id: 'fashion-skincare-routine',
    name: 'Rotina de Skincare',
    description: 'Cuidados para uma pele radiante.',
    icon: 'Sparkles',
    category: 'Moda & Estilo',
    prompt: 'Crie uma rotina de skincare (Manhã e Noite) para o tipo de pele {skin_type}. Foco: {focus}.',
    inputs: [
      { label: 'Tipo de Pele', name: 'skin_type', type: 'select', options: ['Oleosa', 'Seca', 'Mista', 'Sensível'] },
      { label: 'Foco', placeholder: 'Ex: Anti-idade, Acne, Hidratação', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'fashion-brand-name-gen',
    name: 'Nomes para Marcas de Moda',
    description: 'Identidade para sua nova etiqueta.',
    icon: 'Tag',
    category: 'Moda & Estilo',
    prompt: 'Sugira 10 nomes criativos e elegantes para uma marca de {clothing_type} com vibe {vibe}.',
    inputs: [
      { label: 'Tipo de Roupa', placeholder: 'Ex: Moda praia, Lingerie, Streetwear', name: 'clothing_type', type: 'text' },
      { label: 'Vibe da Marca', placeholder: 'Ex: Luxuosa, Urbana, Sustentável', name: 'vibe', type: 'text' }
    ]
  },
  // --- ESPORTES & FITNESS ---
  {
    id: 'fitness-marathon-prep',
    name: 'Preparação para Maratona',
    description: 'Planos de corrida para todos os níveis.',
    icon: 'Activity',
    category: 'Esportes & Fitness',
    prompt: 'Crie um plano de treinamento de 12 semanas para correr {distance}km. Nível atual: {level}.',
    inputs: [
      { label: 'Distância Alvo (km)', name: 'distance', type: 'text' },
      { label: 'Nível Atual', name: 'level', type: 'select', options: ['Sedentário', 'Iniciante', 'Intermediário'] }
    ]
  },
  {
    id: 'fitness-yoga-sequence',
    name: 'Sequência de Yoga',
    description: 'Posturas para equilíbrio e força.',
    icon: 'Wind',
    category: 'Esportes & Fitness',
    prompt: 'Crie uma sequência de Yoga de {minutes} minutos para {goal}.',
    inputs: [
      { label: 'Objetivo', placeholder: 'Ex: Flexibilidade, Alívio de estresse, Força', name: 'goal', type: 'text' },
      { label: 'Duração (Minutos)', name: 'minutes', type: 'text' }
    ]
  },
  {
    id: 'fitness-supplements-guide',
    name: 'Guia de Suplementação',
    description: 'O que tomar para potencializar resultados.',
    icon: 'Pill',
    category: 'Esportes & Fitness',
    prompt: 'Explique os benefícios e como usar os suplementos {supplements} para quem busca {goal}.',
    inputs: [
      { label: 'Suplementos', placeholder: 'Ex: Creatina, Whey Protein', name: 'supplements', type: 'text' },
      { label: 'Objetivo', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'fitness-crossfit-wod',
    name: 'Gerador de WOD (Crossfit)',
    description: 'Treinos intensos e variados.',
    icon: 'Zap',
    category: 'Esportes & Fitness',
    prompt: 'Gere um treino WOD de Crossfit estilo {style} focado em {focus}.',
    inputs: [
      { label: 'Estilo', name: 'style', type: 'select', options: ['AMRAP', 'EMOM', 'For Time', 'Tabata'] },
      { label: 'Foco', placeholder: 'Ex: Full Body, Upper Body, Cardio', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'fitness-recovery-tips',
    name: 'Dicas de Recuperação Pós-Treino',
    description: 'Recupere seus músculos mais rápido.',
    icon: 'RefreshCw',
    category: 'Esportes & Fitness',
    prompt: 'Dê 5 dicas essenciais de recuperação muscular para quem pratica {sport} intensamente.',
    inputs: [{ label: 'Esporte/Atividade', name: 'sport', type: 'text' }]
  },
  // --- FINANÇAS PESSOAIS ---
  {
    id: 'finance-budget-planner',
    name: 'Planejador de Orçamento Mensal',
    description: 'Controle seus gastos e economize.',
    icon: 'DollarSign',
    category: 'Finanças Pessoais',
    prompt: 'Crie uma estrutura de orçamento mensal para uma renda de {income}. Prioridade: {priority}.',
    inputs: [
      { label: 'Renda Mensal', name: 'income', type: 'text' },
      { label: 'Prioridade', placeholder: 'Ex: Economizar para viagem, Pagar dívidas', name: 'priority', type: 'text' }
    ]
  },
  {
    id: 'finance-investment-basics',
    name: 'Guia de Investimentos para Iniciantes',
    description: 'Comece a investir com segurança.',
    icon: 'TrendingUp',
    category: 'Finanças Pessoais',
    prompt: 'Explique como funcionam os investimentos em {asset_type} para quem tem {budget} para começar.',
    inputs: [
      { label: 'Tipo de Ativo', placeholder: 'Ex: Tesouro Direto, Ações, FIIs', name: 'asset_type', type: 'text' },
      { label: 'Valor Inicial', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'finance-debt-repayment',
    name: 'Plano de Quitação de Dívidas',
    description: 'Saia do vermelho estrategicamente.',
    icon: 'Shield',
    category: 'Finanças Pessoais',
    prompt: 'Crie um plano de quitação para dívidas que somam {total_debt}. Método sugerido: {method}.',
    inputs: [
      { label: 'Total das Dívidas', name: 'total_debt', type: 'text' },
      { label: 'Método Preferido', name: 'method', type: 'select', options: ['Bola de Neve', 'Avalanche'] }
    ]
  },
  {
    id: 'finance-savings-challenge',
    name: 'Desafio de Economia',
    description: 'Metas divertidas para juntar dinheiro.',
    icon: 'Trophy',
    category: 'Finanças Pessoais',
    prompt: 'Crie um desafio de economia de {weeks} semanas para juntar {target_amount}.',
    inputs: [
      { label: 'Semanas', name: 'weeks', type: 'text' },
      { label: 'Valor Alvo', name: 'target_amount', type: 'text' }
    ]
  },
  {
    id: 'finance-tax-tips',
    name: 'Dicas para Imposto de Renda',
    description: 'Não caia na malha fina.',
    icon: 'FileText',
    category: 'Finanças Pessoais',
    prompt: 'Dê 5 dicas essenciais para a declaração de IR de um {profile}.',
    inputs: [{ label: 'Seu Perfil', placeholder: 'Ex: Autônomo, CLT com dependentes', name: 'profile', type: 'text' }]
  },
  // --- RELACIONAMENTOS & SOCIAL ---
  {
    id: 'social-date-ideas',
    name: 'Ideias de Encontros (Dates)',
    description: 'Saia da rotina com seu parceiro(a).',
    icon: 'Heart',
    category: 'Relacionamentos & Social',
    prompt: 'Sugira 3 ideias de encontros criativos em {location} com orçamento {budget}.',
    inputs: [
      { label: 'Localização/Vibe', placeholder: 'Ex: Ao ar livre, Em casa', name: 'location', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'select', options: ['Barato', 'Moderado', 'Luxuoso'] }
    ]
  },
  {
    id: 'social-wedding-vows',
    name: 'Gerador de Votos de Casamento',
    description: 'Palavras emocionantes para o grande dia.',
    icon: 'Feather',
    category: 'Relacionamentos & Social',
    prompt: 'Escreva votos de casamento emocionantes para {partner_name}. Mencione {memory}.',
    inputs: [
      { label: 'Nome do Parceiro(a)', name: 'partner_name', type: 'text' },
      { label: 'Uma memória especial', name: 'memory', type: 'textarea' }
    ]
  },
  {
    id: 'social-conflict-resolution',
    name: 'Dicas de Resolução de Conflitos',
    description: 'Melhore a comunicação em seus relacionamentos.',
    icon: 'MessageCircle',
    category: 'Relacionamentos & Social',
    prompt: 'Dê 3 conselhos de comunicação não-violenta para resolver um conflito sobre {topic} com {person}.',
    inputs: [
      { label: 'Tópico do Conflito', name: 'topic', type: 'text' },
      { label: 'Com quem?', placeholder: 'Ex: Cônjuge, Amigo, Familiar', name: 'person', type: 'text' }
    ]
  },
  {
    id: 'social-party-games',
    name: 'Jogos para Festas e Grupos',
    description: 'Quebre o gelo e divirta-se.',
    icon: 'Gamepad2',
    category: 'Relacionamentos & Social',
    prompt: 'Sugira 3 jogos divertidos para um grupo de {people_count} pessoas em uma {event_type}.',
    inputs: [
      { label: 'Número de Pessoas', name: 'people_count', type: 'text' },
      { label: 'Tipo de Evento', placeholder: 'Ex: Churrasco, Festa de aniversário', name: 'event_type', type: 'text' }
    ]
  },
  {
    id: 'social-gift-thank-you',
    name: 'Mensagem de Agradecimento',
    description: 'Seja gentil e grato.',
    icon: 'Smile',
    category: 'Relacionamentos & Social',
    prompt: 'Escreva uma mensagem carinhosa de agradecimento para {person} pelo presente {gift}.',
    inputs: [
      { label: 'Para quem?', name: 'person', type: 'text' },
      { label: 'Qual foi o presente?', name: 'gift', type: 'text' }
    ]
  },
  // --- CARREIRA & PRODUTIVIDADE ---
  {
    id: 'career-resume-bullets',
    name: 'Bullet Points para Currículo',
    description: 'Destaque suas conquistas profissionalmente.',
    icon: 'CheckCircle2',
    category: 'Carreira & Produtividade',
    prompt: 'Escreva 3 bullet points impactantes para a experiência de {job_title} focados em {achievement}.',
    inputs: [
      { label: 'Cargo', name: 'job_title', type: 'text' },
      { label: 'Conquista/Tarefa', name: 'achievement', type: 'textarea' }
    ]
  },
  {
    id: 'career-cover-letter',
    name: 'Carta de Apresentação',
    description: 'Convença o recrutador a te contratar.',
    icon: 'FileText',
    category: 'Carreira & Produtividade',
    prompt: 'Escreva uma carta de apresentação para a vaga de {job_title} na empresa {company}. Meus diferenciais: {skills}.',
    inputs: [
      { label: 'Vaga', name: 'job_title', type: 'text' },
      { label: 'Empresa', name: 'company', type: 'text' },
      { label: 'Principais Habilidades', name: 'skills', type: 'textarea' }
    ]
  },
  {
    id: 'career-interview-prep',
    name: 'Preparação para Entrevista',
    description: 'Respostas para as perguntas mais difíceis.',
    icon: 'Users',
    category: 'Carreira & Produtividade',
    prompt: 'Gere 5 perguntas prováveis e sugestões de respostas para uma entrevista de {job_title}.',
    inputs: [{ label: 'Cargo', name: 'job_title', type: 'text' }]
  },
  {
    id: 'career-productivity-hacks',
    name: 'Hacks de Produtividade',
    description: 'Trabalhe menos e entregue mais.',
    icon: 'Zap',
    category: 'Carreira & Produtividade',
    prompt: 'Sugira 3 técnicas de produtividade para um {profession} que lida com {problem}.',
    inputs: [
      { label: 'Sua Profissão', name: 'profession', type: 'text' },
      { label: 'Seu Maior Problema', placeholder: 'Ex: Procrastinação, Muitas reuniões', name: 'problem', type: 'text' }
    ]
  },
  {
    id: 'career-linkedin-headline',
    name: 'Headline do LinkedIn',
    description: 'Seja encontrado pelos recrutadores.',
    icon: 'Linkedin',
    category: 'Carreira & Produtividade',
    prompt: 'Crie 3 opções de headline para o LinkedIn para um {profession} especialista em {specialty}.',
    inputs: [
      { label: 'Profissão', name: 'profession', type: 'text' },
      { label: 'Especialidade', name: 'specialty', type: 'text' }
    ]
  },
  // --- MAIS SAÚDE & BEM-ESTAR ---
  {
    id: 'health-detox-juice',
    name: 'Receitas de Suco Detox',
    description: 'Energia e limpeza para o corpo.',
    icon: 'Utensils',
    category: 'Saúde & Bem-estar',
    prompt: 'Crie uma receita de suco detox focada em {goal} usando {ingredients}.',
    inputs: [
      { label: 'Objetivo', placeholder: 'Ex: Energia, Digestão', name: 'goal', type: 'text' },
      { label: 'Ingredientes Preferidos', name: 'ingredients', type: 'text' }
    ]
  },
  {
    id: 'health-stretching-routine',
    name: 'Rotina de Alongamento',
    description: 'Melhore sua flexibilidade diária.',
    icon: 'Wind',
    category: 'Saúde & Bem-estar',
    prompt: 'Crie uma rotina de alongamento de 10 minutos para quem {activity}.',
    inputs: [{ label: 'O que você faz?', placeholder: 'Ex: Corre, Fica muito tempo sentado', name: 'activity', type: 'text' }]
  },
  {
    id: 'health-mental-break-ideas',
    name: 'Ideias de Pausas Mentais',
    description: 'Recarregue o cérebro durante o dia.',
    icon: 'Coffee',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira 5 atividades de 5 minutos para fazer uma pausa mental produtiva no trabalho.',
    inputs: []
  },
  {
    id: 'health-healthy-snack-ideas',
    name: 'Lanches Saudáveis Rápidos',
    description: 'Opções para quando a fome bater.',
    icon: 'Apple',
    category: 'Saúde & Bem-estar',
    prompt: 'Liste 5 lanches saudáveis que levam menos de 5 minutos para preparar.',
    inputs: []
  },
  {
    id: 'health-posture-exercises',
    name: 'Exercícios para Postura',
    description: 'Fortaleça as costas e melhore o alinhamento.',
    icon: 'Activity',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira 3 exercícios simples para melhorar a postura de quem tem {problem}.',
    inputs: [{ label: 'Problema', placeholder: 'Ex: Dor lombar, Ombros caídos', name: 'problem', type: 'text' }]
  },
  // --- MAIS EDUCAÇÃO & APRENDIZADO ---
  {
    id: 'edu-speed-reading-tips',
    name: 'Dicas de Leitura Dinâmica',
    description: 'Leia mais rápido e entenda melhor.',
    icon: 'Zap',
    category: 'Educação & Aprendizado',
    prompt: 'Dê 5 dicas práticas para aumentar a velocidade de leitura sem perder a compreensão.',
    inputs: []
  },
  {
    id: 'edu-critical-thinking',
    name: 'Exercícios de Pensamento Crítico',
    description: 'Desenvolva sua capacidade analítica.',
    icon: 'Brain',
    category: 'Educação & Aprendizado',
    prompt: 'Crie um exercício de pensamento crítico baseado no dilema: {dilemma}.',
    inputs: [{ label: 'Dilema/Situação', name: 'dilemma', type: 'textarea' }]
  },
  {
    id: 'edu-science-news-summary',
    name: 'Resumo de Notícias Científicas',
    description: 'Fique por dentro das descobertas.',
    icon: 'FlaskConical',
    category: 'Educação & Aprendizado',
    prompt: 'Resuma de forma simples e didática a recente descoberta científica sobre {topic}.',
    inputs: [{ label: 'Tópico Científico', name: 'topic', type: 'text' }]
  },
  {
    id: 'edu-mnemonic-gen',
    name: 'Gerador de Mnemônicos',
    description: 'Técnicas para nunca mais esquecer.',
    icon: 'Layers',
    category: 'Educação & Aprendizado',
    prompt: 'Crie um mnemônico criativo para memorizar a seguinte lista: {list}.',
    inputs: [{ label: 'Lista para Memorizar', name: 'list', type: 'textarea' }]
  },
  {
    id: 'edu-learning-pathway',
    name: 'Trilha de Aprendizagem',
    description: 'Do zero ao mestre em qualquer assunto.',
    icon: 'Map',
    category: 'Educação & Aprendizado',
    prompt: 'Crie uma trilha de aprendizagem passo a passo para dominar {skill}. Nível: {level}.',
    inputs: [
      { label: 'Habilidade', name: 'skill', type: 'text' },
      { label: 'Nível Desejado', name: 'level', type: 'select', options: ['Básico', 'Intermediário', 'Avançado'] }
    ]
  },
  // --- MAIS IMOBILIÁRIO & ARQUITETURA ---
  {
    id: 'real-estate-investment-roi',
    name: 'Calculadora de ROI Imobiliário',
    description: 'Estime o retorno do seu investimento.',
    icon: 'Calculator',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Calcule o ROI estimado para um imóvel de {price} com aluguel mensal de {rent}. Considere {expenses} de despesas.',
    inputs: [
      { label: 'Preço do Imóvel', name: 'price', type: 'text' },
      { label: 'Aluguel Mensal', name: 'rent', type: 'text' },
      { label: 'Despesas Mensais', name: 'expenses', type: 'text' }
    ]
  },
  {
    id: 'real-estate-mortgage-tips',
    name: 'Dicas de Financiamento',
    description: 'Como conseguir as melhores taxas.',
    icon: 'DollarSign',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Dê 5 dicas para conseguir as melhores condições de financiamento imobiliário para um perfil {profile}.',
    inputs: [{ label: 'Seu Perfil', placeholder: 'Ex: Jovem casal, Investidor', name: 'profile', type: 'text' }]
  },
  {
    id: 'arch-small-space-hacks',
    name: 'Hacks para Espaços Pequenos',
    description: 'Otimização máxima de cada metro quadrado.',
    icon: 'Layout',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Sugira 5 soluções criativas para otimizar o espaço em um(a) {room} de {size}m2.',
    inputs: [
      { label: 'Cômodo', name: 'room', type: 'text' },
      { label: 'Tamanho (m2)', name: 'size', type: 'text' }
    ]
  },
  {
    id: 'arch-color-palette-gen',
    name: 'Gerador de Paleta de Cores (Arquitetura)',
    description: 'Cores que harmonizam seu ambiente.',
    icon: 'Palette',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Crie uma paleta de 5 cores para um ambiente {vibe} focado no estilo {style}.',
    inputs: [
      { label: 'Vibe do Ambiente', placeholder: 'Ex: Relaxante, Energético', name: 'vibe', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'text' }
    ]
  },
  {
    id: 'real-estate-property-tax-guide',
    name: 'Guia de IPTU e Taxas',
    description: 'Entenda os custos extras do imóvel.',
    icon: 'FileText',
    category: 'Imobiliário & Arquitetura',
    prompt: 'Explique como funciona o cálculo de IPTU e taxas de transferência em {city}.',
    inputs: [{ label: 'Cidade', name: 'city', type: 'text' }]
  },
  // --- MAIS JURÍDICO & COMPLIANCE ---
  {
    id: 'legal-eviction-notice-tips',
    name: 'Dicas para Notificação de Despejo',
    description: 'Procedimentos legais corretos.',
    icon: 'Gavel',
    category: 'Jurídico & Compliance',
    prompt: 'Explique os requisitos legais para uma notificação de despejo por {reason} no Brasil.',
    inputs: [{ label: 'Motivo', placeholder: 'Ex: Falta de pagamento, Fim de contrato', name: 'reason', type: 'text' }]
  },
  {
    id: 'legal-small-claims-guide',
    name: 'Guia de Juizado Especial (Pequenas Causas)',
    description: 'Como agir sem advogado em casos simples.',
    icon: 'Scale',
    category: 'Jurídico & Compliance',
    prompt: 'Explique como entrar com uma ação no Juizado Especial Cível para o caso de {situation}.',
    inputs: [{ label: 'Situação', name: 'situation', type: 'textarea' }]
  },
  {
    id: 'legal-intellectual-property',
    name: 'Proteção de Propriedade Intelectual',
    description: 'Proteja suas criações artísticas e técnicas.',
    icon: 'Shield',
    category: 'Jurídico & Compliance',
    prompt: 'Explique as diferenças entre Patente, Direito Autoral e Registro de Marca para {product}.',
    inputs: [{ label: 'Sua Criação', name: 'product', type: 'text' }]
  },
  {
    id: 'legal-divorce-basics',
    name: 'Básico sobre Divórcio e Partilha',
    description: 'Informações iniciais sobre separação legal.',
    icon: 'Users',
    category: 'Jurídico & Compliance',
    prompt: 'Explique as diferenças entre divórcio consensual e litigioso no regime de {regime}.',
    inputs: [{ label: 'Regime de Bens', name: 'regime', type: 'select', options: ['Comunhão Parcial', 'Comunhão Total', 'Separação Total'] }]
  },
  {
    id: 'legal-tax-planning-biz',
    name: 'Planejamento Tributário para Empresas',
    description: 'Pague menos impostos legalmente.',
    icon: 'DollarSign',
    category: 'Jurídico & Compliance',
    prompt: 'Sugira estratégias básicas de planejamento tributário para uma empresa de {size} no regime {regime}.',
    inputs: [
      { label: 'Tamanho da Empresa', name: 'size', type: 'select', options: ['MEI', 'ME', 'EPP', 'Grande'] },
      { label: 'Regime Atual', name: 'regime', type: 'select', options: ['Simples Nacional', 'Lucro Presumido', 'Lucro Real'] }
    ]
  },
  // --- MAIS GASTRONOMIA & CULINÁRIA ---
  {
    id: 'food-vegan-substitutes',
    name: 'Substitutos Veganos',
    description: 'Transforme qualquer receita em vegana.',
    icon: 'Leaf',
    category: 'Gastronomia & Culinária',
    prompt: 'Sugira substitutos veganos para {ingredients} em uma receita de {dish}.',
    inputs: [
      { label: 'Ingredientes Animais', name: 'ingredients', type: 'text' },
      { label: 'Prato', name: 'dish', type: 'text' }
    ]
  },
  {
    id: 'food-spice-pairing',
    name: 'Guia de Temperos e Especiarias',
    description: 'Explosão de sabores nos seus pratos.',
    icon: 'Flame',
    category: 'Gastronomia & Culinária',
    prompt: 'Liste 5 temperos que combinam perfeitamente com {food_type} e como usá-los.',
    inputs: [{ label: 'Tipo de Alimento', placeholder: 'Ex: Frango, Legumes assados, Peixe', name: 'food_type', type: 'text' }]
  },
  {
    id: 'food-baking-tips',
    name: 'Dicas de Confeitaria Profissional',
    description: 'Bolos e doces perfeitos sempre.',
    icon: 'ChefHat',
    category: 'Gastronomia & Culinária',
    prompt: 'Dê 5 dicas para evitar que o {dessert_type} {problem}.',
    inputs: [
      { label: 'Tipo de Doce', placeholder: 'Ex: Bolo, Soufflé, Macaron', name: 'dessert_type', type: 'text' },
      { label: 'Problema Comum', placeholder: 'Ex: Sole, Murchar, Quebrar', name: 'problem', type: 'text' }
    ]
  },
  {
    id: 'food-knife-skills',
    name: 'Técnicas de Corte (Faca)',
    description: 'Corte como um chef profissional.',
    icon: 'Scissors',
    category: 'Gastronomia & Culinária',
    prompt: 'Explique como realizar os cortes {cuts} em {vegetable}. Dicas de segurança.',
    inputs: [
      { label: 'Tipos de Corte', placeholder: 'Ex: Julienne, Brunoise', name: 'cuts', type: 'text' },
      { label: 'Vegetal/Alimento', name: 'vegetable', type: 'text' }
    ]
  },
  {
    id: 'food-party-platter',
    name: 'Montagem de Tábuas de Frios',
    description: 'Aperitivos lindos e saborosos.',
    icon: 'Layout',
    category: 'Gastronomia & Culinária',
    prompt: 'Sugira a composição de uma tábua de frios para {people} pessoas com o tema {theme}.',
    inputs: [
      { label: 'Número de Pessoas', name: 'people', type: 'text' },
      { label: 'Tema/Vibe', placeholder: 'Ex: Queijos e Vinhos, Noite Mexicana, Frutas', name: 'theme', type: 'text' }
    ]
  },
  // --- MAIS IMAGENS AI ---
  {
    id: 'ai-steampunk-gadget',
    name: 'Gadget Steampunk AI',
    description: 'Engrenagens, latão e vapor.',
    icon: 'Cog',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um gadget steampunk de {function} feito de latão, cobre e madeira. Muitas engrenagens, fumaça, estilo vitoriano.',
    inputs: [{ label: 'Função do Gadget', placeholder: 'Ex: Relógio de pulso, Bússola, Braço mecânico', name: 'function', type: 'text' }]
  },
  {
    id: 'ai-minimalist-landscape',
    name: 'Paisagem Minimalista AI',
    description: 'Simplicidade e beleza em formas puras.',
    icon: 'Mountain',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma paisagem minimalista de {location}. Cores {colors}, formas geométricas simples, muita luz, estilo limpo.',
    inputs: [
      { label: 'Localização', name: 'location', type: 'text' },
      { label: 'Paleta de Cores', name: 'colors', type: 'text' }
    ]
  },
  {
    id: 'ai-cyberpunk-street',
    name: 'Rua Cyberpunk AI',
    description: 'Luzes neon e chuva em uma metrópole futurista.',
    icon: 'Zap',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Uma rua de uma cidade cyberpunk à noite sob chuva. Luzes neon {colors}, reflexos no asfalto, drones, alta tecnologia.',
    inputs: [{ label: 'Cores do Neon', name: 'colors', type: 'text' }]
  },
  {
    id: 'ai-fantasy-map',
    name: 'Mapa de Fantasia AI',
    description: 'Cartografia para mundos imaginários.',
    icon: 'Map',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um mapa de fantasia antigo de {world_name}. Estilo pergaminho, ilustrações de montanhas, florestas e oceanos, caligrafia clássica.',
    inputs: [{ label: 'Nome do Mundo', name: 'world_name', type: 'text' }]
  },
  {
    id: 'ai-anime-background',
    name: 'Cenário de Anime AI',
    description: 'Ambientes estilo Studio Ghibli ou Makoto Shinkai.',
    icon: 'Sun',
    category: 'Imagens AI',
    type: 'image',
    prompt: 'Um cenário de anime de {location}. Estilo {anime_style}, iluminação dramática, nuvens detalhadas, cores vibrantes.',
    inputs: [
      { label: 'Localização', name: 'location', type: 'text' },
      { label: 'Estilo de Anime', name: 'anime_style', type: 'select', options: ['Ghibli (Aquarela)', 'Shinkai (Realista/Luz)', 'Clássico 90s'] }
    ]
  },
  // --- MAIS MARKETING & SOCIAL ---
  {
    id: 'social-viral-hook-gen',
    name: 'Gerador de Ganchos Virais',
    description: 'As primeiras frases que prendem a atenção.',
    icon: 'Zap',
    category: 'Marketing & Social',
    prompt: 'Crie 5 ganchos (hooks) irresistíveis para um vídeo/post sobre {topic}.',
    inputs: [{ label: 'Tópico', name: 'topic', type: 'text' }]
  },
  {
    id: 'social-content-calendar',
    name: 'Calendário de Conteúdo Semanal',
    description: 'O que postar em cada dia da semana.',
    icon: 'Calendar',
    category: 'Marketing & Social',
    prompt: 'Crie um calendário de conteúdo para 7 dias para a rede social {platform} focada no nicho {niche}.',
    inputs: [
      { label: 'Plataforma', name: 'platform', type: 'text' },
      { label: 'Nicho', name: 'niche', type: 'text' }
    ]
  },
  {
    id: 'social-brand-voice',
    name: 'Definição de Voz da Marca',
    description: 'Como sua marca deve falar com o público.',
    icon: 'Mic',
    category: 'Marketing & Social',
    prompt: 'Defina a voz e o tom de marca para uma empresa de {industry} que quer parecer {vibe}.',
    inputs: [
      { label: 'Indústria', name: 'industry', type: 'text' },
      { label: 'Vibe Desejada', placeholder: 'Ex: Jovem e rebelde, Séria e confiável', name: 'vibe', type: 'text' }
    ]
  },
  {
    id: 'social-influencer-outreach',
    name: 'E-mail de Parceria para Influenciadores',
    description: 'Convide criadores para colaborar.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Escreva um e-mail de convite para parceria para o influenciador {influencer_name} em nome da {brand}.',
    inputs: [
      { label: 'Nome do Influenciador', name: 'influencer_name', type: 'text' },
      { label: 'Sua Marca', name: 'brand', type: 'text' }
    ]
  },
  {
    id: 'social-product-launch',
    name: 'Sequência de Lançamento de Produto',
    description: 'E-mails e posts para o grande dia.',
    icon: 'Rocket',
    category: 'Marketing & Social',
    prompt: 'Crie uma sequência de 3 e-mails para o lançamento do produto {product}. (Antecipação, Lançamento, Escassez).',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  // --- MAIS NEGÓCIOS & VENDAS ---
  {
    id: 'biz-financial-projection',
    name: 'Projeção Financeira Simplificada',
    description: 'Estimativas de receita e custos.',
    icon: 'BarChart',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma projeção financeira para os primeiros 12 meses da empresa {company} com investimento inicial de {investment}.',
    inputs: [
      { label: 'Nome da Empresa', name: 'company', type: 'text' },
      { label: 'Investimento Inicial', name: 'investment', type: 'text' }
    ]
  },
  {
    id: 'biz-meeting-agenda',
    name: 'Pauta de Reunião Eficiente',
    description: 'Não perca tempo em reuniões improdutivas.',
    icon: 'List',
    category: 'Negócios & Vendas',
    prompt: 'Crie uma pauta de reunião de {duration} minutos para discutir {topic}.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Duração (Minutos)', name: 'duration', type: 'text' }
    ]
  },
  {
    id: 'biz-risk-assessment',
    name: 'Avaliação de Riscos de Negócio',
    description: 'Identifique ameaças antes que elas virem problemas.',
    icon: 'Shield',
    category: 'Negócios & Vendas',
    prompt: 'Identifique 5 riscos principais para um negócio de {business_type} e sugira mitigações.',
    inputs: [{ label: 'Tipo de Negócio', name: 'business_type', type: 'text' }]
  },
  {
    id: 'biz-customer-journey',
    name: 'Mapa da Jornada do Cliente',
    description: 'Entenda cada passo do seu comprador.',
    icon: 'Map',
    category: 'Negócios & Vendas',
    prompt: 'Crie um mapa da jornada do cliente para o produto {product}, desde a descoberta até o pós-venda.',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'biz-sales-followup',
    name: 'Sequência de Follow-up de Vendas',
    description: 'Não deixe o lead esfriar.',
    icon: 'RefreshCw',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma sequência de 3 mensagens de follow-up para um lead que não respondeu à proposta de {product}.',
    inputs: [{ label: 'Produto/Serviço', name: 'product', type: 'text' }]
  },
  // --- MAIS TECNOLOGIA & CÓDIGO ---
  {
    id: 'tech-unit-test-gen',
    name: 'Gerador de Testes Unitários (Jest)',
    description: 'Garanta a qualidade do seu código.',
    icon: 'CheckSquare',
    category: 'Tecnologia & Código',
    prompt: 'Escreva testes unitários usando Jest para a seguinte função: {code}.',
    inputs: [{ label: 'Código da Função', name: 'code', type: 'textarea' }]
  },
  {
    id: 'tech-db-schema-design',
    name: 'Design de Schema de Banco de Dados',
    description: 'Estruture seus dados corretamente.',
    icon: 'Database',
    category: 'Tecnologia & Código',
    prompt: 'Crie um schema de banco de dados (tabelas e relações) para um sistema de {system_type}.',
    inputs: [{ label: 'Tipo de Sistema', placeholder: 'Ex: E-commerce, Blog, App de entregas', name: 'system_type', type: 'text' }]
  },
  {
    id: 'tech-security-audit',
    name: 'Checklist de Auditoria de Segurança',
    description: 'Proteja sua aplicação de vulnerabilidades.',
    icon: 'Lock',
    category: 'Tecnologia & Código',
    prompt: 'Gere um checklist de segurança para uma aplicação web feita em {tech_stack}.',
    inputs: [{ label: 'Stack Tecnológica', name: 'tech_stack', type: 'text' }]
  },
  {
    id: 'tech-api-error-handling',
    name: 'Padronização de Erros de API',
    description: 'Respostas de erro consistentes e úteis.',
    icon: 'AlertTriangle',
    category: 'Tecnologia & Código',
    prompt: 'Crie uma estrutura de tratamento de erros para uma API em {language} considerando os erros {errors}.',
    inputs: [
      { label: 'Linguagem', name: 'language', type: 'text' },
      { label: 'Erros Comuns', placeholder: 'Ex: 404, 401, 500', name: 'errors', type: 'text' }
    ]
  },
  {
    id: 'tech-graphql-schema',
    name: 'Gerador de Schema GraphQL',
    description: 'Defina seus tipos e queries GraphQL.',
    icon: 'Code2',
    category: 'Tecnologia & Código',
    prompt: 'Crie um schema GraphQL para a entidade {entity} com os campos {fields}.',
    inputs: [
      { label: 'Entidade', name: 'entity', type: 'text' },
      { label: 'Campos', name: 'fields', type: 'text' }
    ]
  },
  // --- MAIS CRIATIVO & PESSOAL ---
  {
    id: 'creative-meal-planner-v2',
    name: 'Planejador de Refeições Gourmet',
    description: 'Coma bem todos os dias.',
    icon: 'Utensils',
    category: 'Criativo & Pessoal',
    prompt: 'Crie um menu gourmet de 3 dias para {people} pessoas. Restrições: {restrictions}.',
    inputs: [
      { label: 'Número de Pessoas', name: 'people', type: 'text' },
      { label: 'Restrições', name: 'restrictions', type: 'text' }
    ]
  },
  {
    id: 'creative-hobby-explorer',
    name: 'Explorador de Hobbies Inusitados',
    description: 'Saia do comum e descubra novas paixões.',
    icon: 'Compass',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira 3 hobbies pouco comuns para alguém que gosta de {interests}.',
    inputs: [{ label: 'Interesses', name: 'interests', type: 'text' }]
  },
  {
    id: 'creative-personal-manifesto',
    name: 'Manifesto Pessoal',
    description: 'Defina seus valores e missão de vida.',
    icon: 'Feather',
    category: 'Criativo & Pessoal',
    prompt: 'Escreva um manifesto pessoal de 5 parágrafos baseado nos valores: {values}.',
    inputs: [{ label: 'Seus Valores', name: 'values', type: 'text' }]
  },
  {
    id: 'creative-party-theme-v2',
    name: 'Temas de Festa Futuristas',
    description: 'Eventos que parecem vir do amanhã.',
    icon: 'Rocket',
    category: 'Criativo & Pessoal',
    prompt: 'Sugira um tema de festa futurista focado em {tech_topic}. Inclua ideias de decoração neon.',
    inputs: [{ label: 'Tópico Tecnológico', name: 'tech_topic', type: 'text' }]
  },
  {
    id: 'creative-habit-tracker-v2',
    name: 'Rastreador de Hábitos Atômicos',
    description: 'Pequenas mudanças, grandes resultados.',
    icon: 'Activity',
    category: 'Criativo & Pessoal',
    prompt: 'Crie uma trilha de 3 mini-hábitos para alcançar o objetivo {goal}.',
    inputs: [{ label: 'Objetivo Final', name: 'goal', type: 'text' }]
  },
  // --- VIAGENS & TURISMO ---
  {
    id: 'travel-destination-finder',
    name: 'Encontre seu Próximo Destino',
    description: 'Sugestões baseadas no seu perfil de viajante.',
    icon: 'Globe',
    category: 'Viagens & Turismo',
    prompt: 'Sugira 3 destinos de viagem para alguém que gosta de {interests} e tem orçamento {budget}.',
    inputs: [
      { label: 'Interesses', placeholder: 'Ex: Praia, Montanha, História, Gastronomia', name: 'interests', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'select', options: ['Econômico', 'Moderado', 'Luxo'] }
    ]
  },
  {
    id: 'travel-hotel-review',
    name: 'Review de Hotel AI',
    description: 'Escreva avaliações detalhadas sobre sua estadia.',
    icon: 'Home',
    category: 'Viagens & Turismo',
    prompt: 'Escreva uma avaliação para o hotel {hotel_name}. Destaque {pros} e mencione {cons}. Nota: {rating}/5.',
    inputs: [
      { label: 'Nome do Hotel', name: 'hotel_name', type: 'text' },
      { label: 'Pontos Positivos', name: 'pros', type: 'textarea' },
      { label: 'Pontos Negativos', name: 'cons', type: 'textarea' },
      { label: 'Nota', name: 'rating', type: 'select', options: ['1', '2', '3', '4', '5'] }
    ]
  },
  {
    id: 'travel-packing-hacks',
    name: 'Hacks de Mala Inteligente',
    description: 'Como levar tudo o que precisa sem excesso.',
    icon: 'Package',
    category: 'Viagens & Turismo',
    prompt: 'Dê 5 dicas de como organizar uma mala de mão para uma viagem de {days} dias para {destination}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' }
    ]
  },
  {
    id: 'travel-local-food-guide',
    name: 'Guia de Comida Local',
    description: 'O que você não pode deixar de comer.',
    icon: 'Utensils',
    category: 'Viagens & Turismo',
    prompt: 'Liste os 5 pratos típicos mais famosos de {location} e onde encontrá-los.',
    inputs: [{ label: 'Localização', name: 'location', type: 'text' }]
  },
  {
    id: 'travel-emergency-phrases',
    name: 'Frases de Emergência em Outras Línguas',
    description: 'Segurança em primeiro lugar.',
    icon: 'Shield',
    category: 'Viagens & Turismo',
    prompt: 'Traduza as 10 frases de emergência mais importantes para {language}.',
    inputs: [{ label: 'Idioma', name: 'language', type: 'text' }]
  },
  // --- PETS & ANIMAIS ---
  {
    id: 'pet-training-tips',
    name: 'Dicas de Adestramento',
    description: 'Ensine truques e melhore o comportamento.',
    icon: 'Paw',
    category: 'Pets & Animais',
    prompt: 'Dê 5 dicas para ensinar o comando {command} para um {pet_type}.',
    inputs: [
      { label: 'Comando', placeholder: 'Ex: Sentar, Ficar, Vir quando chamado', name: 'command', type: 'text' },
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' }
    ]
  },
  {
    id: 'pet-health-checklist',
    name: 'Checklist de Saúde do Pet',
    description: 'Cuidados preventivos para seu amigo.',
    icon: 'Activity',
    category: 'Pets & Animais',
    prompt: 'Crie um checklist de cuidados anuais de saúde para um {pet_type} de {age} anos.',
    inputs: [
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' },
      { label: 'Idade', name: 'age', type: 'text' }
    ]
  },
  {
    id: 'pet-diet-advice',
    name: 'Conselhos de Alimentação para Pets',
    description: 'O que seu pet pode ou não comer.',
    icon: 'Apple',
    category: 'Pets & Animais',
    prompt: 'Liste 5 alimentos humanos que são seguros e 5 que são perigosos para um {pet_type}.',
    inputs: [{ label: 'Tipo de Pet', name: 'pet_type', type: 'text' }]
  },
  {
    id: 'pet-grooming-guide',
    name: 'Guia de Higiene e Estética',
    description: 'Mantenha seu pet limpo e cheiroso.',
    icon: 'Scissors',
    category: 'Pets & Animais',
    prompt: 'Dê dicas de como dar banho e escovar o pelo de um {pet_type} com pelagem {coat_type}.',
    inputs: [
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' },
      { label: 'Tipo de Pelagem', placeholder: 'Ex: Longa, Curta, Enrolada', name: 'coat_type', type: 'text' }
    ]
  },
  {
    id: 'pet-adoption-story',
    name: 'História de Adoção Emocionante',
    description: 'Conte a jornada do seu novo amigo.',
    icon: 'Heart',
    category: 'Pets & Animais',
    prompt: 'Escreva uma história emocionante sobre a adoção do pet {pet_name}. Mencione {detail}.',
    inputs: [
      { label: 'Nome do Pet', name: 'pet_name', type: 'text' },
      { label: 'Um detalhe da adoção', name: 'detail', type: 'textarea' }
    ]
  },
  // --- CASA & JARDIM ---
  {
    id: 'home-cleaning-schedule',
    name: 'Cronograma de Limpeza Doméstica',
    description: 'Mantenha a casa em ordem sem estresse.',
    icon: 'CheckSquare',
    category: 'Casa & Jardim',
    prompt: 'Crie um cronograma de limpeza semanal para uma casa com {rooms} cômodos e {people} pessoas.',
    inputs: [
      { label: 'Número de Cômodos', name: 'rooms', type: 'text' },
      { label: 'Número de Pessoas', name: 'people', type: 'text' }
    ]
  },
  {
    id: 'garden-plant-care',
    name: 'Guia de Cuidados com Plantas',
    description: 'Dicas para suas plantas crescerem saudáveis.',
    icon: 'Leaf',
    category: 'Casa & Jardim',
    prompt: 'Dê dicas de rega, luz e adubação para a planta {plant_name}.',
    inputs: [{ label: 'Nome da Planta', name: 'plant_name', type: 'text' }]
  },
  {
    id: 'home-diy-project',
    name: 'Projeto DIY (Faça Você Mesmo)',
    description: 'Ideias criativas para decorar sua casa.',
    icon: 'Hammer',
    category: 'Casa & Jardim',
    prompt: 'Sugira um projeto DIY simples para fazer um(a) {item} usando {materials}.',
    inputs: [
      { label: 'O que quer fazer?', placeholder: 'Ex: Prateleira, Vaso decorativo', name: 'item', type: 'text' },
      { label: 'Materiais que possui', name: 'materials', type: 'text' }
    ]
  },
  {
    id: 'garden-pest-control',
    name: 'Controle de Pragas Natural',
    description: 'Proteja seu jardim sem venenos químicos.',
    icon: 'Shield',
    category: 'Casa & Jardim',
    prompt: 'Sugira 3 métodos naturais para combater {pest} no meu jardim de {plants}.',
    inputs: [
      { label: 'Praga/Inseto', name: 'pest', type: 'text' },
      { label: 'O que você cultiva?', name: 'plants', type: 'text' }
    ]
  },
  {
    id: 'home-organization-tips',
    name: 'Dicas de Organização de Ambientes',
    description: 'Tudo no seu devido lugar.',
    icon: 'Layers',
    category: 'Casa & Jardim',
    prompt: 'Dê 5 dicas de como organizar um(a) {area} que está muito bagunçado(a).',
    inputs: [{ label: 'Área da Casa', placeholder: 'Ex: Closet, Despensa, Escritório', name: 'area', type: 'text' }]
  },
  // --- JOGOS & ENTRETENIMENTO ---
  {
    id: 'game-rpg-character',
    name: 'Criador de Personagem de RPG',
    description: 'Atributos e história para seu herói.',
    icon: 'User',
    category: 'Jogos & Entretenimento',
    prompt: 'Crie um personagem de RPG de {race} da classe {class}. Inclua nome, atributos e uma breve história.',
    inputs: [
      { label: 'Raça', placeholder: 'Ex: Humano, Elfo, Anão', name: 'race', type: 'text' },
      { label: 'Classe', placeholder: 'Ex: Guerreiro, Mago, Ladino', name: 'class', type: 'text' }
    ]
  },
  {
    id: 'game-board-game-rec',
    name: 'Recomendação de Jogos de Tabuleiro',
    description: 'A diversão certa para seu grupo.',
    icon: 'Layout',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira 3 jogos de tabuleiro para um grupo de {people} pessoas que gostam de {style}.',
    inputs: [
      { label: 'Número de Pessoas', name: 'people', type: 'text' },
      { label: 'Estilo de Jogo', placeholder: 'Ex: Estratégia, Cooperativo, Party Game', name: 'style', type: 'text' }
    ]
  },
  {
    id: 'game-video-game-tips',
    name: 'Dicas e Truques de Games',
    description: 'Melhore sua performance nos seus jogos favoritos.',
    icon: 'Gamepad2',
    category: 'Jogos & Entretenimento',
    prompt: 'Dê 5 dicas avançadas para melhorar no jogo {game_name}.',
    inputs: [{ label: 'Nome do Jogo', name: 'game_name', type: 'text' }]
  },
  {
    id: 'game-trivia-gen',
    name: 'Gerador de Trivia',
    description: 'Perguntas e respostas para testar conhecimentos.',
    icon: 'HelpCircle',
    category: 'Jogos & Entretenimento',
    prompt: 'Crie 10 perguntas de trivia sobre o tema {topic}. Nível: {difficulty}.',
    inputs: [
      { label: 'Tema', name: 'topic', type: 'text' },
      { label: 'Dificuldade', name: 'difficulty', type: 'select', options: ['Fácil', 'Médio', 'Difícil'] }
    ]
  },
  {
    id: 'game-streaming-setup',
    name: 'Dicas para Setup de Streamer',
    description: 'Equipamentos e softwares para começar.',
    icon: 'Tv',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira um setup básico de streaming para quem quer começar a transmitir {game_type} com orçamento {budget}.',
    inputs: [
      { label: 'Tipo de Jogo', name: 'game_type', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  // --- ESPIRITUALIDADE & AUTOCONHECIMENTO ---
  {
    id: 'spirit-tarot-reading',
    name: 'Interpretação de Tarot AI',
    description: 'Reflexões baseadas nas cartas.',
    icon: 'Sparkles',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Interprete o significado da carta {card} no contexto de {question}.',
    inputs: [
      { label: 'Carta do Tarot', name: 'card', type: 'text' },
      { label: 'Sua Pergunta/Contexto', name: 'question', type: 'textarea' }
    ]
  },
  {
    id: 'spirit-astrology-horoscope',
    name: 'Horóscopo Personalizado AI',
    description: 'Tendências astrais para o seu signo.',
    icon: 'Moon',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Escreva um horóscopo detalhado para o signo de {sign} para o período de {period}. Foco em {focus}.',
    inputs: [
      { label: 'Signo', name: 'sign', type: 'select', options: ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'] },
      { label: 'Período', name: 'period', type: 'select', options: ['Hoje', 'Esta Semana', 'Este Mês'] },
      { label: 'Foco', placeholder: 'Ex: Amor, Trabalho, Saúde', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'spirit-gratitude-journal',
    name: 'Diário de Gratidão AI',
    description: 'Pratique o reconhecimento das coisas boas.',
    icon: 'Heart',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Ajude-me a escrever 3 motivos para ser grato hoje baseados no meu dia: {day_summary}.',
    inputs: [{ label: 'Resumo do seu dia', name: 'day_summary', type: 'textarea' }]
  },
  {
    id: 'spirit-shadow-work',
    name: 'Exercício de Shadow Work',
    description: 'Perguntas profundas para autoconhecimento.',
    icon: 'Ghost',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Sugira 3 perguntas de shadow work para explorar o sentimento de {emotion}.',
    inputs: [{ label: 'Emoção/Sentimento', name: 'emotion', type: 'text' }]
  },
  {
    id: 'spirit-chakra-balancing',
    name: 'Guia de Equilíbrio de Chakras',
    description: 'Energia e bem-estar espiritual.',
    icon: 'Sun',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Explique como equilibrar o chakra {chakra} usando cristais, cores e afirmações.',
    inputs: [{ label: 'Chakra', name: 'chakra', type: 'select', options: ['Raiz', 'Sacral', 'Plexo Solar', 'Cardíaco', 'Laríngeo', 'Frontal', 'Coronário'] }]
  },
  // --- MAIS VIAGENS & TURISMO ---
  {
    id: 'travel-solo-tips',
    name: 'Dicas para Viajar Sozinho(a)',
    description: 'Segurança e diversão na sua própria companhia.',
    icon: 'User',
    category: 'Viagens & Turismo',
    prompt: 'Dê 5 dicas de segurança e socialização para quem vai viajar sozinho(a) para {destination}.',
    inputs: [{ label: 'Destino', name: 'destination', type: 'text' }]
  },
  {
    id: 'travel-budget-breakdown',
    name: 'Detalhamento de Gastos de Viagem',
    description: 'Saiba quanto vai gastar em cada categoria.',
    icon: 'DollarSign',
    category: 'Viagens & Turismo',
    prompt: 'Crie um orçamento detalhado para uma viagem de {days} dias para {destination} com orçamento total de {total_budget}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Orçamento Total', name: 'total_budget', type: 'text' }
    ]
  },
  {
    id: 'travel-hidden-gems',
    name: 'Lugares Escondidos (Hidden Gems)',
    description: 'Fuja dos pontos turísticos óbvios.',
    icon: 'MapPin',
    category: 'Viagens & Turismo',
    prompt: 'Liste 3 lugares pouco conhecidos mas incríveis para visitar em {location}.',
    inputs: [{ label: 'Localização', name: 'location', type: 'text' }]
  },
  {
    id: 'travel-photography-spots',
    name: 'Melhores Pontos para Fotos',
    description: 'Garanta os melhores cliques da sua viagem.',
    icon: 'Camera',
    category: 'Viagens & Turismo',
    prompt: 'Liste os 5 lugares mais "instagramáveis" de {location} e o melhor horário para fotografar.',
    inputs: [{ label: 'Localização', name: 'location', type: 'text' }]
  },
  {
    id: 'travel-visa-guide',
    name: 'Guia de Vistos e Documentação',
    description: 'O que você precisa para entrar no país.',
    icon: 'FileText',
    category: 'Viagens & Turismo',
    prompt: 'Explique os requisitos de visto e documentos necessários para um brasileiro visitar {destination}.',
    inputs: [{ label: 'Destino', name: 'destination', type: 'text' }]
  },
  // --- MAIS PETS & ANIMAIS ---
  {
    id: 'pet-travel-checklist',
    name: 'Checklist de Viagem com Pet',
    description: 'Tudo o que seu amigo precisa na estrada.',
    icon: 'Package',
    category: 'Pets & Animais',
    prompt: 'Crie uma lista de itens essenciais para levar em uma viagem de {transport} com um {pet_type}.',
    inputs: [
      { label: 'Meio de Transporte', name: 'transport', type: 'select', options: ['Carro', 'Avião', 'Ônibus'] },
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' }
    ]
  },
  {
    id: 'pet-behavior-explainer',
    name: 'Explicador de Comportamento Animal',
    description: 'Entenda o que seu pet está tentando dizer.',
    icon: 'MessageCircle',
    category: 'Pets & Animais',
    prompt: 'Explique por que um {pet_type} costuma {behavior}. É normal?',
    inputs: [
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' },
      { label: 'Comportamento', placeholder: 'Ex: Correr atrás do rabo, Amassar pãozinho', name: 'behavior', type: 'text' }
    ]
  },
  {
    id: 'pet-diy-toy',
    name: 'Brinquedo Caseiro para Pet (DIY)',
    description: 'Diversão barata e criativa.',
    icon: 'Hammer',
    category: 'Pets & Animais',
    prompt: 'Sugira um brinquedo caseiro para um {pet_type} usando {materials}.',
    inputs: [
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' },
      { label: 'Materiais Disponíveis', name: 'materials', type: 'text' }
    ]
  },
  {
    id: 'pet-senior-care',
    name: 'Cuidados com Pets Idosos',
    description: 'Proporcione conforto na melhor idade.',
    icon: 'Heart',
    category: 'Pets & Animais',
    prompt: 'Dê 5 dicas para melhorar a qualidade de vida de um {pet_type} idoso que tem {problem}.',
    inputs: [
      { label: 'Tipo de Pet', name: 'pet_type', type: 'text' },
      { label: 'Problema de Saúde', placeholder: 'Ex: Artrite, Perda de visão', name: 'problem', type: 'text' }
    ]
  },
  {
    id: 'pet-aquarium-setup',
    name: 'Guia de Aquarismo Iniciante',
    description: 'Monte seu primeiro aquário do jeito certo.',
    icon: 'Droplets',
    category: 'Pets & Animais',
    prompt: 'Explique os passos básicos para montar um aquário de água {water_type} para peixes {fish_type}.',
    inputs: [
      { label: 'Tipo de Água', name: 'water_type', type: 'select', options: ['Doce', 'Salgada'] },
      { label: 'Tipos de Peixes', name: 'fish_type', type: 'text' }
    ]
  },
  // --- MAIS CASA & JARDIM ---
  {
    id: 'home-energy-saving',
    name: 'Dicas de Economia de Energia',
    description: 'Reduza sua conta de luz drasticamente.',
    icon: 'Zap',
    category: 'Casa & Jardim',
    prompt: 'Dê 5 dicas práticas para reduzir o consumo de energia em uma casa que usa muito {appliance}.',
    inputs: [{ label: 'Aparelho que mais usa', placeholder: 'Ex: Ar condicionado, Chuveiro elétrico', name: 'appliance', type: 'text' }]
  },
  {
    id: 'garden-composting-guide',
    name: 'Guia de Compostagem Caseira',
    description: 'Transforme lixo orgânico em adubo.',
    icon: 'RefreshCw',
    category: 'Casa & Jardim',
    prompt: 'Explique como começar uma compostagem em {space_type} para alimentar um jardim de {plants}.',
    inputs: [
      { label: 'Tipo de Espaço', name: 'space_type', type: 'select', options: ['Apartamento (Minhocário)', 'Casa com quintal'] },
      { label: 'O que você cultiva?', name: 'plants', type: 'text' }
    ]
  },
  {
    id: 'home-smart-automation',
    name: 'Ideias de Automação Residencial',
    description: 'Torne sua casa inteligente.',
    icon: 'Cpu',
    category: 'Casa & Jardim',
    prompt: 'Sugira 3 rotinas de automação residencial úteis para quem busca {goal}.',
    inputs: [{ label: 'Objetivo', placeholder: 'Ex: Segurança, Economia, Conforto', name: 'goal', type: 'text' }]
  },
  {
    id: 'garden-seasonal-planting',
    name: 'O que Plantar nesta Estação',
    description: 'Calendário de plantio para sua região.',
    icon: 'Calendar',
    category: 'Casa & Jardim',
    prompt: 'Liste 5 plantas (hortaliças ou flores) ideais para plantar na estação {season} na região {region}.',
    inputs: [
      { label: 'Estação', name: 'season', type: 'select', options: ['Primavera', 'Verão', 'Outono', 'Inverno'] },
      { label: 'Região/Clima', name: 'region', type: 'text' }
    ]
  },
  {
    id: 'home-safety-checklist',
    name: 'Checklist de Segurança Doméstica',
    description: 'Proteja sua família e seu patrimônio.',
    icon: 'Lock',
    category: 'Casa & Jardim',
    prompt: 'Gere um checklist de 10 pontos para aumentar a segurança de uma {home_type} contra {threat}.',
    inputs: [
      { label: 'Tipo de Residência', name: 'home_type', type: 'text' },
      { label: 'Ameaça', placeholder: 'Ex: Invasão, Incêndio, Acidentes domésticos', name: 'threat', type: 'text' }
    ]
  },
  // --- MAIS JOGOS & ENTRETENIMENTO ---
  {
    id: 'game-level-design-ideas',
    name: 'Ideias de Level Design',
    description: 'Crie fases memoráveis para seu jogo.',
    icon: 'LayoutTemplate',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira um conceito de fase para um jogo de {genre} com o tema {theme}. Inclua mecânicas principais.',
    inputs: [
      { label: 'Gênero do Jogo', name: 'genre', type: 'text' },
      { label: 'Tema da Fase', name: 'theme', type: 'text' }
    ]
  },
  {
    id: 'game-esports-training',
    name: 'Rotina de Treino eSports',
    description: 'Melhore seus reflexos e estratégia.',
    icon: 'Trophy',
    category: 'Jogos & Entretenimento',
    prompt: 'Crie uma rotina de treino diária de {hours} horas para um jogador aspirante a pro de {game}.',
    inputs: [
      { label: 'Jogo', name: 'game', type: 'text' },
      { label: 'Horas Disponíveis', name: 'hours', type: 'text' }
    ]
  },
  {
    id: 'game-lore-generator',
    name: 'Gerador de Lore (História do Mundo)',
    description: 'Profundidade para seu universo de jogo.',
    icon: 'Book',
    category: 'Jogos & Entretenimento',
    prompt: 'Escreva a história de origem da região {region_name} no mundo de {game_world}.',
    inputs: [
      { label: 'Nome da Região', name: 'region_name', type: 'text' },
      { label: 'Mundo/Universo', name: 'game_world', type: 'text' }
    ]
  },
  {
    id: 'game-pc-build-rec',
    name: 'Recomendação de PC Gamer',
    description: 'As melhores peças para seu orçamento.',
    icon: 'Cpu',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira uma configuração de PC Gamer para rodar {games} com orçamento de {budget}.',
    inputs: [
      { label: 'Jogos que quer rodar', name: 'games', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'game-party-playlist',
    name: 'Playlist para Noite de Jogos',
    description: 'A trilha sonora ideal para a jogatina.',
    icon: 'Music',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira 10 músicas ou estilos musicais para uma noite de jogos de {game_type}.',
    inputs: [{ label: 'Tipo de Jogo', placeholder: 'Ex: RPG, Tabuleiro, FPS competitivo', name: 'game_type', type: 'text' }]
  },
  // --- MAIS ESPIRITUALIDADE & AUTOCONHECIMENTO ---
  {
    id: 'spirit-meditation-mantra',
    name: 'Gerador de Mantras Pessoais',
    description: 'Frases poderosas para repetir e focar.',
    icon: 'Wind',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Crie 3 mantras personalizados para ajudar a superar {challenge} e atrair {desire}.',
    inputs: [
      { label: 'Seu Desafio', name: 'challenge', type: 'text' },
      { label: 'O que deseja atrair', name: 'desire', type: 'text' }
    ]
  },
  {
    id: 'spirit-crystal-guide',
    name: 'Guia de Cristais e Pedras',
    description: 'Propriedades energéticas dos minerais.',
    icon: 'Gem',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Explique as propriedades e como usar o cristal {crystal_name} para {purpose}.',
    inputs: [
      { label: 'Nome do Cristal', name: 'crystal_name', type: 'text' },
      { label: 'Propósito', placeholder: 'Ex: Proteção, Amor, Foco', name: 'purpose', type: 'text' }
    ]
  },
  {
    id: 'spirit-inner-child',
    name: 'Exercício de Criança Interior',
    description: 'Cure feridas do passado e resgate a alegria.',
    icon: 'Smile',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Sugira um exercício de visualização para conectar-se com sua criança interior e curar a ferida de {wound}.',
    inputs: [{ label: 'Ferida/Sentimento', placeholder: 'Ex: Rejeição, Abandono, Insegurança', name: 'wound', type: 'text' }]
  },
  {
    id: 'spirit-manifestation-script',
    name: 'Roteiro de Manifestação (Scripting)',
    description: 'Escreva sua realidade futura como se já fosse real.',
    icon: 'Pen',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Escreva um roteiro de manifestação detalhado sobre {goal} como se já tivesse acontecido.',
    inputs: [{ label: 'Seu Objetivo', name: 'goal', type: 'textarea' }]
  },
  {
    id: 'spirit-zen-story',
    name: 'Conto Zen para Reflexão',
    description: 'Pequenas histórias com grandes ensinamentos.',
    icon: 'Library',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Escreva um conto Zen original que ensine a lição de {lesson}.',
    inputs: [{ label: 'Lição/Tema', placeholder: 'Ex: Desapego, Paciência, Presença', name: 'lesson', type: 'text' }]
  },
  // --- CRIANÇAS & MATERNIDADE ---
  {
    id: 'kids-bedtime-story',
    name: 'Contador de Histórias para Dormir',
    description: 'Aventuras mágicas para os pequenos.',
    icon: 'Moon',
    category: 'Crianças & Maternidade',
    prompt: 'Escreva uma história curta de ninar sobre {character} em um mundo de {world}. Lição: {lesson}.',
    inputs: [
      { label: 'Personagem Principal', name: 'character', type: 'text' },
      { label: 'Mundo/Cenário', name: 'world', type: 'text' },
      { label: 'Lição de Moral', name: 'lesson', type: 'text' }
    ]
  },
  {
    id: 'kids-activity-ideas',
    name: 'Ideias de Atividades Educativas',
    description: 'Brincadeiras que ensinam e divertem.',
    icon: 'Palette',
    category: 'Crianças & Maternidade',
    prompt: 'Sugira 3 atividades sensoriais para uma criança de {age} anos focadas em {skill}.',
    inputs: [
      { label: 'Idade da Criança', name: 'age', type: 'text' },
      { label: 'Habilidade', placeholder: 'Ex: Coordenação motora, Cores, Alfabeto', name: 'skill', type: 'text' }
    ]
  },
  {
    id: 'mom-meal-prep-kids',
    name: 'Meal Prep para Crianças Seletivas',
    description: 'Comida saudável que eles realmente vão comer.',
    icon: 'Utensils',
    category: 'Crianças & Maternidade',
    prompt: 'Crie um cardápio semanal de lanches saudáveis para uma criança que não gosta de {disliked_food}.',
    inputs: [{ label: 'O que a criança não come?', name: 'disliked_food', type: 'text' }]
  },
  {
    id: 'mom-self-care-tips',
    name: 'Dicas de Autocuidado para Mães',
    description: 'Você também precisa de carinho e descanso.',
    icon: 'Heart',
    category: 'Crianças & Maternidade',
    prompt: 'Sugira 5 rituais de autocuidado de 10 minutos para uma mãe exausta com {kids_count} filhos.',
    inputs: [{ label: 'Quantos filhos?', name: 'kids_count', type: 'text' }]
  },
  {
    id: 'kids-birthday-planner',
    name: 'Planejador de Festa Infantil',
    description: 'O aniversário dos sonhos sem estresse.',
    icon: 'Gift',
    category: 'Crianças & Maternidade',
    prompt: 'Sugira um tema, decoração e 3 brincadeiras para uma festa de {age} anos com o tema {theme}.',
    inputs: [
      { label: 'Idade', name: 'age', type: 'text' },
      { label: 'Tema Sugerido', name: 'theme', type: 'text' }
    ]
  },
  // --- AUTOMOTIVO & VEÍCULOS ---
  {
    id: 'auto-maintenance-guide',
    name: 'Guia de Manutenção Preventiva',
    description: 'Cuide do seu carro e evite gastos extras.',
    icon: 'Wrench',
    category: 'Automotivo & Veículos',
    prompt: 'Crie um cronograma de manutenção básica para um {car_model} com {km} km rodados.',
    inputs: [
      { label: 'Modelo do Carro', name: 'car_model', type: 'text' },
      { label: 'Quilometragem', name: 'km', type: 'text' }
    ]
  },
  {
    id: 'auto-buying-tips',
    name: 'Dicas para Comprar Carro Usado',
    description: 'O que verificar para não cair em ciladas.',
    icon: 'Search',
    category: 'Automotivo & Veículos',
    prompt: 'Liste 10 itens essenciais para verificar ao inspecionar um {car_type} usado.',
    inputs: [{ label: 'Tipo de Carro', placeholder: 'Ex: SUV, Sedan, Hatch', name: 'car_type', type: 'text' }]
  },
  {
    id: 'auto-fuel-efficiency',
    name: 'Hacks de Economia de Combustível',
    description: 'Dirija mais gastando menos.',
    icon: 'Droplets',
    category: 'Automotivo & Veículos',
    prompt: 'Dê 5 dicas práticas de direção e manutenção para melhorar o consumo de um carro {engine_type}.',
    inputs: [{ label: 'Tipo de Motor', name: 'engine_type', type: 'select', options: ['Flex', 'Diesel', 'Híbrido'] }]
  },
  {
    id: 'auto-car-detailing-diy',
    name: 'Guia de Estética Automotiva DIY',
    description: 'Deixe seu carro brilhando como novo.',
    icon: 'Sparkles',
    category: 'Automotivo & Veículos',
    prompt: 'Explique como fazer uma limpeza profunda de {area} do carro usando produtos caseiros ou acessíveis.',
    inputs: [{ label: 'Área do Carro', placeholder: 'Ex: Bancos de couro, Faróis amarelados, Painel', name: 'area', type: 'text' }]
  },
  {
    id: 'auto-road-trip-planner',
    name: 'Planejador de Road Trip',
    description: 'A rota perfeita para sua viagem de carro.',
    icon: 'Map',
    category: 'Automotivo & Veículos',
    prompt: 'Sugira uma rota de road trip de {days} dias saindo de {origin} com destino a {destination}. Inclua paradas.',
    inputs: [
      { label: 'Origem', name: 'origin', type: 'text' },
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' }
    ]
  },
  // --- MEIO AMBIENTE & SUSTENTABILIDADE ---
  {
    id: 'eco-zero-waste-tips',
    name: 'Dicas Lixo Zero (Zero Waste)',
    description: 'Reduza sua pegada ambiental no dia a dia.',
    icon: 'RefreshCw',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Sugira 5 substituições sustentáveis para itens de plástico descartáveis usados em {area}.',
    inputs: [{ label: 'Área da Vida', placeholder: 'Ex: Cozinha, Banheiro, Viagens', name: 'area', type: 'text' }]
  },
  {
    id: 'eco-sustainable-fashion',
    name: 'Guia de Moda Sustentável',
    description: 'Como consumir moda de forma consciente.',
    icon: 'Leaf',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Explique o que é {term} e como identificar marcas que realmente praticam a sustentabilidade.',
    inputs: [{ label: 'Termo/Conceito', placeholder: 'Ex: Greenwashing, Upcycling, Slow Fashion', name: 'term', type: 'text' }]
  },
  {
    id: 'eco-home-garden-compost',
    name: 'Compostagem para Iniciantes',
    description: 'Transforme restos de comida em vida.',
    icon: 'Droplets',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Dê um passo a passo para começar uma compostagem em {home_type} sem cheiro ruim.',
    inputs: [{ label: 'Tipo de Moradia', name: 'home_type', type: 'select', options: ['Apartamento', 'Casa com quintal'] }]
  },
  {
    id: 'eco-energy-audit-diy',
    name: 'Auditoria Energética Caseira',
    description: 'Identifique onde você está desperdiçando energia.',
    icon: 'Zap',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Crie um checklist de 5 pontos para identificar "vampiros de energia" em uma residência.',
    inputs: []
  },
  {
    id: 'eco-vegan-impact-calc',
    name: 'Calculadora de Impacto Vegano',
    description: 'Veja o quanto você poupa ao não consumir carne.',
    icon: 'Activity',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Estime a economia de água e CO2 de uma pessoa que adota o "Segunda sem Carne" por {months} meses.',
    inputs: [{ label: 'Número de Meses', name: 'months', type: 'text' }]
  },
  // --- HISTÓRIA & CURIOSIDADES ---
  {
    id: 'hist-on-this-day',
    name: 'Neste Dia na História',
    description: 'O que aconteceu de importante hoje.',
    icon: 'Calendar',
    category: 'História & Curiosidades',
    prompt: 'Liste 3 eventos históricos marcantes que ocorreram no dia {day} de {month}.',
    inputs: [
      { label: 'Dia', name: 'day', type: 'text' },
      { label: 'Mês', name: 'month', type: 'text' }
    ]
  },
  {
    id: 'hist-biography-summary',
    name: 'Resumo Biográfico AI',
    description: 'A vida e o legado de grandes figuras.',
    icon: 'User',
    category: 'História & Curiosidades',
    prompt: 'Escreva um resumo biográfico de {person_name}. Destaque suas 3 maiores contribuições para a humanidade.',
    inputs: [{ label: 'Nome da Personalidade', name: 'person_name', type: 'text' }]
  },
  {
    id: 'hist-ancient-civilizations',
    name: 'Curiosidades sobre Civilizações Antigas',
    description: 'Mistérios e fatos do passado remoto.',
    icon: 'Mountain',
    category: 'História & Curiosidades',
    prompt: 'Conte 5 curiosidades pouco conhecidas sobre a civilização {civilization}.',
    inputs: [{ label: 'Civilização', placeholder: 'Ex: Egípcia, Maia, Romana, Suméria', name: 'civilization', type: 'text' }]
  },
  {
    id: 'hist-mythology-explainer',
    name: 'Explicador de Mitologia',
    description: 'Deuses, heróis e monstros de várias culturas.',
    icon: 'Ghost',
    category: 'História & Curiosidades',
    prompt: 'Explique o mito de {myth_name} da mitologia {culture}. Qual o seu significado simbólico?',
    inputs: [
      { label: 'Nome do Mito/Deus', name: 'myth_name', type: 'text' },
      { label: 'Cultura', placeholder: 'Ex: Grega, Nórdica, Iorubá, Japonesa', name: 'culture', type: 'text' }
    ]
  },
  {
    id: 'hist-war-strategy-analysis',
    name: 'Análise de Estratégia Militar Histórica',
    description: 'Como grandes batalhas foram vencidas.',
    icon: 'Shield',
    category: 'História & Curiosidades',
    prompt: 'Analise a estratégia utilizada na Batalha de {battle_name}. Por que o lado vencedor ganhou?',
    inputs: [{ label: 'Nome da Batalha', name: 'battle_name', type: 'text' }]
  },
  // --- TECNOLOGIA & GADGETS ---
  {
    id: 'gadget-smartphone-compare',
    name: 'Comparador de Smartphones AI',
    description: 'Qual o melhor celular para você.',
    icon: 'Smartphone',
    category: 'Tecnologia & Gadgets',
    prompt: 'Compare o {phone1} com o {phone2}. Qual tem melhor custo-benefício para {usage}?',
    inputs: [
      { label: 'Smartphone 1', name: 'phone1', type: 'text' },
      { label: 'Smartphone 2', name: 'phone2', type: 'text' },
      { label: 'Uso Principal', placeholder: 'Ex: Jogos, Fotografia, Trabalho', name: 'usage', type: 'text' }
    ]
  },
  {
    id: 'gadget-smart-home-setup',
    name: 'Guia de Casa Inteligente',
    description: 'Dispositivos que facilitam sua vida.',
    icon: 'Home',
    category: 'Tecnologia & Gadgets',
    prompt: 'Sugira um kit de entrada para automação residencial usando a assistente {assistant} com orçamento {budget}.',
    inputs: [
      { label: 'Assistente', name: 'assistant', type: 'select', options: ['Alexa', 'Google Assistant', 'Siri/HomeKit'] },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'gadget-troubleshooting',
    name: 'Solucionador de Problemas Técnicos',
    description: 'Conserte seus aparelhos sem estresse.',
    icon: 'Wrench',
    category: 'Tecnologia & Gadgets',
    prompt: 'Dê um passo a passo para resolver o problema: {problem} no dispositivo {device}.',
    inputs: [
      { label: 'Dispositivo', name: 'device', type: 'text' },
      { label: 'Problema', name: 'problem', type: 'textarea' }
    ]
  },
  {
    id: 'gadget-future-tech-trends',
    name: 'Tendências Tecnológicas Futuras',
    description: 'O que esperar dos próximos anos.',
    icon: 'Zap',
    category: 'Tecnologia & Gadgets',
    prompt: 'Explique como a tecnologia de {tech_topic} deve impactar a sociedade nos próximos 10 anos.',
    inputs: [{ label: 'Tecnologia', placeholder: 'Ex: IA Generativa, Computação Quântica, Biotecnologia', name: 'tech_topic', type: 'text' }]
  },
  {
    id: 'gadget-pc-build-helper',
    name: 'Ajudante de Montagem de PC',
    description: 'Escolha as peças certas para seu computador.',
    icon: 'Cpu',
    category: 'Tecnologia & Gadgets',
    prompt: 'Sugira uma lista de peças para um PC focado em {usage} com orçamento de {budget}.',
    inputs: [
      { label: 'Uso Principal', placeholder: 'Ex: Edição de vídeo, Programação, Office', name: 'usage', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  // --- MAIS CRIANÇAS & MATERNIDADE ---
  {
    id: 'kids-name-gen',
    name: 'Gerador de Nomes para Bebês',
    description: 'Encontre o nome perfeito e seu significado.',
    icon: 'UserPlus',
    category: 'Crianças & Maternidade',
    prompt: 'Sugira 10 nomes de bebês {gender} que combinem com o sobrenome {surname} e tenham vibe {vibe}.',
    inputs: [
      { label: 'Gênero', name: 'gender', type: 'select', options: ['Masculino', 'Feminino', 'Unissex'] },
      { label: 'Sobrenome', name: 'surname', type: 'text' },
      { label: 'Vibe/Origem', placeholder: 'Ex: Clássico, Moderno, Bíblico, Italiano', name: 'vibe', type: 'text' }
    ]
  },
  {
    id: 'kids-educational-apps',
    name: 'Recomendação de Apps Educativos',
    description: 'Tempo de tela de qualidade.',
    icon: 'Smartphone',
    category: 'Crianças & Maternidade',
    prompt: 'Sugira 3 aplicativos educativos para uma criança de {age} anos aprender {subject}.',
    inputs: [
      { label: 'Idade', name: 'age', type: 'text' },
      { label: 'Assunto', placeholder: 'Ex: Inglês, Matemática, Programação', name: 'subject', type: 'text' }
    ]
  },
  {
    id: 'kids-discipline-tips',
    name: 'Dicas de Disciplina Positiva',
    description: 'Eduque com firmeza e carinho.',
    icon: 'MessageCircle',
    category: 'Crianças & Maternidade',
    prompt: 'Como lidar com a situação de {situation} usando os princípios da disciplina positiva?',
    inputs: [{ label: 'Situação/Comportamento', name: 'situation', type: 'textarea' }]
  },
  {
    id: 'kids-toy-cleaning',
    name: 'Guia de Higienização de Brinquedos',
    description: 'Mantenha tudo limpo e seguro.',
    icon: 'Droplets',
    category: 'Crianças & Maternidade',
    prompt: 'Explique como limpar corretamente brinquedos de {material} que foram expostos a {dirt}.',
    inputs: [
      { label: 'Material', placeholder: 'Ex: Pelúcia, Plástico com bateria, Madeira', name: 'material', type: 'text' },
      { label: 'Tipo de Sujeira', name: 'dirt', type: 'text' }
    ]
  },
  {
    id: 'kids-travel-entertainment',
    name: 'Entretenimento para Viagens com Crianças',
    description: 'Viagens tranquilas para toda a família.',
    icon: 'Car',
    category: 'Crianças & Maternidade',
    prompt: 'Sugira 5 brincadeiras ou atividades sem tela para entreter crianças em uma viagem de {transport} de {hours} horas.',
    inputs: [
      { label: 'Meio de Transporte', name: 'transport', type: 'text' },
      { label: 'Duração (Horas)', name: 'hours', type: 'text' }
    ]
  },
  // --- MAIS AUTOMOTIVO & VEÍCULOS ---
  {
    id: 'auto-insurance-guide',
    name: 'Guia de Seguro Automotivo',
    description: 'Entenda as coberturas e economize.',
    icon: 'Shield',
    category: 'Automotivo & Veículos',
    prompt: 'Explique as diferenças entre as coberturas de seguro {coverages} e qual a melhor para um {profile}.',
    inputs: [
      { label: 'Coberturas', placeholder: 'Ex: Compreensiva, Terceiros, Vidros', name: 'coverages', type: 'text' },
      { label: 'Seu Perfil', name: 'profile', type: 'text' }
    ]
  },
  {
    id: 'auto-offroad-tips',
    name: 'Dicas para Condução Off-Road',
    description: 'Aventura com segurança fora da estrada.',
    icon: 'Mountain',
    category: 'Automotivo & Veículos',
    prompt: 'Dê 5 dicas essenciais para dirigir um 4x4 em terreno de {terrain}.',
    inputs: [{ label: 'Tipo de Terreno', placeholder: 'Ex: Areia fofa, Lama, Pedras', name: 'terrain', type: 'text' }]
  },
  {
    id: 'auto-classic-car-restoration',
    name: 'Guia de Restauração de Antigos',
    description: 'Traga um clássico de volta à vida.',
    icon: 'History',
    category: 'Automotivo & Veículos',
    prompt: 'Sugira os primeiros passos para restaurar a {part} de um {car_model}.',
    inputs: [
      { label: 'Modelo do Carro', name: 'car_model', type: 'text' },
      { label: 'Parte a Restaurar', placeholder: 'Ex: Funilaria, Motor, Interior', name: 'part', type: 'text' }
    ]
  },
  {
    id: 'auto-electric-car-faq',
    name: 'Tudo sobre Carros Elétricos',
    description: 'Tire suas dúvidas sobre a mobilidade do futuro.',
    icon: 'Zap',
    category: 'Automotivo & Veículos',
    prompt: 'Responda às 3 principais dúvidas sobre {topic} em relação a carros elétricos no Brasil.',
    inputs: [{ label: 'Tópico', placeholder: 'Ex: Autonomia, Carregamento residencial, Revenda', name: 'topic', type: 'text' }]
  },
  {
    id: 'auto-motorcycle-safety',
    name: 'Segurança para Motociclistas',
    description: 'Proteção e pilotagem defensiva.',
    icon: 'ShieldCheck',
    category: 'Automotivo & Veículos',
    prompt: 'Dê 5 dicas de pilotagem defensiva para motociclistas que rodam em {environment}.',
    inputs: [{ label: 'Ambiente', placeholder: 'Ex: Trânsito urbano pesado, Rodovias', name: 'environment', type: 'text' }]
  },
  // --- MAIS MEIO AMBIENTE & SUSTENTABILIDADE ---
  {
    id: 'eco-solar-energy-guide',
    name: 'Guia de Energia Solar Residencial',
    description: 'Produza sua própria energia limpa.',
    icon: 'Sun',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Explique os benefícios e o tempo médio de retorno do investimento (payback) para instalar energia solar em uma casa com conta de luz de {bill}.',
    inputs: [{ label: 'Valor da Conta de Luz', name: 'bill', type: 'text' }]
  },
  {
    id: 'eco-water-harvesting',
    name: 'Captação de Água da Chuva',
    description: 'Economize água potável de forma inteligente.',
    icon: 'Droplets',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Sugira um sistema simples de captação de água da chuva para {usage} em uma residência.',
    inputs: [{ label: 'Uso da Água', placeholder: 'Ex: Regar jardim, Lavar calçada', name: 'usage', type: 'text' }]
  },
  {
    id: 'eco-sustainable-travel',
    name: 'Dicas de Viagem Sustentável',
    description: 'Explore o mundo sem destruí-lo.',
    icon: 'Globe',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Dê 5 dicas para reduzir o impacto ambiental de uma viagem para {destination}.',
    inputs: [{ label: 'Destino', name: 'destination', type: 'text' }]
  },
  {
    id: 'eco-plastic-free-bathroom',
    name: 'Banheiro Sem Plástico',
    description: 'Higiene pessoal com menos resíduos.',
    icon: 'Trash',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Sugira 5 produtos de higiene pessoal em barra ou reutilizáveis para substituir {products}.',
    inputs: [{ label: 'Produtos Atuais', placeholder: 'Ex: Shampoo, Escova de dente, Sabonete líquido', name: 'products', type: 'text' }]
  },
  {
    id: 'eco-circular-economy',
    name: 'Explicador de Economia Circular',
    description: 'Entenda o modelo que elimina o desperdício.',
    icon: 'RefreshCw',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Explique como o conceito de economia circular pode ser aplicado na indústria de {industry}.',
    inputs: [{ label: 'Indústria', name: 'industry', type: 'text' }]
  },
  // --- MAIS HISTÓRIA & CURIOSIDADES ---
  {
    id: 'hist-evolution-of-tech',
    name: 'Evolução de Tecnologias Específicas',
    description: 'A jornada de um objeto do passado ao presente.',
    icon: 'History',
    category: 'História & Curiosidades',
    prompt: 'Conte a história da evolução do(a) {object} desde sua invenção até os dias atuais.',
    inputs: [{ label: 'Objeto/Tecnologia', placeholder: 'Ex: Telefone, Avião, Computador, Relógio', name: 'object', type: 'text' }]
  },
  {
    id: 'hist-unsolved-mysteries',
    name: 'Mistérios Históricos Não Resolvidos',
    description: 'Enigmas que desafiam os historiadores.',
    icon: 'HelpCircle',
    category: 'História & Curiosidades',
    prompt: 'Apresente as principais teorias sobre o mistério de {mystery_name}.',
    inputs: [{ label: 'Nome do Mistério', placeholder: 'Ex: Stonehenge, Triângulo das Bermudas, Manuscrito Voynich', name: 'mystery_name', type: 'text' }]
  },
  {
    id: 'hist-etymology-gen',
    name: 'Origem de Palavras e Expressões',
    description: 'Descubra de onde vêm os termos que usamos.',
    icon: 'Languages',
    category: 'História & Curiosidades',
    prompt: 'Explique a etimologia e a história por trás da palavra ou expressão "{term}".',
    inputs: [{ label: 'Palavra/Expressão', name: 'term', type: 'text' }]
  },
  {
    id: 'hist-forgotten-inventions',
    name: 'Invenções Esquecidas ou Curiosas',
    description: 'Ideias geniais (ou estranhas) que o tempo apagou.',
    icon: 'Lightbulb',
    category: 'História & Curiosidades',
    prompt: 'Fale sobre a invenção {invention_name} do século {century}. Por que ela não se popularizou?',
    inputs: [
      { label: 'Nome da Invenção', name: 'invention_name', type: 'text' },
      { label: 'Século', name: 'century', type: 'text' }
    ]
  },
  {
    id: 'hist-culture-traditions',
    name: 'Tradições Culturais pelo Mundo',
    description: 'Costumes fascinantes de diferentes povos.',
    icon: 'Globe',
    category: 'História & Curiosidades',
    prompt: 'Explique a origem e o significado da tradição {tradition} praticada em {country}.',
    inputs: [
      { label: 'Tradição', name: 'tradition', type: 'text' },
      { label: 'País/Região', name: 'country', type: 'text' }
    ]
  },
  // --- MAIS TECNOLOGIA & GADGETS ---
  {
    id: 'gadget-wearable-guide',
    name: 'Guia de Wearables (Dispositivos Vestíveis)',
    description: 'Smartwatches e fones para seu estilo de vida.',
    icon: 'Watch',
    category: 'Tecnologia & Gadgets',
    prompt: 'Sugira o melhor wearable para quem busca {goal} com orçamento {budget}.',
    inputs: [
      { label: 'Objetivo', placeholder: 'Ex: Monitoramento de saúde, Produtividade, Esportes', name: 'goal', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'gadget-privacy-audit',
    name: 'Auditoria de Privacidade Digital',
    description: 'Proteja seus dados online.',
    icon: 'Lock',
    category: 'Tecnologia & Gadgets',
    prompt: 'Dê 5 dicas para aumentar a privacidade e segurança nas redes sociais {platforms}.',
    inputs: [{ label: 'Redes Sociais', placeholder: 'Ex: Instagram, Facebook, TikTok', name: 'platforms', type: 'text' }]
  },
  {
    id: 'gadget-home-office-tech',
    name: 'Tecnologia para Home Office',
    description: 'Equipamentos para trabalhar melhor em casa.',
    icon: 'Layout',
    category: 'Tecnologia & Gadgets',
    prompt: 'Sugira 3 gadgets essenciais para melhorar a ergonomia e produtividade de um home office de {profession}.',
    inputs: [{ label: 'Sua Profissão', name: 'profession', type: 'text' }]
  },
  {
    id: 'gadget-app-recommendation',
    name: 'Recomendação de Apps Úteis',
    description: 'Ferramentas que resolvem problemas.',
    icon: 'AppWindow',
    category: 'Tecnologia & Gadgets',
    prompt: 'Sugira 3 aplicativos para {task} no sistema {os}.',
    inputs: [
      { label: 'Tarefa/Problema', placeholder: 'Ex: Organizar tarefas, Editar fotos, Aprender línguas', name: 'task', type: 'text' },
      { label: 'Sistema Operacional', name: 'os', type: 'select', options: ['Android', 'iOS', 'Windows', 'macOS'] }
    ]
  },
  {
    id: 'gadget-cloud-storage-guide',
    name: 'Guia de Armazenamento em Nuvem',
    description: 'Onde guardar seus arquivos com segurança.',
    icon: 'Cloud',
    category: 'Tecnologia & Gadgets',
    prompt: 'Compare os serviços de nuvem {services}. Qual o melhor para quem precisa de {need}?',
    inputs: [
      { label: 'Serviços', placeholder: 'Ex: Google Drive, iCloud, Dropbox', name: 'services', type: 'text' },
      { label: 'Sua Necessidade', placeholder: 'Ex: Backup de fotos, Colaboração em equipe', name: 'need', type: 'text' }
    ]
  },
  // --- CULTURA POP & GEEK ---
  {
    id: 'geek-movie-rec',
    name: 'Recomendação de Filmes e Séries',
    description: 'O que assistir a seguir.',
    icon: 'Video',
    category: 'Cultura Pop & Geek',
    prompt: 'Sugira 3 filmes ou séries para quem gostou de {liked_show} e busca algo com a vibe {vibe}.',
    inputs: [
      { label: 'O que você gostou?', name: 'liked_show', type: 'text' },
      { label: 'Vibe Desejada', placeholder: 'Ex: Sombria, Engraçada, Épica', name: 'vibe', type: 'text' }
    ]
  },
  {
    id: 'geek-comic-book-guide',
    name: 'Guia de Leitura de HQs',
    description: 'Por onde começar no mundo dos quadrinhos.',
    icon: 'BookOpen',
    category: 'Cultura Pop & Geek',
    prompt: 'Crie uma ordem de leitura recomendada para as HQs do personagem {character} da editora {publisher}.',
    inputs: [
      { label: 'Personagem', name: 'character', type: 'text' },
      { label: 'Editora', name: 'publisher', type: 'select', options: ['Marvel', 'DC', 'Image', 'Outra'] }
    ]
  },
  {
    id: 'geek-cosplay-tips',
    name: 'Dicas para Cosplay',
    description: 'Como dar vida ao seu personagem favorito.',
    icon: 'Palette',
    category: 'Cultura Pop & Geek',
    prompt: 'Dê 5 dicas de como fazer o cosplay do personagem {character}. Foco em {focus}.',
    inputs: [
      { label: 'Personagem', name: 'character', type: 'text' },
      { label: 'Foco', placeholder: 'Ex: Maquiagem, Armadura, Peruca', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'geek-anime-watchlist',
    name: 'Watchlist de Animes AI',
    description: 'Descubra novos animes baseados no seu gosto.',
    icon: 'Tv',
    category: 'Cultura Pop & Geek',
    prompt: 'Sugira 5 animes do gênero {genre} para quem já assistiu e amou {liked_anime}.',
    inputs: [
      { label: 'Gênero', name: 'genre', type: 'text' },
      { label: 'Anime Favorito', name: 'liked_anime', type: 'text' }
    ]
  },
  {
    id: 'geek-collectible-valuation',
    name: 'Estimativa de Valor de Colecionáveis',
    description: 'Saiba quanto vale seu item raro.',
    icon: 'Gem',
    category: 'Cultura Pop & Geek',
    prompt: 'Estime o valor de mercado e a raridade do item colecionável {item_name} em estado {condition}.',
    inputs: [
      { label: 'Nome do Item', name: 'item_name', type: 'text' },
      { label: 'Estado de Conservação', name: 'condition', type: 'select', options: ['Novo/Lacrado', 'Excelente', 'Bom', 'Desgastado'] }
    ]
  },
  // --- ARQUITETURA & DESIGN DE INTERIORES ---
  {
    id: 'arch-lighting-plan',
    name: 'Plano de Iluminação AI',
    description: 'Crie a atmosfera perfeita com a luz certa.',
    icon: 'Sun',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira um plano de iluminação (direta, indireta, decorativa) para um(a) {room} com estilo {style}.',
    inputs: [
      { label: 'Cômodo', name: 'room', type: 'text' },
      { label: 'Estilo', name: 'style', type: 'text' }
    ]
  },
  {
    id: 'arch-furniture-layout',
    name: 'Layout de Mobiliário',
    description: 'Otimize a circulação e o uso do espaço.',
    icon: 'Layout',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira a melhor disposição de móveis para um(a) {room} de {dimensions} metros focado em {usage}.',
    inputs: [
      { label: 'Cômodo', name: 'room', type: 'text' },
      { label: 'Dimensões (Ex: 4x5)', name: 'dimensions', type: 'text' },
      { label: 'Uso Principal', name: 'usage', type: 'text' }
    ]
  },
  {
    id: 'arch-material-selection',
    name: 'Seleção de Materiais e Revestimentos',
    description: 'Escolha os acabamentos ideais para sua obra.',
    icon: 'Layers',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira 3 combinações de revestimentos (piso, parede, bancada) para um(a) {room} com vibe {vibe}.',
    inputs: [
      { label: 'Cômodo', name: 'room', type: 'text' },
      { label: 'Vibe Desejada', name: 'vibe', type: 'text' }
    ]
  },
  {
    id: 'arch-biophilic-design',
    name: 'Design Biofílico em Casa',
    description: 'Traga a natureza para dentro do seu lar.',
    icon: 'Leaf',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Dê 5 dicas de como aplicar o design biofílico em um(a) {room} para melhorar o bem-estar.',
    inputs: [{ label: 'Cômodo', name: 'room', type: 'text' }]
  },
  {
    id: 'arch-renovation-budget',
    name: 'Estimativa de Custo de Reforma',
    description: 'Planeje seus gastos antes de quebrar tudo.',
    icon: 'Calculator',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Estime o custo médio por m2 para uma reforma de {level} em um(a) {room} na cidade de {city}.',
    inputs: [
      { label: 'Nível da Reforma', name: 'level', type: 'select', options: ['Básica (Pintura/Pisos)', 'Média (Elétrica/Hidráulica)', 'Completa/Luxo'] },
      { label: 'Cômodo', name: 'room', type: 'text' },
      { label: 'Cidade', name: 'city', type: 'text' }
    ]
  },
  // --- EMPREENDEDORISMO & STARTUPS ---
  {
    id: 'startup-pitch-deck-outline',
    name: 'Estrutura de Pitch Deck',
    description: 'Os slides que você precisa para atrair investidores.',
    icon: 'Presentation',
    category: 'Empreendedorismo & Startups',
    prompt: 'Crie um roteiro de 10 slides para um pitch deck da startup {startup_name} que resolve o problema {problem}.',
    inputs: [
      { label: 'Nome da Startup', name: 'startup_name', type: 'text' },
      { label: 'Problema que resolve', name: 'problem', type: 'textarea' }
    ]
  },
  {
    id: 'startup-mvp-definition',
    name: 'Definição de MVP (Produto Mínimo Viável)',
    description: 'Foque no essencial para lançar rápido.',
    icon: 'Zap',
    category: 'Empreendedorismo & Startups',
    prompt: 'Defina as 3 funcionalidades principais para o MVP de um(a) {product_type} focado em {target_audience}.',
    inputs: [
      { label: 'Tipo de Produto', name: 'product_type', type: 'text' },
      { label: 'Público-Alvo', name: 'target_audience', type: 'text' }
    ]
  },
  {
    id: 'startup-revenue-models',
    name: 'Modelos de Receita AI',
    description: 'Como sua startup vai ganhar dinheiro.',
    icon: 'DollarSign',
    category: 'Empreendedorismo & Startups',
    prompt: 'Sugira 3 modelos de monetização para um negócio de {business_type}.',
    inputs: [{ label: 'Tipo de Negócio', name: 'business_type', type: 'text' }]
  },
  {
    id: 'startup-growth-hacking',
    name: 'Estratégias de Growth Hacking',
    description: 'Cresça sua base de usuários exponencialmente.',
    icon: 'TrendingUp',
    category: 'Empreendedorismo & Startups',
    prompt: 'Sugira 3 experimentos de growth hacking para aumentar a retenção de usuários em um app de {app_type}.',
    inputs: [{ label: 'Tipo de App', name: 'app_type', type: 'text' }]
  },
  {
    id: 'startup-naming-gen',
    name: 'Nomes para Startups',
    description: 'Nomes curtos, memoráveis e modernos.',
    icon: 'Tag',
    category: 'Empreendedorismo & Startups',
    prompt: 'Sugira 10 nomes curtos e impactantes para uma startup de {industry} com vibe {vibe}.',
    inputs: [
      { label: 'Indústria', name: 'industry', type: 'text' },
      { label: 'Vibe', placeholder: 'Ex: Tech, Amigável, Disruptiva', name: 'vibe', type: 'text' }
    ]
  },
  // --- CIÊNCIA & ESPAÇO ---
  {
    id: 'science-astronomy-guide',
    name: 'Guia de Observação do Céu',
    description: 'O que ver no céu esta noite.',
    icon: 'Star',
    category: 'Ciência & Espaço',
    prompt: 'Liste os principais eventos astronômicos (planetas visíveis, chuvas de meteoros) para o mês de {month} no hemisfério {hemisphere}.',
    inputs: [
      { label: 'Mês', name: 'month', type: 'text' },
      { label: 'Hemisfério', name: 'hemisphere', type: 'select', options: ['Sul', 'Norte'] }
    ]
  },
  {
    id: 'science-quantum-physics-simple',
    name: 'Física Quântica para Leigos',
    description: 'Entenda os mistérios do subatômico.',
    icon: 'Zap',
    category: 'Ciência & Espaço',
    prompt: 'Explique o conceito de {concept} de forma simples usando uma analogia do dia a dia.',
    inputs: [{ label: 'Conceito Quântico', placeholder: 'Ex: Entrelaçamento, Superposição, Gato de Schrodinger', name: 'concept', type: 'text' }]
  },
  {
    id: 'science-space-exploration-news',
    name: 'Notícias de Exploração Espacial',
    description: 'Acompanhe a jornada da humanidade rumo às estrelas.',
    icon: 'Rocket',
    category: 'Ciência & Espaço',
    prompt: 'Resuma os objetivos e o estado atual da missão espacial {mission_name}.',
    inputs: [{ label: 'Nome da Missão', placeholder: 'Ex: Artemis, James Webb, Mars 2020', name: 'mission_name', type: 'text' }]
  },
  {
    id: 'science-biology-curiosities',
    name: 'Curiosidades da Biologia',
    description: 'Fatos incríveis sobre a vida na Terra.',
    icon: 'Dna',
    category: 'Ciência & Espaço',
    prompt: 'Conte 5 fatos fascinantes sobre o funcionamento do {organism_or_system}.',
    inputs: [{ label: 'Organismo/Sistema', placeholder: 'Ex: Cérebro humano, DNA, Ecossistema marinho', name: 'organism_or_system', type: 'text' }]
  },
  {
    id: 'science-climate-change-facts',
    name: 'Fatos sobre Mudanças Climáticas',
    description: 'Dados reais sobre o estado do nosso planeta.',
    icon: 'Thermometer',
    category: 'Ciência & Espaço',
    prompt: 'Explique as causas e as consequências do fenômeno {phenomenon} para o clima global.',
    inputs: [{ label: 'Fenômeno', placeholder: 'Ex: El Niño, Aquecimento dos oceanos, Derretimento das calotas', name: 'phenomenon', type: 'text' }]
  },
  // --- BEM-ESTAR MENTAL & MINDFULNESS ---
  {
    id: 'mind-anxiety-relief',
    name: 'Alívio Rápido de Ansiedade',
    description: 'Exercícios para momentos de crise.',
    icon: 'Wind',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Sugira 3 exercícios de respiração ou aterramento (grounding) para acalmar uma crise de ansiedade em {situation}.',
    inputs: [{ label: 'Situação Atual', placeholder: 'Ex: No trabalho, Antes de uma apresentação', name: 'situation', type: 'text' }]
  },
  {
    id: 'mind-daily-affirmations',
    name: 'Afirmações Diárias Positivas',
    description: 'Reprograme sua mente para o sucesso e paz.',
    icon: 'Smile',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Crie 5 afirmações poderosas para alguém que está lidando com {challenge}.',
    inputs: [{ label: 'Seu Desafio', placeholder: 'Ex: Baixa autoestima, Medo do futuro, Estresse', name: 'challenge', type: 'text' }]
  },
  {
    id: 'mind-sleep-meditation',
    name: 'Roteiro de Meditação para Sono',
    description: 'Durma profundamente e acorde renovado.',
    icon: 'Moon',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Escreva um roteiro de meditação guiada de 5 minutos focado em relaxamento progressivo para dormir.',
    inputs: []
  },
  {
    id: 'mind-digital-detox-plan',
    name: 'Plano de Detox Digital',
    description: 'Desconecte para reconectar consigo mesmo.',
    icon: 'Smartphone',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Crie um plano de 24 horas de detox digital. O que fazer no lugar das telas?',
    inputs: []
  },
  {
    id: 'mind-journaling-prompts',
    name: 'Prompts para Escrita Terapêutica',
    description: 'Explore seus sentimentos através do papel.',
    icon: 'Pen',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Sugira 3 perguntas profundas para eu responder no meu diário hoje sobre {topic}.',
    inputs: [{ label: 'Tópico de Exploração', placeholder: 'Ex: Meus medos, Meus sonhos, Meus relacionamentos', name: 'topic', type: 'text' }]
  },
  // --- MAIS CULTURA POP & GEEK ---
  {
    id: 'geek-video-game-lore',
    name: 'Explicador de Lore de Games',
    description: 'Entenda a história complexa dos seus jogos.',
    icon: 'Gamepad2',
    category: 'Cultura Pop & Geek',
    prompt: 'Explique a história de origem do personagem {character} no universo de {game}.',
    inputs: [
      { label: 'Personagem', name: 'character', type: 'text' },
      { label: 'Jogo', name: 'game', type: 'text' }
    ]
  },
  {
    id: 'geek-board-game-rules',
    name: 'Resumo de Regras de Board Game',
    description: 'Aprenda a jogar rápido.',
    icon: 'List',
    category: 'Cultura Pop & Geek',
    prompt: 'Faça um resumo das 5 regras mais importantes para começar a jogar {game_name}.',
    inputs: [{ label: 'Nome do Jogo', name: 'game_name', type: 'text' }]
  },
  {
    id: 'geek-fandom-name-gen',
    name: 'Nomes para Fandoms e Grupos',
    description: 'Identidade para sua comunidade.',
    icon: 'Users',
    category: 'Cultura Pop & Geek',
    prompt: 'Sugira 5 nomes criativos para um fandom dedicado a {topic}.',
    inputs: [{ label: 'Tópico/Obra', name: 'topic', type: 'text' }]
  },
  {
    id: 'geek-trivia-quiz-v2',
    name: 'Quiz de Cultura Geek',
    description: 'Desafie seus amigos.',
    icon: 'HelpCircle',
    category: 'Cultura Pop & Geek',
    prompt: 'Crie um quiz de 5 perguntas sobre {topic}. Inclua as respostas.',
    inputs: [{ label: 'Tema do Quiz', name: 'topic', type: 'text' }]
  },
  {
    id: 'geek-streaming-guide',
    name: 'Onde Assistir (Streaming)',
    description: 'Encontre seu filme ou série preferida.',
    icon: 'Search',
    category: 'Cultura Pop & Geek',
    prompt: 'Em quais plataformas de streaming no Brasil estão disponíveis as obras de {director_or_franchise}?',
    inputs: [{ label: 'Diretor ou Franquia', name: 'director_or_franchise', type: 'text' }]
  },
  // --- MAIS ARQUITETURA & DESIGN DE INTERIORES ---
  {
    id: 'arch-sustainable-materials',
    name: 'Materiais Sustentáveis na Construção',
    description: 'Construa com consciência ecológica.',
    icon: 'Leaf',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira 3 materiais de construção sustentáveis para substituir {traditional_material} em uma obra.',
    inputs: [{ label: 'Material Tradicional', placeholder: 'Ex: Cimento, Madeira comum, Tijolo cerâmico', name: 'traditional_material', type: 'text' }]
  },
  {
    id: 'arch-home-office-design',
    name: 'Design de Home Office Ergonômico',
    description: 'Trabalhe com conforto e estilo.',
    icon: 'LayoutTemplate',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira um layout de home office ergonômico para um espaço de {size}m2. Foco em {focus}.',
    inputs: [
      { label: 'Tamanho (m2)', name: 'size', type: 'text' },
      { label: 'Foco', placeholder: 'Ex: Silêncio, Iluminação natural, Espaço para livros', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'arch-kitchen-triangle',
    name: 'Otimização de Triângulo de Cozinha',
    description: 'Eficiência máxima no preparo de alimentos.',
    icon: 'Utensils',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Explique como aplicar o conceito de triângulo de trabalho em uma cozinha de layout {layout_type}.',
    inputs: [{ label: 'Layout da Cozinha', name: 'layout_type', type: 'select', options: ['Em L', 'Em U', 'Corredor', 'Com Ilha'] }]
  },
  {
    id: 'arch-outdoor-living',
    name: 'Design de Áreas Externas',
    description: 'Varandas e quintais para relaxar.',
    icon: 'Sun',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira ideias de decoração e mobiliário para uma área externa de {type} focada em {usage}.',
    inputs: [
      { label: 'Tipo de Área', placeholder: 'Ex: Varanda pequena, Quintal grande, Deck de piscina', name: 'type', type: 'text' },
      { label: 'Uso Principal', placeholder: 'Ex: Receber amigos, Descanso, Jardim', name: 'usage', type: 'text' }
    ]
  },
  {
    id: 'arch-smart-lighting-scenes',
    name: 'Cenas de Iluminação Inteligente',
    description: 'Automação para cada momento do dia.',
    icon: 'Zap',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Crie 3 cenas de iluminação inteligente (Ex: Cinema, Jantar, Leitura) para uma sala de estar.',
    inputs: []
  },
  // --- MAIS EMPREENDEDORISMO & STARTUPS ---
  {
    id: 'startup-competitor-analysis',
    name: 'Análise de Concorrência AI',
    description: 'Entenda seus rivais e se destaque.',
    icon: 'Search',
    category: 'Empreendedorismo & Startups',
    prompt: 'Faça uma análise SWOT simplificada da startup {startup_name} em relação ao seu principal concorrente {competitor}.',
    inputs: [
      { label: 'Sua Startup', name: 'startup_name', type: 'text' },
      { label: 'Concorrente', name: 'competitor', type: 'text' }
    ]
  },
  {
    id: 'startup-customer-persona',
    name: 'Criação de Persona de Cliente',
    description: 'Saiba exatamente para quem você está vendendo.',
    icon: 'UserCircle',
    category: 'Empreendedorismo & Startups',
    prompt: 'Crie uma persona detalhada para um cliente ideal do produto {product}. Inclua dores e desejos.',
    inputs: [{ label: 'Seu Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'startup-legal-checklist-v2',
    name: 'Checklist Jurídico para Startups',
    description: 'Evite problemas legais no futuro.',
    icon: 'Gavel',
    category: 'Empreendedorismo & Startups',
    prompt: 'Gere um checklist de 5 documentos jurídicos essenciais para uma startup que está no estágio de {stage}.',
    inputs: [{ label: 'Estágio', name: 'stage', type: 'select', options: ['Ideação', 'Validação', 'Tração/Escala'] }]
  },
  {
    id: 'startup-equity-split-tips',
    name: 'Dicas de Divisão de Equity',
    description: 'Como dividir a empresa entre os sócios.',
    icon: 'PieChart',
    category: 'Empreendedorismo & Startups',
    prompt: 'Dê conselhos sobre como dividir o equity entre {founder_count} sócios com diferentes papéis: {roles}.',
    inputs: [
      { label: 'Número de Sócios', name: 'founder_count', type: 'text' },
      { label: 'Papéis/Contribuições', name: 'roles', type: 'textarea' }
    ]
  },
  {
    id: 'startup-exit-strategy',
    name: 'Estratégias de Saída (Exit)',
    description: 'Planeje o futuro a longo prazo.',
    icon: 'RefreshCw',
    category: 'Empreendedorismo & Startups',
    prompt: 'Explique as diferenças entre os modelos de exit {models} para uma startup de {industry}.',
    inputs: [
      { label: 'Modelos', placeholder: 'Ex: IPO, Aquisição estratégica, M&A', name: 'models', type: 'text' },
      { label: 'Indústria', name: 'industry', type: 'text' }
    ]
  },
  // --- MAIS CIÊNCIA & ESPAÇO ---
  {
    id: 'science-experiment-kids',
    name: 'Experimentos Científicos Caseiros',
    description: 'Ciência divertida para fazer em casa.',
    icon: 'FlaskConical',
    category: 'Ciência & Espaço',
    prompt: 'Sugira um experimento científico simples para fazer com crianças usando {materials}. Explique a ciência por trás.',
    inputs: [{ label: 'Materiais Disponíveis', name: 'materials', type: 'text' }]
  },
  {
    id: 'science-evolution-explainer',
    name: 'Explicador de Evolução',
    description: 'Como a vida se transforma ao longo do tempo.',
    icon: 'Dna',
    category: 'Ciência & Espaço',
    prompt: 'Explique como ocorreu a evolução do(a) {species} para se adaptar ao ambiente de {environment}.',
    inputs: [
      { label: 'Espécie', name: 'species', type: 'text' },
      { label: 'Ambiente', name: 'environment', type: 'text' }
    ]
  },
  {
    id: 'science-particle-physics',
    name: 'Física de Partículas AI',
    description: 'O que compõe o universo.',
    icon: 'Zap',
    category: 'Ciência & Espaço',
    prompt: 'Explique o que é o {particle} e qual sua importância no Modelo Padrão da física.',
    inputs: [{ label: 'Partícula', placeholder: 'Ex: Bóson de Higgs, Quarks, Neutrinos', name: 'particle', type: 'text' }]
  },
  {
    id: 'science-neuroscience-hacks',
    name: 'Hacks de Neurociência para o Cérebro',
    description: 'Melhore sua memória e foco.',
    icon: 'Brain',
    category: 'Ciência & Espaço',
    prompt: 'Dê 3 dicas baseadas em neurociência para melhorar o(a) {brain_function}.',
    inputs: [{ label: 'Função Cerebral', placeholder: 'Ex: Memória de curto prazo, Foco profundo, Criatividade', name: 'brain_function', type: 'text' }]
  },
  {
    id: 'science-renewable-energy-tech',
    name: 'Tecnologias de Energia Renovável',
    description: 'O futuro da matriz energética.',
    icon: 'RefreshCw',
    category: 'Ciência & Espaço',
    prompt: 'Compare a eficiência e os desafios das tecnologias de energia {tech1} e {tech2}.',
    inputs: [
      { label: 'Tecnologia 1', name: 'tech1', type: 'text' },
      { label: 'Tecnologia 2', name: 'tech2', type: 'text' }
    ]
  },
  // --- MAIS BEM-ESTAR MENTAL & MINDFULNESS ---
  {
    id: 'mind-forgiveness-exercise',
    name: 'Exercício de Perdão AI',
    description: 'Liberte-se de mágoas do passado.',
    icon: 'Heart',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Sugira um exercício de escrita ou visualização para praticar o perdão em relação a {situation}.',
    inputs: [{ label: 'Situação/Pessoa', name: 'situation', type: 'textarea' }]
  },
  {
    id: 'mind-imposter-syndrome',
    name: 'Combatendo a Síndrome do Impostor',
    description: 'Reconheça seu valor e suas conquistas.',
    icon: 'ShieldCheck',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Dê 3 conselhos para alguém que está sentindo síndrome do impostor no cargo de {job_title}.',
    inputs: [{ label: 'Seu Cargo', name: 'job_title', type: 'text' }]
  },
  {
    id: 'mind-gratitude-letter',
    name: 'Carta de Gratidão AI',
    description: 'Expresse seu carinho por alguém especial.',
    icon: 'Mail',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Escreva uma carta de gratidão emocionante para {person_name} agradecendo por {reason}.',
    inputs: [
      { label: 'Para quem?', name: 'person_name', type: 'text' },
      { label: 'Motivo da Gratidão', name: 'reason', type: 'textarea' }
    ]
  },
  {
    id: 'mind-mindful-eating',
    name: 'Guia de Alimentação Consciente',
    description: 'Sinta o sabor e respeite seu corpo.',
    icon: 'Utensils',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Dê um passo a passo de 5 minutos para praticar mindful eating durante a refeição {meal}.',
    inputs: [{ label: 'Refeição', name: 'meal', type: 'select', options: ['Café da manhã', 'Almoço', 'Jantar', 'Lanche'] }]
  },
  {
    id: 'mind-boundaries-tips',
    name: 'Como Impor Limites Saudáveis',
    description: 'Aprenda a dizer não com respeito.',
    icon: 'Lock',
    category: 'Bem-estar Mental & Mindfulness',
    prompt: 'Sugira frases educadas mas firmes para impor um limite sobre {topic} com {person}.',
    inputs: [
      { label: 'Tópico do Limite', name: 'topic', type: 'text' },
      { label: 'Com quem?', placeholder: 'Ex: Chefe, Amigo invasivo, Familiar', name: 'person', type: 'text' }
    ]
  },
  // --- FOTOGRAFIA & AUDIOVISUAL ---
  {
    id: 'photo-composition-tips',
    name: 'Dicas de Composição Fotográfica',
    description: 'Melhore o enquadramento das suas fotos.',
    icon: 'Camera',
    category: 'Fotografia & Audiovisual',
    prompt: 'Explique a técnica de composição {technique} e como aplicá-la em fotografia de {subject}.',
    inputs: [
      { label: 'Técnica', placeholder: 'Ex: Regra dos terços, Linhas guias, Espaço negativo', name: 'technique', type: 'text' },
      { label: 'Assunto', name: 'subject', type: 'text' }
    ]
  },
  {
    id: 'photo-lighting-setup',
    name: 'Esquema de Iluminação para Estúdio',
    description: 'Configure a luz perfeita para seus retratos.',
    icon: 'Sun',
    category: 'Fotografia & Audiovisual',
    prompt: 'Sugira um esquema de iluminação de {lights_count} pontos para um ensaio de {style}.',
    inputs: [
      { label: 'Quantidade de Luzes', name: 'lights_count', type: 'select', options: ['1', '2', '3', '4+'] },
      { label: 'Estilo do Ensaio', placeholder: 'Ex: Corporativo, Moda, Low Key', name: 'style', type: 'text' }
    ]
  },
  {
    id: 'video-script-vlog',
    name: 'Roteiro para Vlog',
    description: 'Estruture seu vídeo para o YouTube.',
    icon: 'Video',
    category: 'Fotografia & Audiovisual',
    prompt: 'Crie um roteiro de {minutes} minutos para um vlog sobre {topic}. Inclua gancho inicial e CTA.',
    inputs: [
      { label: 'Tópico do Vídeo', name: 'topic', type: 'text' },
      { label: 'Duração Estimada (min)', name: 'minutes', type: 'text' }
    ]
  },
  {
    id: 'video-editing-workflow',
    name: 'Fluxo de Edição de Vídeo',
    description: 'Organize seu processo de pós-produção.',
    icon: 'Scissors',
    category: 'Fotografia & Audiovisual',
    prompt: 'Sugira um fluxo de trabalho eficiente para editar um vídeo de {video_type} no software {software}.',
    inputs: [
      { label: 'Tipo de Vídeo', name: 'video_type', type: 'text' },
      { label: 'Software', name: 'software', type: 'text' }
    ]
  },
  {
    id: 'photo-gear-recommendation',
    name: 'Recomendação de Equipamento Fotográfico',
    description: 'Escolha a câmera e lentes certas.',
    icon: 'Camera',
    category: 'Fotografia & Audiovisual',
    prompt: 'Sugira um kit de câmera e lente para um iniciante interessado em {niche} com orçamento de {budget}.',
    inputs: [
      { label: 'Nicho', placeholder: 'Ex: Astrofotografia, Macro, Eventos', name: 'niche', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  // --- MÚSICA & ÁUDIO ---
  {
    id: 'music-songwriting-prompts',
    name: 'Prompts para Composição Musical',
    description: 'Vença o bloqueio criativo na hora de compor.',
    icon: 'Music',
    category: 'Música & Áudio',
    prompt: 'Sugira um tema, uma progressão de acordes e uma ideia de refrão para uma música de {genre} sobre {mood}.',
    inputs: [
      { label: 'Gênero Musical', name: 'genre', type: 'text' },
      { label: 'Sentimento/Vibe', name: 'mood', type: 'text' }
    ]
  },
  {
    id: 'music-production-tips',
    name: 'Dicas de Produção Musical',
    description: 'Melhore a qualidade das suas tracks.',
    icon: 'Mic2',
    category: 'Música & Áudio',
    prompt: 'Como conseguir um som de {element} mais {characteristic} na mixagem?',
    inputs: [
      { label: 'Elemento', placeholder: 'Ex: Bumbo, Vocal, Sintetizador', name: 'element', type: 'text' },
      { label: 'Característica Desejada', placeholder: 'Ex: Punchy, Aveludado, Espaçoso', name: 'characteristic', type: 'text' }
    ]
  },
  {
    id: 'music-playlist-curator',
    name: 'Curador de Playlist AI',
    description: 'A trilha sonora perfeita para cada momento.',
    icon: 'Music',
    category: 'Música & Áudio',
    prompt: 'Sugira 10 músicas para uma playlist com o tema "{theme}".',
    inputs: [{ label: 'Tema da Playlist', placeholder: 'Ex: Foco no trabalho, Treino intenso, Jantar romântico', name: 'theme', type: 'text' }]
  },
  {
    id: 'audio-podcast-intro',
    name: 'Roteiro de Intro de Podcast',
    description: 'Comece seu episódio com impacto.',
    icon: 'Mic',
    category: 'Música & Áudio',
    prompt: 'Escreva uma introdução de 30 segundos para um podcast chamado {podcast_name} que fala sobre {topic}.',
    inputs: [
      { label: 'Nome do Podcast', name: 'podcast_name', type: 'text' },
      { label: 'Tópico do Episódio', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'music-instrument-learning',
    name: 'Guia de Estudo de Instrumento',
    description: 'Cronograma para evoluir na música.',
    icon: 'Music',
    category: 'Música & Áudio',
    prompt: 'Crie um plano de estudos semanal de 30 minutos por dia para aprender {instrument} focado em {level}.',
    inputs: [
      { label: 'Instrumento', name: 'instrument', type: 'text' },
      { label: 'Nível Atual', name: 'level', type: 'select', options: ['Iniciante do zero', 'Básico', 'Intermediário'] }
    ]
  },
  // --- LITERATURA & ESCRITA CRIATIVA ---
  {
    id: 'lit-character-profile',
    name: 'Perfil de Personagem Detalhado',
    description: 'Dê vida aos seus protagonistas.',
    icon: 'User',
    category: 'Literatura & Escrita Criativa',
    prompt: 'Crie um perfil psicológico e físico detalhado para um personagem {archetype} em uma história de {genre}.',
    inputs: [
      { label: 'Arquétipo', placeholder: 'Ex: Herói relutante, Mentor sábio, Vilão trágico', name: 'archetype', type: 'text' },
      { label: 'Gênero da História', name: 'genre', type: 'text' }
    ]
  },
  {
    id: 'lit-plot-twist-gen',
    name: 'Gerador de Plot Twists',
    description: 'Surpreenda seus leitores com reviravoltas.',
    icon: 'Zap',
    category: 'Literatura & Escrita Criativa',
    prompt: 'Sugira 3 reviravoltas inesperadas para uma trama onde {context}.',
    inputs: [{ label: 'Contexto da Trama', placeholder: 'Ex: Um detetive descobre que ele é o assassino', name: 'context', type: 'textarea' }]
  },
  {
    id: 'lit-world-building-atlas',
    name: 'Atlas de World Building',
    description: 'Crie universos ricos e coerentes.',
    icon: 'Globe',
    category: 'Literatura & Escrita Criativa',
    prompt: 'Descreva a cultura, geografia e sistema de governo de um reino de {vibe} em um mundo de {genre}.',
    inputs: [
      { label: 'Vibe do Reino', placeholder: 'Ex: Steampunk, Alta Fantasia, Distopia', name: 'vibe', type: 'text' },
      { label: 'Gênero', name: 'genre', type: 'text' }
    ]
  },
  {
    id: 'lit-dialogue-doctor',
    name: 'Doutor de Diálogos',
    description: 'Torne suas conversas mais naturais.',
    icon: 'MessageSquare',
    category: 'Literatura & Escrita Criativa',
    prompt: 'Reescreva o seguinte diálogo para que pareça mais {style}: "{dialogue}"',
    inputs: [
      { label: 'Diálogo Original', name: 'dialogue', type: 'textarea' },
      { label: 'Estilo Desejado', placeholder: 'Ex: Tenso, Engraçado, Formal, Gíria de rua', name: 'style', type: 'text' }
    ]
  },
  {
    id: 'lit-poetry-generator',
    name: 'Gerador de Poesia AI',
    description: 'Versos inspiradores sobre qualquer tema.',
    icon: 'Feather',
    category: 'Literatura & Escrita Criativa',
    prompt: 'Escreva um {poem_type} sobre {topic} usando metáforas relacionadas a {metaphor_source}.',
    inputs: [
      { label: 'Tipo de Poema', name: 'poem_type', type: 'select', options: ['Soneto', 'Haiku', 'Verso Livre', 'Cordel'] },
      { label: 'Tema', name: 'topic', type: 'text' },
      { label: 'Fonte de Metáforas', placeholder: 'Ex: Mar, Espaço, Outono', name: 'metaphor_source', type: 'text' }
    ]
  },
  // --- IDIOMAS & TRADUÇÃO ---
  {
    id: 'lang-slang-dictionary',
    name: 'Dicionário de Gírias e Expressões',
    description: 'Fale como um nativo.',
    icon: 'Languages',
    category: 'Idiomas & Tradução',
    prompt: 'Liste 5 gírias comuns em {language} usadas em {context} e explique seus significados.',
    inputs: [
      { label: 'Idioma', name: 'language', type: 'text' },
      { label: 'Contexto', placeholder: 'Ex: Redes sociais, Ambiente de trabalho, Festas', name: 'context', type: 'text' }
    ]
  },
  {
    id: 'lang-translation-nuance',
    name: 'Tradução com Nuances Culturais',
    description: 'Vá além da tradução literal.',
    icon: 'RefreshCw',
    category: 'Idiomas & Tradução',
    prompt: 'Traduza a frase "{text}" de {from_lang} para {to_lang}, mantendo o tom {tone} e explicando as adaptações culturais.',
    inputs: [
      { label: 'Texto Original', name: 'text', type: 'textarea' },
      { label: 'De (Idioma)', name: 'from_lang', type: 'text' },
      { label: 'Para (Idioma)', name: 'to_lang', type: 'text' },
      { label: 'Tom', placeholder: 'Ex: Sarcástico, Respeitoso, Amigável', name: 'tone', type: 'text' }
    ]
  },
  {
    id: 'lang-study-plan-immersion',
    name: 'Plano de Imersão Linguística',
    description: 'Aprenda um idioma vivendo ele.',
    icon: 'Globe',
    category: 'Idiomas & Tradução',
    prompt: 'Sugira uma rotina diária de imersão para aprender {language} sem sair de casa, incluindo podcasts, séries e apps.',
    inputs: [{ label: 'Idioma', name: 'language', type: 'text' }]
  },
  {
    id: 'lang-grammar-explainer',
    name: 'Explicador de Gramática AI',
    description: 'Entenda regras complexas de forma simples.',
    icon: 'Book',
    category: 'Idiomas & Tradução',
    prompt: 'Explique a regra de {rule} em {language} com 3 exemplos práticos.',
    inputs: [
      { label: 'Regra Gramatical', name: 'rule', type: 'text' },
      { label: 'Idioma', name: 'language', type: 'text' }
    ]
  },
  {
    id: 'lang-business-email-template',
    name: 'Template de E-mail de Negócios (Multilíngue)',
    description: 'Comunique-se profissionalmente em outro idioma.',
    icon: 'Mail',
    category: 'Idiomas & Tradução',
    prompt: 'Escreva um e-mail formal em {language} para {purpose}.',
    inputs: [
      { label: 'Idioma', name: 'language', type: 'text' },
      { label: 'Objetivo do E-mail', placeholder: 'Ex: Agendar reunião, Pedir orçamento, Agradecer parceria', name: 'purpose', type: 'text' }
    ]
  },
  // --- HOBBIES & COLECIONISMO ---
  {
    id: 'hobby-board-game-rec',
    name: 'Recomendador de Jogos de Tabuleiro',
    description: 'Encontre o próximo jogo para sua noite de diversão.',
    icon: 'Gamepad2',
    category: 'Hobbies & Colecionismo',
    prompt: 'Sugira 3 board games para quem gosta de {mechanic} e tem um grupo de {players} pessoas.',
    inputs: [
      { label: 'Mecânica Favorita', placeholder: 'Ex: Alocação de trabalhadores, Deck building', name: 'mechanic', type: 'text' },
      { label: 'Número de Jogadores', name: 'players', type: 'text' }
    ]
  },
  {
    id: 'hobby-stamp-coin-valuation',
    name: 'Guia de Numismática e Filatelia',
    description: 'Identifique e avalie moedas e selos.',
    icon: 'Coins',
    category: 'Hobbies & Colecionismo',
    prompt: 'Dê informações históricas e dicas de como avaliar a raridade de um(a) {item} de {origin} do ano {year}.',
    inputs: [
      { label: 'Item (Moeda/Selo)', name: 'item', type: 'text' },
      { label: 'Origem/País', name: 'origin', type: 'text' },
      { label: 'Ano', name: 'year', type: 'text' }
    ]
  },
  {
    id: 'hobby-gardening-indoor',
    name: 'Guia de Jardinagem em Apartamento',
    description: 'Cultive plantas mesmo em espaços pequenos.',
    icon: 'Leaf',
    category: 'Hobbies & Colecionismo',
    prompt: 'Quais as melhores plantas para um apartamento com {light_level} e como cuidar delas?',
    inputs: [{ label: 'Nível de Luz', name: 'light_level', type: 'select', options: ['Muita luz direta', 'Luz indireta/Meia sombra', 'Pouca luz'] }]
  },
  {
    id: 'hobby-model-building-tips',
    name: 'Dicas de Plastimodelismo',
    description: 'Técnicas para montar modelos perfeitos.',
    icon: 'Box',
    category: 'Hobbies & Colecionismo',
    prompt: 'Explique a técnica de {technique} para pintura de modelos de {type}.',
    inputs: [
      { label: 'Técnica', placeholder: 'Ex: Weathering, Dry brushing, Wash', name: 'technique', type: 'text' },
      { label: 'Tipo de Modelo', placeholder: 'Ex: Aviões da 2ª Guerra, Gundam, Carros clássicos', name: 'type', type: 'text' }
    ]
  },
  {
    id: 'hobby-birdwatching-guide',
    name: 'Guia de Observação de Aves',
    description: 'Identifique as aves da sua região.',
    icon: 'Eye',
    category: 'Hobbies & Colecionismo',
    prompt: 'Quais aves são comuns de se observar na região de {region} durante o {season}?',
    inputs: [
      { label: 'Região/Cidade', name: 'region', type: 'text' },
      { label: 'Estação do Ano', name: 'season', type: 'select', options: ['Primavera', 'Verão', 'Outono', 'Inverno'] }
    ]
  },
  // --- DIY & ARTESANATO ---
  {
    id: 'diy-upcycling-ideas',
    name: 'Ideias de Upcycling Criativo',
    description: 'Transforme lixo em luxo.',
    icon: 'RefreshCw',
    category: 'DIY & Artesanato',
    prompt: 'Sugira 3 projetos DIY para reaproveitar {material} e transformá-los em {target_object}.',
    inputs: [
      { label: 'Material a reaproveitar', placeholder: 'Ex: Garrafas de vidro, Paletes, Pneus velhos', name: 'material', type: 'text' },
      { label: 'O que criar?', placeholder: 'Ex: Decoração de jardim, Luminárias, Organizadores', name: 'target_object', type: 'text' }
    ]
  },
  {
    id: 'diy-crochet-pattern-helper',
    name: 'Ajudante de Padrões de Crochê/Tricô',
    description: 'Entenda e crie seus próprios pontos.',
    icon: 'Feather',
    category: 'DIY & Artesanato',
    prompt: 'Explique como fazer o ponto {stitch_name} e sugira uma aplicação para ele em um(a) {project}.',
    inputs: [
      { label: 'Nome do Ponto', name: 'stitch_name', type: 'text' },
      { label: 'Projeto', placeholder: 'Ex: Manta, Cachecol, Amigurumi', name: 'project', type: 'text' }
    ]
  },
  {
    id: 'diy-woodworking-plan',
    name: 'Plano de Marcenaria Simples',
    description: 'Projetos de madeira para iniciantes.',
    icon: 'Hammer',
    category: 'DIY & Artesanato',
    prompt: 'Crie um guia passo a passo e lista de materiais para construir um(a) {object} de madeira.',
    inputs: [{ label: 'Objeto', placeholder: 'Ex: Prateleira de temperos, Banco de jardim, Caixa de ferramentas', name: 'object', type: 'text' }]
  },
  {
    id: 'diy-soap-making-guide',
    name: 'Guia de Saboaria Artesanal',
    description: 'Faça seus próprios sabonetes naturais.',
    icon: 'Droplets',
    category: 'DIY & Artesanato',
    prompt: 'Sugira uma receita de sabonete artesanal com propriedades {property} usando óleos essenciais de {scent}.',
    inputs: [
      { label: 'Propriedade', placeholder: 'Ex: Hidratante, Esfoliante, Calmante', name: 'property', type: 'text' },
      { label: 'Aroma/Essência', name: 'scent', type: 'text' }
    ]
  },
  {
    id: 'diy-jewelry-design',
    name: 'Design de Joias e Bijuterias',
    description: 'Crie acessórios únicos.',
    icon: 'Gem',
    category: 'DIY & Artesanato',
    prompt: 'Sugira uma combinação de materiais e cores para um conjunto de colar e brincos com estilo {style}.',
    inputs: [{ label: 'Estilo', placeholder: 'Ex: Boho chic, Minimalista, Maximalista', name: 'style', type: 'text' }]
  },
  // --- FILOSOFIA & SOCIOLOGIA ---
  {
    id: 'phil-stoic-advice',
    name: 'Conselheiro Estoico AI',
    description: 'Sabedoria antiga para problemas modernos.',
    icon: 'Anchor',
    category: 'Filosofia & Sociologia',
    prompt: 'Como um filósofo estoico como {philosopher} lidaria com a situação de {situation}?',
    inputs: [
      { label: 'Filósofo', name: 'philosopher', type: 'select', options: ['Marco Aurélio', 'Sêneca', 'Epicteto'] },
      { label: 'Situação', name: 'situation', type: 'textarea' }
    ]
  },
  {
    id: 'phil-existential-questions',
    name: 'Explorador de Questões Existenciais',
    description: 'Reflexões profundas sobre a vida.',
    icon: 'HelpCircle',
    category: 'Filosofia & Sociologia',
    prompt: 'Apresente diferentes perspectivas filosóficas sobre a pergunta: "{question}"',
    inputs: [{ label: 'Pergunta Existencial', placeholder: 'Ex: Qual o sentido da vida?, O que é a felicidade?', name: 'question', type: 'text' }]
  },
  {
    id: 'soc-trend-analysis',
    name: 'Análise de Tendências Sociais',
    description: 'Entenda as mudanças no comportamento humano.',
    icon: 'TrendingUp',
    category: 'Filosofia & Sociologia',
    prompt: 'Analise o impacto social do fenômeno {phenomenon} na geração {generation}.',
    inputs: [
      { label: 'Fenômeno', placeholder: 'Ex: Trabalho remoto, Redes sociais, Minimalismo', name: 'phenomenon', type: 'text' },
      { label: 'Geração', name: 'generation', type: 'select', options: ['Alpha', 'Z', 'Millennials', 'X', 'Boomers'] }
    ]
  },
  {
    id: 'phil-ethics-dilemma',
    name: 'Analisador de Dilemas Éticos',
    description: 'Pense criticamente sobre escolhas difíceis.',
    icon: 'Scale',
    category: 'Filosofia & Sociologia',
    prompt: 'Analise o dilema ético de {dilemma} sob a ótica do {theory}.',
    inputs: [
      { label: 'Dilema', name: 'dilemma', type: 'textarea' },
      { label: 'Teoria Ética', placeholder: 'Ex: Utilitarismo, Deontologia, Ética das Virtudes', name: 'theory', type: 'text' }
    ]
  },
  {
    id: 'soc-cultural-impact',
    name: 'Impacto Cultural de Obras',
    description: 'Como a arte molda a sociedade.',
    icon: 'Globe',
    category: 'Filosofia & Sociologia',
    prompt: 'Explique como a obra {work} influenciou a cultura de {region/period}.',
    inputs: [
      { label: 'Obra (Livro/Filme/Arte)', name: 'work', type: 'text' },
      { label: 'Região ou Período', name: 'region/period', type: 'text' }
    ]
  },
  // --- PSICOLOGIA & COMPORTAMENTO ---
  {
    id: 'psych-cognitive-biases',
    name: 'Identificador de Viéses Cognitivos',
    description: 'Entenda como seu cérebro te engana.',
    icon: 'Brain',
    category: 'Psicologia & Comportamento',
    prompt: 'Explique o viés cognitivo "{bias}" e dê um exemplo de como ele afeta nossas decisões em {context}.',
    inputs: [
      { label: 'Viés', placeholder: 'Ex: Viés de confirmação, Efeito Dunning-Kruger', name: 'bias', type: 'text' },
      { label: 'Contexto', placeholder: 'Ex: Investimentos, Relacionamentos, Política', name: 'context', type: 'text' }
    ]
  },
  {
    id: 'psych-habit-builder',
    name: 'Arquiteto de Hábitos',
    description: 'Crie rotinas que duram.',
    icon: 'RefreshCw',
    category: 'Psicologia & Comportamento',
    prompt: 'Crie uma estratégia baseada em ciência para implementar o hábito de {habit} usando a técnica de {technique}.',
    inputs: [
      { label: 'Hábito Desejado', name: 'habit', type: 'text' },
      { label: 'Técnica', placeholder: 'Ex: Empilhamento de hábitos, Regra dos 2 minutos', name: 'technique', type: 'text' }
    ]
  },
  {
    id: 'psych-emotional-intelligence',
    name: 'Treinador de Inteligência Emocional',
    description: 'Melhore sua autopercepção e empatia.',
    icon: 'Heart',
    category: 'Psicologia & Comportamento',
    prompt: 'Como praticar a {skill} na situação de {situation}?',
    inputs: [
      { label: 'Habilidade', placeholder: 'Ex: Escuta ativa, Autoregulação, Empatia', name: 'skill', type: 'text' },
      { label: 'Situação', name: 'situation', type: 'textarea' }
    ]
  },
  {
    id: 'psych-body-language-tips',
    name: 'Guia de Linguagem Corporal',
    description: 'Comunique-se sem dizer uma palavra.',
    icon: 'User',
    category: 'Psicologia & Comportamento',
    prompt: 'O que a linguagem corporal de {action} geralmente comunica em um contexto de {context}?',
    inputs: [
      { label: 'Ação/Gesto', placeholder: 'Ex: Braços cruzados, Contato visual intenso', name: 'action', type: 'text' },
      { label: 'Contexto', placeholder: 'Ex: Entrevista de emprego, Primeiro encontro', name: 'context', type: 'text' }
    ]
  },
  {
    id: 'psych-motivation-booster',
    name: 'Impulsionador de Motivação AI',
    description: 'Recupere o fôlego para seus objetivos.',
    icon: 'Zap',
    category: 'Psicologia & Comportamento',
    prompt: 'Dê 3 dicas psicológicas para vencer a procrastinação em relação a {task}.',
    inputs: [{ label: 'Tarefa/Objetivo', name: 'task', type: 'text' }]
  },
  // --- POLÍTICA & ATUALIDADES ---
  {
    id: 'pol-geopolitical-analysis',
    name: 'Análise Geopolítica AI',
    description: 'Entenda os conflitos e alianças mundiais.',
    icon: 'Globe',
    category: 'Política & Atualidades',
    prompt: 'Explique as tensões geopolíticas entre {country1} e {country2} em relação ao tema {topic}.',
    inputs: [
      { label: 'País 1', name: 'country1', type: 'text' },
      { label: 'País 2', name: 'country2', type: 'text' },
      { label: 'Tema', placeholder: 'Ex: Recursos naturais, Fronteiras, Comércio', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'pol-public-policy-explainer',
    name: 'Explicador de Políticas Públicas',
    description: 'Entenda como as leis afetam sua vida.',
    icon: 'Gavel',
    category: 'Política & Atualidades',
    prompt: 'Explique os prós e contras da proposta de política pública sobre {policy_topic}.',
    inputs: [{ label: 'Tema da Política', placeholder: 'Ex: Reforma tributária, Legalização de substâncias', name: 'policy_topic', type: 'text' }]
  },
  {
    id: 'pol-election-history',
    name: 'Histórico de Eleições',
    description: 'Dados e curiosidades sobre pleitos passados.',
    icon: 'History',
    category: 'Política & Atualidades',
    prompt: 'Resuma os principais pontos e o resultado das eleições de {year} no país {country}.',
    inputs: [
      { label: 'Ano', name: 'year', type: 'text' },
      { label: 'País', name: 'country', type: 'text' }
    ]
  },
  {
    id: 'pol-ideology-checker',
    name: 'Guia de Ideologias Políticas',
    description: 'Entenda os diferentes espectros políticos.',
    icon: 'Layout',
    category: 'Política & Atualidades',
    prompt: 'Explique os princípios fundamentais do {ideology} e como ele se posiciona sobre {topic}.',
    inputs: [
      { label: 'Ideologia', placeholder: 'Ex: Liberalismo, Socialismo, Conservadorismo', name: 'ideology', type: 'text' },
      { label: 'Tópico', placeholder: 'Ex: Economia, Direitos Individuais', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'pol-fact-check-helper',
    name: 'Ajudante de Fact-Checking',
    description: 'Dicas para identificar fake news.',
    icon: 'ShieldCheck',
    category: 'Política & Atualidades',
    prompt: 'Quais são os 5 sinais de alerta para identificar se uma notícia sobre {topic} pode ser falsa?',
    inputs: [{ label: 'Tópico da Notícia', name: 'topic', type: 'text' }]
  },
  // --- ECONOMIA & MERCADO FINANCEIRO ---
  {
    id: 'econ-macro-indicators',
    name: 'Explicador de Indicadores Macroeconômicos',
    description: 'Entenda o que o PIB e a inflação dizem sobre o país.',
    icon: 'BarChart',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Explique como o indicador {indicator} afeta o poder de compra da população em um cenário de {scenario}.',
    inputs: [
      { label: 'Indicador', placeholder: 'Ex: Taxa SELIC, IPCA, PIB', name: 'indicator', type: 'text' },
      { label: 'Cenário', placeholder: 'Ex: Alta inflação, Recessão', name: 'scenario', type: 'text' }
    ]
  },
  {
    id: 'econ-stock-market-basics',
    name: 'Guia de Mercado de Ações',
    description: 'Aprenda a investir na bolsa.',
    icon: 'TrendingUp',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Explique o que é {term} e como um investidor iniciante deve analisar isso.',
    inputs: [{ label: 'Termo da Bolsa', placeholder: 'Ex: Dividend Yield, P/L, Small Caps', name: 'term', type: 'text' }]
  },
  {
    id: 'econ-crypto-trends',
    name: 'Tendências de Criptoativos',
    description: 'O mundo das moedas digitais.',
    icon: 'Coins',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Analise o potencial e os riscos da tecnologia {crypto_tech} no mercado atual.',
    inputs: [{ label: 'Tecnologia/Moeda', placeholder: 'Ex: NFTs, DeFi, Ethereum 2.0', name: 'crypto_tech', type: 'text' }]
  },
  {
    id: 'econ-business-cycle',
    name: 'Análise de Ciclos Econômicos',
    description: 'Saiba em que fase da economia estamos.',
    icon: 'RefreshCw',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Quais são as características da fase de {cycle_phase} e como as empresas devem se preparar?',
    inputs: [{ label: 'Fase do Ciclo', name: 'cycle_phase', type: 'select', options: ['Expansão', 'Pico', 'Recessão', 'Depressão', 'Recuperação'] }]
  },
  {
    id: 'econ-personal-budget-ai',
    name: 'Estrategista de Orçamento Familiar',
    description: 'Otimize seus gastos mensais.',
    icon: 'Calculator',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Sugira uma divisão de gastos usando a regra {rule} para uma renda de {income}.',
    inputs: [
      { label: 'Renda Mensal', name: 'income', type: 'text' },
      { label: 'Regra', name: 'rule', type: 'select', options: ['50/30/20', '70/20/10', '60/40'] }
    ]
  },
  // --- IMOBILIÁRIO & REAL ESTATE ---
  {
    id: 'real-estate-buying-tips',
    name: 'Dicas para Compra de Imóvel',
    description: 'Faça o melhor investimento na sua casa.',
    icon: 'Home',
    category: 'Imobiliário & Real Estate',
    prompt: 'Liste 10 itens essenciais para verificar antes de fechar a compra de um(a) {property_type} em {location}.',
    inputs: [
      { label: 'Tipo de Imóvel', name: 'property_type', type: 'text' },
      { label: 'Localização', name: 'location', type: 'text' }
    ]
  },
  {
    id: 'real-estate-rental-yield',
    name: 'Calculadora de Rentabilidade de Aluguel',
    description: 'Saiba se vale a pena investir para alugar.',
    icon: 'DollarSign',
    category: 'Imobiliário & Real Estate',
    prompt: 'Explique como calcular o Cap Rate de um imóvel de valor {value} com aluguel estimado de {rent}.',
    inputs: [
      { label: 'Valor do Imóvel', name: 'value', type: 'text' },
      { label: 'Aluguel Mensal', name: 'rent', type: 'text' }
    ]
  },
  {
    id: 'real-estate-market-trends',
    name: 'Tendências do Mercado Imobiliário',
    description: 'Onde estão as melhores oportunidades.',
    icon: 'TrendingUp',
    category: 'Imobiliário & Real Estate',
    prompt: 'Analise o impacto de {factor} no mercado imobiliário de {region}.',
    inputs: [
      { label: 'Fator', placeholder: 'Ex: Juros altos, Novos empreendimentos, Gentrificação', name: 'factor', type: 'text' },
      { label: 'Região', name: 'region', type: 'text' }
    ]
  },
  {
    id: 'real-estate-staging-tips',
    name: 'Dicas de Home Staging',
    description: 'Prepare seu imóvel para vender mais rápido.',
    icon: 'Palette',
    category: 'Imobiliário & Real Estate',
    prompt: 'Sugira 5 mudanças de baixo custo para valorizar um(a) {room} para fotos de anúncio.',
    inputs: [{ label: 'Cômodo', name: 'room', type: 'text' }]
  },
  {
    id: 'real-estate-legal-docs',
    name: 'Checklist de Documentação Imobiliária',
    description: 'Não esqueça nenhum papel importante.',
    icon: 'FileText',
    category: 'Imobiliário & Real Estate',
    prompt: 'Quais são os documentos necessários do vendedor e do imóvel para uma transação segura de {transaction_type}?',
    inputs: [{ label: 'Tipo de Transação', name: 'transaction_type', type: 'select', options: ['Compra e Venda', 'Locação', 'Permuta'] }]
  },
  // --- SEGUROS & PREVIDÊNCIA ---
  {
    id: 'ins-life-insurance-guide',
    name: 'Guia de Seguro de Vida',
    description: 'Proteja quem você ama.',
    icon: 'Shield',
    category: 'Seguros & Previdência',
    prompt: 'Explique as diferenças entre seguro de vida {type1} e {type2}. Qual o melhor para um perfil {profile}?',
    inputs: [
      { label: 'Tipo 1', placeholder: 'Ex: Termo (Temporário)', name: 'type1', type: 'text' },
      { label: 'Tipo 2', placeholder: 'Ex: Vida Inteira (Resgatável)', name: 'type2', type: 'text' },
      { label: 'Perfil', placeholder: 'Ex: Pai de família, Jovem solteiro', name: 'profile', type: 'text' }
    ]
  },
  {
    id: 'ins-retirement-planning',
    name: 'Planejador de Aposentadoria AI',
    description: 'Garanta um futuro tranquilo.',
    icon: 'Clock',
    category: 'Seguros & Previdência',
    prompt: 'Compare os planos de previdência privada PGBL e VGBL para alguém com renda de {income} que faz declaração {tax_form}.',
    inputs: [
      { label: 'Renda Mensal', name: 'income', type: 'text' },
      { label: 'Declaração de IR', name: 'tax_form', type: 'select', options: ['Completa', 'Simplificada'] }
    ]
  },
  {
    id: 'ins-health-plan-compare',
    name: 'Comparador de Planos de Saúde',
    description: 'Escolha a melhor cobertura para sua saúde.',
    icon: 'Activity',
    category: 'Seguros & Previdência',
    prompt: 'Quais os pontos principais a observar ao contratar um plano de saúde com {coverage_type} e {copay}?',
    inputs: [
      { label: 'Tipo de Cobertura', placeholder: 'Ex: Regional, Nacional, Ambulatorial + Hospitalar', name: 'coverage_type', type: 'text' },
      { label: 'Coparticipação', name: 'copay', type: 'select', options: ['Com coparticipação', 'Sem coparticipação'] }
    ]
  },
  {
    id: 'ins-home-insurance-tips',
    name: 'Dicas de Seguro Residencial',
    description: 'Proteja seu lar contra imprevistos.',
    icon: 'Home',
    category: 'Seguros & Previdência',
    prompt: 'Quais coberturas adicionais são recomendadas para um imóvel localizado em {location} sujeito a {risk}?',
    inputs: [
      { label: 'Localização', name: 'location', type: 'text' },
      { label: 'Risco Comum', placeholder: 'Ex: Alagamentos, Vendavais, Roubos', name: 'risk', type: 'text' }
    ]
  },
  {
    id: 'ins-travel-insurance-faq',
    name: 'Tudo sobre Seguro Viagem',
    description: 'Viaje com segurança para qualquer lugar.',
    icon: 'Globe',
    category: 'Seguros & Previdência',
    prompt: 'Quais as exigências mínimas de seguro viagem para entrar em {destination} e o que deve estar coberto?',
    inputs: [{ label: 'Destino', name: 'destination', type: 'text' }]
  },
  // --- LOGÍSTICA & TRANSPORTE ---
  {
    id: 'log-supply-chain-opt',
    name: 'Otimizador de Cadeia de Suprimentos',
    description: 'Reduza custos e prazos na sua logística.',
    icon: 'Truck',
    category: 'Logística & Transporte',
    prompt: 'Sugira 3 estratégias para otimizar a logística de {process} em uma empresa de {industry}.',
    inputs: [
      { label: 'Processo', placeholder: 'Ex: Last mile, Armazenagem, Cross-docking', name: 'process', type: 'text' },
      { label: 'Indústria', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'log-e-commerce-shipping',
    name: 'Estratégia de Frete para E-commerce',
    description: 'Melhore sua conversão com fretes inteligentes.',
    icon: 'Package',
    category: 'Logística & Transporte',
    prompt: 'Como estruturar uma política de frete grátis para produtos de {product_category} sem prejudicar a margem de lucro?',
    inputs: [{ label: 'Categoria de Produto', name: 'product_category', type: 'text' }]
  },
  {
    id: 'log-inventory-management',
    name: 'Gestão de Estoque AI',
    description: 'Evite rupturas e excessos.',
    icon: 'Box',
    category: 'Logística & Transporte',
    prompt: 'Explique como aplicar a metodologia {method} para o controle de estoque de {items}.',
    inputs: [
      { label: 'Metodologia', name: 'method', type: 'select', options: ['Curva ABC', 'Just-in-Time', 'PEPS/FIFO'] },
      { label: 'Tipo de Itens', name: 'items', type: 'text' }
    ]
  },
  {
    id: 'log-route-planning-tips',
    name: 'Dicas de Planejamento de Rotas',
    description: 'Entregue mais rápido gastando menos combustível.',
    icon: 'Map',
    category: 'Logística & Transporte',
    prompt: 'Quais fatores devem ser priorizados ao planejar rotas de entrega urbana em cidades com {city_characteristic}?',
    inputs: [{ label: 'Característica da Cidade', placeholder: 'Ex: Trânsito intenso, Relevo acidentado', name: 'city_characteristic', type: 'text' }]
  },
  {
    id: 'log-warehouse-automation',
    name: 'Tendências em Automação de Armazéns',
    description: 'O futuro dos centros de distribuição.',
    icon: 'Zap',
    category: 'Logística & Transporte',
    prompt: 'Como a tecnologia de {tech} pode aumentar a produtividade em um armazém de {size}m2?',
    inputs: [
      { label: 'Tecnologia', placeholder: 'Ex: Robôs AMR, WMS na nuvem, RFID', name: 'tech', type: 'text' },
      { label: 'Tamanho do Armazém', name: 'size', type: 'text' }
    ]
  },
  // --- INDÚSTRIA & MANUFATURA ---
  {
    id: 'ind-lean-manufacturing',
    name: 'Guia de Lean Manufacturing',
    description: 'Elimine desperdícios na sua produção.',
    icon: 'Activity',
    category: 'Indústria & Manufatura',
    prompt: 'Como aplicar a ferramenta {tool} para reduzir o desperdício de {waste_type} em uma linha de produção?',
    inputs: [
      { label: 'Ferramenta Lean', placeholder: 'Ex: 5S, Kanban, Poka-Yoke, Kaizen', name: 'tool', type: 'text' },
      { label: 'Tipo de Desperdício', placeholder: 'Ex: Superprodução, Espera, Defeitos', name: 'waste_type', type: 'text' }
    ]
  },
  {
    id: 'ind-industry-4-0',
    name: 'Consultor de Indústria 4.0',
    description: 'Digitalize sua fábrica.',
    icon: 'Cpu',
    category: 'Indústria & Manufatura',
    prompt: 'Quais os primeiros passos para implementar {tech} em uma indústria de {sector}?',
    inputs: [
      { label: 'Tecnologia', placeholder: 'Ex: IoT Industrial, Gêmeos Digitais, Manutenção Preditiva', name: 'tech', type: 'text' },
      { label: 'Setor', placeholder: 'Ex: Automotivo, Alimentício, Têxtil', name: 'sector', type: 'text' }
    ]
  },
  {
    id: 'ind-quality-control',
    name: 'Estrategista de Controle de Qualidade',
    description: 'Garanta a excelência dos seus produtos.',
    icon: 'CheckCircle2',
    category: 'Indústria & Manufatura',
    prompt: 'Sugira um plano de inspeção de qualidade para o processo de fabricação de {product}.',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'ind-safety-at-work',
    name: 'Segurança do Trabalho Industrial',
    description: 'Proteja sua equipe e evite acidentes.',
    icon: 'Shield',
    category: 'Indústria & Manufatura',
    prompt: 'Quais os principais EPIs e medidas de segurança coletiva para uma operação de {operation}?',
    inputs: [{ label: 'Operação', placeholder: 'Ex: Soldagem, Trabalho em altura, Manuseio de químicos', name: 'operation', type: 'text' }]
  },
  {
    id: 'ind-production-planning',
    name: 'Planejador de Produção (PCP)',
    description: 'Organize suas ordens de serviço.',
    icon: 'Calendar',
    category: 'Indústria & Manufatura',
    prompt: 'Como estruturar um cronograma de produção para atender uma demanda de {demand} unidades em {timeframe}?',
    inputs: [
      { label: 'Demanda', name: 'demand', type: 'text' },
      { label: 'Prazo', name: 'timeframe', type: 'text' }
    ]
  },
  // --- AGRONEGÓCIO & CAMPO ---
  {
    id: 'agro-precision-farming',
    name: 'Guia de Agricultura de Precisão',
    description: 'Use tecnologia para aumentar sua produtividade.',
    icon: 'Target',
    category: 'Agronegócio & Campo',
    prompt: 'Como o uso de {tech} pode melhorar o manejo da cultura de {crop}?',
    inputs: [
      { label: 'Tecnologia', placeholder: 'Ex: Drones, Sensores de solo, Telemetria', name: 'tech', type: 'text' },
      { label: 'Cultura', placeholder: 'Ex: Soja, Milho, Café', name: 'crop', type: 'text' }
    ]
  },
  {
    id: 'agro-pest-management',
    name: 'Manejo Integrado de Pragas (MIP)',
    description: 'Proteja sua lavoura de forma sustentável.',
    icon: 'ShieldCheck',
    category: 'Agronegócio & Campo',
    prompt: 'Sugira uma estratégia de controle biológico para a praga {pest} na cultura de {crop}.',
    inputs: [
      { label: 'Praga', name: 'pest', type: 'text' },
      { label: 'Cultura', name: 'crop', type: 'text' }
    ]
  },
  {
    id: 'agro-livestock-tips',
    name: 'Dicas de Pecuária Eficiente',
    description: 'Melhore o ganho de peso e a saúde do rebanho.',
    icon: 'Activity',
    category: 'Agronegócio & Campo',
    prompt: 'Sugira um plano nutricional para {animal_type} em fase de {phase} com foco em {goal}.',
    inputs: [
      { label: 'Tipo de Animal', placeholder: 'Ex: Gado de corte, Suínos, Aves', name: 'animal_type', type: 'text' },
      { label: 'Fase', placeholder: 'Ex: Recria, Engorda, Lactação', name: 'phase', type: 'text' },
      { label: 'Objetivo', placeholder: 'Ex: Ganho de peso rápido, Qualidade do leite', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'agro-market-prices',
    name: 'Análise de Mercado de Commodities',
    description: 'Saiba o melhor momento para vender sua safra.',
    icon: 'TrendingUp',
    category: 'Agronegócio & Campo',
    prompt: 'Quais fatores globais estão influenciando o preço da saca de {commodity} este mês?',
    inputs: [{ label: 'Commodity', placeholder: 'Ex: Soja, Boi gordo, Açúcar', name: 'commodity', type: 'text' }]
  },
  {
    id: 'agro-irrigation-systems',
    name: 'Sistemas de Irrigação Inteligente',
    description: 'Economize água e garanta a safra.',
    icon: 'Droplets',
    category: 'Agronegócio & Campo',
    prompt: 'Qual o sistema de irrigação mais recomendado para uma área de {size} hectares de {crop} com relevo {terrain}?',
    inputs: [
      { label: 'Tamanho da Área', name: 'size', type: 'text' },
      { label: 'Cultura', name: 'crop', type: 'text' },
      { label: 'Relevo', placeholder: 'Ex: Plano, Ondulado', name: 'terrain', type: 'text' }
    ]
  },
  // --- MARKETING DIGITAL ---
  {
    id: 'mkt-seo-meta-tags',
    name: 'Gerador de Meta Tags SEO',
    description: 'Otimize seu site para o Google.',
    icon: 'Search',
    category: 'Marketing & Social',
    prompt: 'Crie um título (SEO Title) e uma meta descrição (Meta Description) otimizados para a palavra-chave "{keyword}" para uma página sobre {topic}.',
    inputs: [
      { label: 'Palavra-chave', name: 'keyword', type: 'text' },
      { label: 'Tópico da Página', name: 'topic', type: 'text' }
    ]
  },
  {
    id: 'mkt-email-subject-lines',
    name: 'Assuntos de E-mail Irresistíveis',
    description: 'Aumente sua taxa de abertura.',
    icon: 'Mail',
    category: 'Marketing & Social',
    prompt: 'Sugira 5 assuntos de e-mail curtos e curiosos para uma campanha sobre {offer}.',
    inputs: [{ label: 'Oferta/Conteúdo', name: 'offer', type: 'text' }]
  },
  {
    id: 'mkt-google-ads-copy',
    name: 'Copy para Google Ads',
    description: 'Anúncios que vendem na rede de pesquisa.',
    icon: 'Target',
    category: 'Marketing & Social',
    prompt: 'Escreva 3 variações de títulos e descrições para um anúncio no Google Ads sobre {product}.',
    inputs: [{ label: 'Produto/Serviço', name: 'product', type: 'text' }]
  },
  {
    id: 'mkt-influencer-outreach',
    name: 'Roteiro de Abordagem para Influenciadores',
    description: 'Consiga parcerias de sucesso.',
    icon: 'Users',
    category: 'Marketing & Social',
    prompt: 'Escreva uma mensagem de abordagem para um influenciador do nicho de {niche} propondo uma parceria para a marca {brand}.',
    inputs: [
      { label: 'Nicho do Influenciador', name: 'niche', type: 'text' },
      { label: 'Nome da Marca', name: 'brand', type: 'text' }
    ]
  },
  {
    id: 'mkt-content-calendar',
    name: 'Calendário de Conteúdo Semanal',
    description: 'Organize suas postagens.',
    icon: 'Calendar',
    category: 'Marketing & Social',
    prompt: 'Crie um calendário de conteúdo de 7 dias para o Instagram de uma empresa de {business_type}.',
    inputs: [{ label: 'Tipo de Negócio', name: 'business_type', type: 'text' }]
  },
  // --- VENDAS & E-COMMERCE ---
  {
    id: 'sales-product-description',
    name: 'Descrição de Produto Persuasiva',
    description: 'Transforme visitantes em compradores.',
    icon: 'ShoppingBag',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma descrição de produto de e-commerce para {product} focando nos benefícios e usando gatilhos mentais.',
    inputs: [{ label: 'Nome do Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'sales-objection-handler',
    name: 'Quebrador de Objeções',
    description: 'Saiba o que dizer quando o cliente diz "não".',
    icon: 'MessageSquare',
    category: 'Negócios & Vendas',
    prompt: 'Como responder à objeção "{objection}" para o produto {product}?',
    inputs: [
      { label: 'Objeção do Cliente', placeholder: 'Ex: Está muito caro, Preciso falar com meu sócio', name: 'objection', type: 'text' },
      { label: 'Produto', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'sales-upsell-script',
    name: 'Roteiro de Upsell/Cross-sell',
    description: 'Aumente o ticket médio da sua venda.',
    icon: 'TrendingUp',
    category: 'Negócios & Vendas',
    prompt: 'Sugira uma oferta de upsell para um cliente que acabou de comprar {main_product}.',
    inputs: [{ label: 'Produto Principal', name: 'main_product', type: 'text' }]
  },
  {
    id: 'sales-abandoned-cart-email',
    name: 'E-mail de Carrinho Abandonado',
    description: 'Recupere vendas perdidas.',
    icon: 'ShoppingCart',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um e-mail amigável e persuasivo para um cliente que abandonou o carrinho com o produto {product}.',
    inputs: [{ label: 'Produto no Carrinho', name: 'product', type: 'text' }]
  },
  {
    id: 'sales-customer-review-reply',
    name: 'Resposta a Avaliações de Clientes',
    description: 'Gerencie sua reputação online.',
    icon: 'Star',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma resposta profissional para uma avaliação {rating} de um cliente que disse: "{review}"',
    inputs: [
      { label: 'Avaliação (Estrelas)', name: 'rating', type: 'select', options: ['1 Estrela', '2 Estrelas', '3 Estrelas', '4 Estrelas', '5 Estrelas'] },
      { label: 'Comentário do Cliente', name: 'review', type: 'textarea' }
    ]
  },
  // --- EDUCAÇÃO & ACADÊMICO ---
  {
    id: 'edu-study-summary',
    name: 'Resumidor de Textos Acadêmicos',
    description: 'Extraia os pontos principais de qualquer texto.',
    icon: 'BookOpen',
    category: 'Educação & Aprendizado',
    prompt: 'Resuma os conceitos fundamentais do texto abaixo em tópicos simples: "{text}"',
    inputs: [{ label: 'Texto para Resumir', name: 'text', type: 'textarea' }]
  },
  {
    id: 'edu-flashcard-gen',
    name: 'Gerador de Flashcards',
    description: 'Estude com repetição espaçada.',
    icon: 'Layers',
    category: 'Educação & Aprendizado',
    prompt: 'Crie 5 flashcards (Pergunta e Resposta) sobre o tema {topic}.',
    inputs: [{ label: 'Tema de Estudo', name: 'topic', type: 'text' }]
  },
  {
    id: 'edu-essay-outline',
    name: 'Esboço de Redação/Artigo',
    description: 'Estruture suas ideias antes de escrever.',
    icon: 'PenTool',
    category: 'Educação & Aprendizado',
    prompt: 'Crie um esboço estruturado (Introdução, Desenvolvimento, Conclusão) para uma redação sobre {theme}.',
    inputs: [{ label: 'Tema da Redação', name: 'theme', type: 'text' }]
  },
  {
    id: 'edu-math-problem-explainer',
    name: 'Explicador de Problemas Matemáticos',
    description: 'Entenda o passo a passo da resolução.',
    icon: 'Calculator',
    category: 'Educação & Aprendizado',
    prompt: 'Explique detalhadamente como resolver o seguinte problema de {area}: "{problem}"',
    inputs: [
      { label: 'Área da Matemática', placeholder: 'Ex: Álgebra, Geometria, Cálculo', name: 'area', type: 'text' },
      { label: 'Problema', name: 'problem', type: 'textarea' }
    ]
  },
  {
    id: 'edu-citation-helper',
    name: 'Formatador de Citações (ABNT/APA)',
    description: 'Formate suas referências bibliográficas.',
    icon: 'Quote',
    category: 'Educação & Aprendizado',
    prompt: 'Formate a seguinte referência no estilo {style}: "{source_info}"',
    inputs: [
      { label: 'Estilo', name: 'style', type: 'select', options: ['ABNT', 'APA', 'Vancouver', 'MLA'] },
      { label: 'Informações da Fonte', placeholder: 'Ex: Autor, Título, Ano, Editora', name: 'source_info', type: 'textarea' }
    ]
  },
  // --- SAÚDE & MEDICINA ---
  {
    id: 'health-symptom-checker-info',
    name: 'Informações sobre Sintomas (Educativo)',
    description: 'Entenda possíveis causas (Não substitui médico).',
    icon: 'Stethoscope',
    category: 'Saúde & Bem-estar',
    prompt: 'Quais são as causas comuns e recomendações gerais para quem apresenta {symptom}? (Inclua um aviso de que isso não é um diagnóstico médico).',
    inputs: [{ label: 'Sintoma', name: 'symptom', type: 'text' }]
  },
  {
    id: 'health-diet-plan-generator',
    name: 'Sugestão de Plano Alimentar',
    description: 'Ideias de refeições saudáveis.',
    icon: 'Apple',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira um plano alimentar de um dia para alguém com objetivo de {goal} e restrição de {restriction}.',
    inputs: [
      { label: 'Objetivo', placeholder: 'Ex: Perda de peso, Ganho de massa', name: 'goal', type: 'text' },
      { label: 'Restrição Alimentar', placeholder: 'Ex: Vegano, Sem glúten, Sem lactose', name: 'restriction', type: 'text' }
    ]
  },
  {
    id: 'health-workout-routine',
    name: 'Rotina de Treino Personalizada',
    description: 'Exercícios para fazer em casa ou na academia.',
    icon: 'Dumbbell',
    category: 'Saúde & Bem-estar',
    prompt: 'Crie um treino de {duration} minutos focado em {focus_area} para nível {level}.',
    inputs: [
      { label: 'Duração (min)', name: 'duration', type: 'text' },
      { label: 'Foco do Treino', placeholder: 'Ex: Pernas, Cardio, Full body', name: 'focus_area', type: 'text' },
      { label: 'Nível', name: 'level', type: 'select', options: ['Iniciante', 'Intermediário', 'Avançado'] }
    ]
  },
  {
    id: 'health-sleep-hygiene-tips',
    name: 'Guia de Higiene do Sono',
    description: 'Durma melhor e acorde com energia.',
    icon: 'Moon',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira uma rotina de 30 minutos antes de dormir para melhorar a qualidade do sono de quem sofre com {issue}.',
    inputs: [{ label: 'Problema no Sono', placeholder: 'Ex: Insônia, Sono agitado', name: 'issue', type: 'text' }]
  },
  {
    id: 'health-medication-reminder-text',
    name: 'Template de Lembrete de Medicação',
    description: 'Organize seus horários de remédios.',
    icon: 'Pills',
    category: 'Saúde & Bem-estar',
    prompt: 'Crie uma tabela de horários para os seguintes medicamentos: {meds_list}.',
    inputs: [{ label: 'Lista de Remédios e Frequência', placeholder: 'Ex: Remédio A (8h em 8h), Remédio B (uma vez ao dia)', name: 'meds_list', type: 'textarea' }]
  },
  // --- ENGENHARIA & CONSTRUÇÃO ---
  {
    id: 'eng-structural-basics',
    name: 'Conceitos de Engenharia Estrutural',
    description: 'Entenda como as estruturas funcionam.',
    icon: 'Building2',
    category: 'Indústria & Manufatura',
    prompt: 'Explique o conceito de {concept} em estruturas de {material}.',
    inputs: [
      { label: 'Conceito', placeholder: 'Ex: Momento fletor, Cisalhamento, Flambagem', name: 'concept', type: 'text' },
      { label: 'Material', name: 'material', type: 'select', options: ['Concreto Armado', 'Aço', 'Madeira'] }
    ]
  },
  {
    id: 'eng-project-management-tips',
    name: 'Gestão de Projetos de Engenharia',
    description: 'Mantenha sua obra no prazo e orçamento.',
    icon: 'ClipboardList',
    category: 'Indústria & Manufatura',
    prompt: 'Quais são os principais riscos e como mitigá-los em um projeto de {project_type}?',
    inputs: [{ label: 'Tipo de Projeto', placeholder: 'Ex: Construção de ponte, Reforma residencial', name: 'project_type', type: 'text' }]
  },
  {
    id: 'eng-material-quantity-calc',
    name: 'Estimativa de Quantidade de Materiais',
    description: 'Calcule o que você vai precisar.',
    icon: 'Calculator',
    category: 'Indústria & Manufatura',
    prompt: 'Estime a quantidade de {material} necessária para uma área de {area}m2 com {specs}.',
    inputs: [
      { label: 'Material', placeholder: 'Ex: Tijolos, Tinta, Piso', name: 'material', type: 'text' },
      { label: 'Área (m2)', name: 'area', type: 'text' },
      { label: 'Especificações', placeholder: 'Ex: Tijolo 9x19x19, Pintura 2 demãos', name: 'specs', type: 'text' }
    ]
  },
  {
    id: 'eng-sustainability-in-construction',
    name: 'Sustentabilidade na Construção Civil',
    description: 'Construa de forma eco-friendly.',
    icon: 'Leaf',
    category: 'Indústria & Manufatura',
    prompt: 'Sugira 3 práticas sustentáveis para implementar em um canteiro de obras de {scale}.',
    inputs: [{ label: 'Escala da Obra', name: 'scale', type: 'select', options: ['Pequena (Reforma)', 'Média (Casa)', 'Grande (Prédio/Infra)'] }]
  },
  {
    id: 'eng-technical-report-outline',
    name: 'Esboço de Relatório Técnico',
    description: 'Estruture seus laudos e vistorias.',
    icon: 'FileText',
    category: 'Indústria & Manufatura',
    prompt: 'Crie uma estrutura de tópicos para um relatório técnico de {report_type} sobre {subject}.',
    inputs: [
      { label: 'Tipo de Relatório', placeholder: 'Ex: Vistoria cautelar, Perícia de falha', name: 'report_type', type: 'text' },
      { label: 'Assunto', name: 'subject', type: 'text' }
    ]
  },
  // --- RECURSOS HUMANOS & RECRUTAMENTO ---
  {
    id: 'hr-job-description-gen',
    name: 'Gerador de Descrição de Vaga',
    description: 'Atraia os melhores talentos.',
    icon: 'UserPlus',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma descrição de vaga atraente para o cargo de {job_title} na empresa {company_name}. Inclua requisitos e benefícios.',
    inputs: [
      { label: 'Cargo', name: 'job_title', type: 'text' },
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' }
    ]
  },
  {
    id: 'hr-interview-questions',
    name: 'Perguntas para Entrevista',
    description: 'Avalie candidatos com precisão.',
    icon: 'MessageSquare',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 5 perguntas comportamentais para entrevistar um candidato à vaga de {job_title}.',
    inputs: [{ label: 'Cargo', name: 'job_title', type: 'text' }]
  },
  {
    id: 'hr-onboarding-checklist',
    name: 'Checklist de Onboarding',
    description: 'Receba novos colaboradores com excelência.',
    icon: 'CheckSquare',
    category: 'Negócios & Vendas',
    prompt: 'Crie um plano de integração para a primeira semana de um novo {job_title}.',
    inputs: [{ label: 'Cargo', name: 'job_title', type: 'text' }]
  },
  {
    id: 'hr-performance-review-template',
    name: 'Template de Avaliação de Desempenho',
    description: 'Dê feedbacks construtivos.',
    icon: 'BarChart',
    category: 'Negócios & Vendas',
    prompt: 'Escreva um feedback de avaliação de desempenho para um colaborador que se destaca em {strength} mas precisa melhorar em {weakness}.',
    inputs: [
      { label: 'Ponto Forte', name: 'strength', type: 'text' },
      { label: 'Ponto a Melhorar', name: 'weakness', type: 'text' }
    ]
  },
  {
    id: 'hr-employee-engagement-ideas',
    name: 'Ideias de Engajamento de Equipe',
    description: 'Melhore o clima organizacional.',
    icon: 'Heart',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 3 atividades de team building para uma equipe de {team_size} pessoas que trabalha em regime {work_regime}.',
    inputs: [
      { label: 'Tamanho da Equipe', name: 'team_size', type: 'text' },
      { label: 'Regime de Trabalho', name: 'work_regime', type: 'select', options: ['Presencial', 'Remoto', 'Híbrido'] }
    ]
  },
  // --- EVENTOS & FESTAS ---
  {
    id: 'event-party-theme-gen',
    name: 'Gerador de Temas de Festa',
    description: 'Temas criativos para celebrações inesquecíveis.',
    icon: 'PartyPopper',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira 3 temas criativos para uma festa de {event_type} para {audience}.',
    inputs: [
      { label: 'Tipo de Evento', placeholder: 'Ex: Aniversário, Casamento, Festa da empresa', name: 'event_type', type: 'text' },
      { label: 'Público-alvo', placeholder: 'Ex: Crianças, Jovens adultos, Família', name: 'audience', type: 'text' }
    ]
  },
  {
    id: 'event-planning-checklist',
    name: 'Checklist de Planejamento de Evento',
    description: 'Não esqueça nenhum detalhe da sua festa.',
    icon: 'ListChecks',
    category: 'Jogos & Entretenimento',
    prompt: 'Crie um cronograma de tarefas para organizar um(a) {event_name} com {guest_count} convidados.',
    inputs: [
      { label: 'Nome do Evento', name: 'event_name', type: 'text' },
      { label: 'Número de Convidados', name: 'guest_count', type: 'text' }
    ]
  },
  {
    id: 'event-invitation-text',
    name: 'Texto para Convite',
    description: 'Convites que ninguém vai querer recusar.',
    icon: 'Mail',
    category: 'Jogos & Entretenimento',
    prompt: 'Escreva um texto de convite {tone} para um(a) {event_type} que acontecerá em {date}.',
    inputs: [
      { label: 'Tipo de Evento', name: 'event_type', type: 'text' },
      { label: 'Data/Hora/Local', name: 'date', type: 'text' },
      { label: 'Tom do Convite', name: 'tone', type: 'select', options: ['Formal', 'Descontraído', 'Engraçado', 'Elegante'] }
    ]
  },
  {
    id: 'event-budget-estimator',
    name: 'Estimador de Gastos de Evento',
    description: 'Planeje suas finanças para a festa.',
    icon: 'DollarSign',
    category: 'Jogos & Entretenimento',
    prompt: 'Como distribuir um orçamento de {budget} para um(a) {event_type} de {guest_count} pessoas?',
    inputs: [
      { label: 'Orçamento Total', name: 'budget', type: 'text' },
      { label: 'Tipo de Evento', name: 'event_type', type: 'text' },
      { label: 'Número de Convidados', name: 'guest_count', type: 'text' }
    ]
  },
  {
    id: 'event-playlist-vibe',
    name: 'Vibe Musical para Eventos',
    description: 'A trilha sonora ideal para sua festa.',
    icon: 'Music',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira 5 gêneros musicais ou artistas para tocar em um(a) {event_type} com clima {mood}.',
    inputs: [
      { label: 'Tipo de Evento', name: 'event_type', type: 'text' },
      { label: 'Clima Desejado', placeholder: 'Ex: Agitado, Relaxante, Sofisticado', name: 'mood', type: 'text' }
    ]
  },
  // --- GASTRONOMIA & BEBIDAS ---
  {
    id: 'food-recipe-from-ingredients',
    name: 'Receita com o que tem na Geladeira',
    description: 'Cozinhe com o que você já tem.',
    icon: 'UtensilsCrossed',
    category: 'Gastronomia & Culinária',
    prompt: 'Crie uma receita criativa usando apenas os seguintes ingredientes: {ingredients}.',
    inputs: [{ label: 'Ingredientes Disponíveis', name: 'ingredients', type: 'textarea' }]
  },
  {
    id: 'food-wine-pairing',
    name: 'Harmonização de Vinhos e Pratos',
    description: 'A combinação perfeita para seu jantar.',
    icon: 'Wine',
    category: 'Gastronomia & Culinária',
    prompt: 'Qual o melhor tipo de vinho para acompanhar um prato de {dish}? Explique o porquê.',
    inputs: [{ label: 'Prato/Comida', name: 'dish', type: 'text' }]
  },
  {
    id: 'food-cocktail-recipe',
    name: 'Mixologista AI (Drinks)',
    description: 'Receitas de coquetéis clássicos e autorais.',
    icon: 'GlassWater',
    category: 'Gastronomia & Culinária',
    prompt: 'Crie uma receita de drink {type} usando {base_spirit} e com sabor {flavor_profile}.',
    inputs: [
      { label: 'Tipo de Drink', name: 'type', type: 'select', options: ['Com Álcool', 'Sem Álcool (Mocktail)'] },
      { label: 'Bebida Base', placeholder: 'Ex: Gin, Vodka, Café, Suco de Laranja', name: 'base_spirit', type: 'text' },
      { label: 'Perfil de Sabor', placeholder: 'Ex: Cítrico, Doce, Amargo, Refrescante', name: 'flavor_profile', type: 'text' }
    ]
  },
  {
    id: 'food-menu-planner',
    name: 'Planejador de Cardápio Semanal',
    description: 'Coma bem e varie suas refeições.',
    icon: 'Calendar',
    category: 'Gastronomia & Culinária',
    prompt: 'Crie um cardápio de almoço e jantar para 5 dias focado em uma dieta {diet_type}.',
    inputs: [{ label: 'Tipo de Dieta', placeholder: 'Ex: Mediterrânea, Low Carb, Vegetariana', name: 'diet_type', type: 'text' }]
  },
  {
    id: 'food-baking-tips',
    name: 'Dicas de Confeitaria AI',
    description: 'Bolos e doces perfeitos sempre.',
    icon: 'Cake',
    category: 'Gastronomia & Culinária',
    prompt: 'Como evitar que o {dessert} fique {common_issue}? Dê 3 dicas de mestre.',
    inputs: [
      { label: 'Doce/Sobremesa', name: 'dessert', type: 'text' },
      { label: 'Problema Comum', placeholder: 'Ex: Solado, Quebrado, Muito doce', name: 'common_issue', type: 'text' }
    ]
  },
  // --- TURISMO & HOSPITALIDADE ---
  {
    id: 'tour-itinerary-gen',
    name: 'Roteiro de Viagem Personalizado',
    description: 'Aproveite cada segundo do seu destino.',
    icon: 'Map',
    category: 'Viagens & Turismo',
    prompt: 'Crie um roteiro de {days} dias para {destination} focado em {style}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Estilo da Viagem', placeholder: 'Ex: Gastronômico, Aventura, Econômico, Luxo', name: 'style', type: 'text' }
    ]
  },
  {
    id: 'tour-packing-list',
    name: 'Checklist de Bagagem Inteligente',
    description: 'Não esqueça nada importante.',
    icon: 'Backpack',
    category: 'Viagens & Turismo',
    prompt: 'Crie uma lista de bagagem para uma viagem de {days} dias para {destination} durante o {season}.',
    inputs: [
      { label: 'Destino', name: 'destination', type: 'text' },
      { label: 'Duração (Dias)', name: 'days', type: 'text' },
      { label: 'Estação/Clima', name: 'season', type: 'text' }
    ]
  },
  {
    id: 'tour-hidden-gems',
    name: 'Lugares Secretos e "Hidden Gems"',
    description: 'Fuja dos pontos turísticos óbvios.',
    icon: 'Compass',
    category: 'Viagens & Turismo',
    prompt: 'Liste 5 lugares pouco conhecidos mas incríveis para visitar em {destination}.',
    inputs: [{ label: 'Destino', name: 'destination', type: 'text' }]
  },
  {
    id: 'tour-hotel-review-analyzer',
    name: 'Analisador de Avaliações de Hotel',
    description: 'Saiba se o hotel realmente vale a pena.',
    icon: 'Bed',
    category: 'Viagens & Turismo',
    prompt: 'Resuma os pontos positivos e negativos recorrentes nas avaliações do hotel {hotel_name} em {location}.',
    inputs: [
      { label: 'Nome do Hotel', name: 'hotel_name', type: 'text' },
      { label: 'Localização', name: 'location', type: 'text' }
    ]
  },
  {
    id: 'tour-local-etiquette',
    name: 'Guia de Etiqueta Local',
    description: 'Respeite a cultura do seu destino.',
    icon: 'Globe',
    category: 'Viagens & Turismo',
    prompt: 'Quais são as principais regras de etiqueta, gorjetas e comportamentos sociais em {country}?',
    inputs: [{ label: 'País/Cultura', name: 'country', type: 'text' }]
  },
  // --- ENTRETENIMENTO & MÍDIA ---
  {
    id: 'ent-movie-recommendation',
    name: 'Recomendador de Filmes e Séries',
    description: 'O que assistir hoje à noite?',
    icon: 'Film',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira 3 filmes ou séries parecidos com {reference} que estão disponíveis em {streaming_platform}.',
    inputs: [
      { label: 'Filme/Série de Referência', name: 'reference', type: 'text' },
      { label: 'Plataforma de Streaming', name: 'streaming_platform', type: 'text' }
    ]
  },
  {
    id: 'ent-book-club-questions',
    name: 'Perguntas para Clube do Livro',
    description: 'Estimule discussões profundas sobre sua leitura.',
    icon: 'BookOpen',
    category: 'Jogos & Entretenimento',
    prompt: 'Crie 5 perguntas instigantes para uma discussão sobre o livro {book_title} de {author}.',
    inputs: [
      { label: 'Título do Livro', name: 'book_title', type: 'text' },
      { label: 'Autor', name: 'author', type: 'text' }
    ]
  },
  {
    id: 'ent-celebrity-news-summary',
    name: 'Resumo de Notícias de Entretenimento',
    description: 'Fique por dentro do mundo dos famosos.',
    icon: 'Star',
    category: 'Jogos & Entretenimento',
    prompt: 'Resuma as últimas notícias e polêmicas envolvendo {celebrity_name}.',
    inputs: [{ label: 'Nome do Famoso', name: 'celebrity_name', type: 'text' }]
  },
  {
    id: 'ent-concert-finder-tips',
    name: 'Dicas para Comprar Ingressos de Shows',
    description: 'Não perca sua banda favorita.',
    icon: 'Ticket',
    category: 'Jogos & Entretenimento',
    prompt: 'Quais as melhores estratégias para conseguir ingressos para o show de {artist} em turnês muito concorridas?',
    inputs: [{ label: 'Artista/Banda', name: 'artist', type: 'text' }]
  },
  {
    id: 'ent-tv-show-theory-gen',
    name: 'Gerador de Teorias de Fãs',
    description: 'Crie teorias malucas sobre sua série favorita.',
    icon: 'Lightbulb',
    category: 'Jogos & Entretenimento',
    prompt: 'Crie uma teoria de fã plausível (ou absurda) sobre o final de {show_name} envolvendo o personagem {character}.',
    inputs: [
      { label: 'Nome da Série/Filme', name: 'show_name', type: 'text' },
      { label: 'Personagem', name: 'character', type: 'text' }
    ]
  },
  // --- JOGOS & E-SPORTS ---
  {
    id: 'game-rpg-campaign-hook',
    name: 'Ganchos de Campanha de RPG',
    description: 'Comece sua aventura com mistério.',
    icon: 'Sword',
    category: 'Jogos & Entretenimento',
    prompt: 'Crie um gancho inicial para uma campanha de RPG de {system} ambientada em {setting}.',
    inputs: [
      { label: 'Sistema', placeholder: 'Ex: D&D 5e, Ordem Paranormal, Cyberpunk RED', name: 'system', type: 'text' },
      { label: 'Cenário', placeholder: 'Ex: Floresta amaldiçoada, Estação espacial abandonada', name: 'setting', type: 'text' }
    ]
  },
  {
    id: 'game-esports-meta-analysis',
    name: 'Análise de Meta de E-sports',
    description: 'Entenda as estratégias dos profissionais.',
    icon: 'Trophy',
    category: 'Jogos & Entretenimento',
    prompt: 'Qual o meta atual de {game} para a posição de {role} no patch {patch}?',
    inputs: [
      { label: 'Jogo', name: 'game', type: 'text' },
      { label: 'Posição/Função', name: 'role', type: 'text' },
      { label: 'Patch/Versão', name: 'patch', type: 'text' }
    ]
  },
  {
    id: 'game-pc-build-guide',
    name: 'Guia de Montagem de PC Gamer',
    description: 'As melhores peças para seu orçamento.',
    icon: 'Cpu',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira uma configuração de PC Gamer para rodar {game} em {resolution} com orçamento de {budget}.',
    inputs: [
      { label: 'Jogo Alvo', name: 'game', type: 'text' },
      { label: 'Resolução Desejada', name: 'resolution', type: 'select', options: ['1080p', '1440p', '4K'] },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'game-speedrun-tips',
    name: 'Dicas de Speedrun',
    description: 'Termine seus jogos no menor tempo possível.',
    icon: 'Timer',
    category: 'Jogos & Entretenimento',
    prompt: 'Quais são os principais glitches ou estratégias de skip para a categoria Any% de {game}?',
    inputs: [{ label: 'Jogo', name: 'game', type: 'text' }]
  },
  {
    id: 'game-streaming-setup',
    name: 'Setup para Streamer Iniciante',
    description: 'Comece a fazer lives com qualidade.',
    icon: 'Twitch',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira um kit básico de microfone, câmera e iluminação para quem quer começar a streamar na {platform} gastando até {budget}.',
    inputs: [
      { label: 'Plataforma', name: 'platform', type: 'select', options: ['Twitch', 'YouTube', 'TikTok'] },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  // --- RELIGIÃO & CRENÇAS ---
  {
    id: 'rel-bible-study-helper',
    name: 'Ajudante de Estudo Bíblico',
    description: 'Entenda passagens e contextos.',
    icon: 'Book',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Explique o contexto histórico e a mensagem principal da passagem {verse} da Bíblia.',
    inputs: [{ label: 'Versículo/Passagem', name: 'verse', type: 'text' }]
  },
  {
    id: 'rel-prayer-generator',
    name: 'Gerador de Orações e Preces',
    description: 'Palavras de fé para momentos diversos.',
    icon: 'Heart',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Escreva uma oração/prece de {type} para alguém que está passando por {situation}.',
    inputs: [
      { label: 'Tipo', name: 'type', type: 'select', options: ['Gratidão', 'Pedido de Ajuda', 'Proteção', 'Conforto'] },
      { label: 'Situação', name: 'situation', type: 'textarea' }
    ]
  },
  {
    id: 'rel-religious-history',
    name: 'História das Religiões',
    description: 'Conheça as origens e tradições.',
    icon: 'History',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Resuma as principais crenças e a origem do {religion}.',
    inputs: [{ label: 'Religião/Doutrina', name: 'religion', type: 'text' }]
  },
  {
    id: 'rel-meditation-script-spiritual',
    name: 'Roteiro de Meditação Espiritual',
    description: 'Conecte-se com o sagrado.',
    icon: 'Wind',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Crie um roteiro de meditação guiada de 10 minutos focado na conexão com {spiritual_focus}.',
    inputs: [{ label: 'Foco Espiritual', placeholder: 'Ex: O Divino, Natureza, Paz Interior', name: 'spiritual_focus', type: 'text' }]
  },
  {
    id: 'rel-holiday-explainer',
    name: 'Explicador de Datas Religiosas',
    description: 'O significado por trás das celebrações.',
    icon: 'Calendar',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Explique o significado e as tradições da celebração de {holiday} na religião {religion}.',
    inputs: [
      { label: 'Data/Feriado', name: 'holiday', type: 'text' },
      { label: 'Religião', name: 'religion', type: 'text' }
    ]
  },
  // --- ESOTERISMO & OCULTISMO ---
  {
    id: 'eso-tarot-reading-guide',
    name: 'Guia de Significados do Tarot',
    description: 'Entenda o que as cartas dizem.',
    icon: 'Layout',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Explique o significado da carta {card_name} no Tarot, tanto na posição normal quanto invertida.',
    inputs: [{ label: 'Nome da Carta', name: 'card_name', type: 'text' }]
  },
  {
    id: 'eso-astrology-birth-chart-intro',
    name: 'Introdução ao Mapa Astral',
    description: 'Entenda os pilares da sua personalidade astral.',
    icon: 'Moon',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Explique o que significa ter o Sol em {sun}, Lua em {moon} e Ascendente em {rising}.',
    inputs: [
      { label: 'Signo Solar', name: 'sun', type: 'text' },
      { label: 'Signo Lunar', name: 'moon', type: 'text' },
      { label: 'Signo Ascendente', name: 'rising', type: 'text' }
    ]
  },
  {
    id: 'eso-numerology-calculator',
    name: 'Calculadora de Numerologia AI',
    description: 'O significado dos números na sua vida.',
    icon: 'Hash',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Calcule e explique o significado do número de destino para o nome {full_name}.',
    inputs: [{ label: 'Nome Completo', name: 'full_name', type: 'text' }]
  },
  {
    id: 'eso-crystal-healing-guide',
    name: 'Guia de Cristais e Pedras',
    description: 'Energias e propriedades dos minerais.',
    icon: 'Gem',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Quais são as propriedades energéticas do cristal {crystal_name} e como limpá-lo?',
    inputs: [{ label: 'Nome do Cristal', name: 'crystal_name', type: 'text' }]
  },
  {
    id: 'eso-dream-interpretation',
    name: 'Interpretador de Sonhos AI',
    description: 'Descubra as mensagens do seu subconsciente.',
    icon: 'CloudMoon',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Interprete o simbolismo de um sonho onde {dream_description}.',
    inputs: [{ label: 'Descrição do Sonho', name: 'dream_description', type: 'textarea' }]
  },
  // --- SOBREVIVENCIALISMO & BUSHCRAFT ---
  {
    id: 'surv-emergency-kit-checklist',
    name: 'Checklist de Kit de Emergência (Bug Out Bag)',
    description: 'Esteja preparado para qualquer desastre.',
    icon: 'Backpack',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Liste os itens essenciais para um kit de sobrevivência de 72 horas para uma pessoa em ambiente {environment}.',
    inputs: [{ label: 'Ambiente', name: 'environment', type: 'select', options: ['Urbano', 'Rural/Mata', 'Litorâneo'] }]
  },
  {
    id: 'surv-water-purification',
    name: 'Métodos de Purificação de Água',
    description: 'Como conseguir água potável na natureza.',
    icon: 'Droplets',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Explique 3 métodos diferentes para purificar água encontrada na natureza em uma situação de emergência.',
    inputs: []
  },
  {
    id: 'surv-shelter-building',
    name: 'Construção de Abrigos Improvisados',
    description: 'Proteja-se dos elementos.',
    icon: 'Tent',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Como construir um abrigo tipo {shelter_type} usando apenas materiais naturais encontrados em uma floresta {forest_type}?',
    inputs: [
      { label: 'Tipo de Abrigo', placeholder: 'Ex: Debris hut, Lean-to', name: 'shelter_type', type: 'text' },
      { label: 'Tipo de Floresta', placeholder: 'Ex: Tropical, Temperada, Pinheiros', name: 'forest_type', type: 'text' }
    ]
  },
  {
    id: 'surv-fire-starting-techniques',
    name: 'Técnicas de Fogo Primitivo',
    description: 'Faça fogo sem fósforos ou isqueiro.',
    icon: 'Flame',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Explique o passo a passo da técnica de {technique} para iniciar fogo.',
    inputs: [{ label: 'Técnica', name: 'technique', type: 'select', options: ['Bow Drill (Arco)', 'Hand Drill (Mão)', 'Pedra e Aço', 'Lente de aumento'] }]
  },
  {
    id: 'surv-foraging-basics',
    name: 'Guia de Forrageamento (Plantas Comestíveis)',
    description: 'Identifique alimentos na natureza.',
    icon: 'Leaf',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Quais são as 5 plantas silvestres comestíveis mais comuns na região de {region} e como identificá-las com segurança?',
    inputs: [{ label: 'Região', name: 'region', type: 'text' }]
  },
  // --- MARINHA & NAVEGAÇÃO ---
  {
    id: 'nav-knot-tying-guide',
    name: 'Guia de Nós Marinheiros',
    description: 'Nós essenciais para navegação e uso geral.',
    icon: 'Anchor',
    category: 'Esportes & Fitness',
    prompt: 'Explique como fazer o nó {knot_name} e qual sua principal utilidade na marinha.',
    inputs: [{ label: 'Nome do Nó', placeholder: 'Ex: Lais de Guia, Volta do Fiel, Direito', name: 'knot_name', type: 'text' }]
  },
  {
    id: 'nav-weather-reading-sea',
    name: 'Leitura de Tempo no Mar',
    description: 'Identifique tempestades antes que elas cheguem.',
    icon: 'CloudRain',
    category: 'Esportes & Fitness',
    prompt: 'Quais sinais visuais no céu e no mar indicam a aproximação de uma frente fria ou tempestade em alto mar?',
    inputs: []
  },
  {
    id: 'nav-boat-maintenance-checklist',
    name: 'Checklist de Manutenção de Embarcação',
    description: 'Mantenha seu barco sempre pronto para navegar.',
    icon: 'Settings',
    category: 'Esportes & Fitness',
    prompt: 'Crie um cronograma de manutenção preventiva para um(a) {boat_type} com motor {engine_type}.',
    inputs: [
      { label: 'Tipo de Barco', placeholder: 'Ex: Lancha, Veleiro, Jet Ski', name: 'boat_type', type: 'text' },
      { label: 'Tipo de Motor', name: 'engine_type', type: 'select', options: ['Popa', 'Centro-rabeta', 'Centro (Eixo)'] }
    ]
  },
  {
    id: 'nav-sailing-terms-dictionary',
    name: 'Dicionário de Termos Náuticos',
    description: 'Fale como um verdadeiro marinheiro.',
    icon: 'Anchor',
    category: 'Esportes & Fitness',
    prompt: 'Explique o significado dos termos náuticos: {terms}.',
    inputs: [{ label: 'Termos (separados por vírgula)', placeholder: 'Ex: Bombordo, Estibordo, Adriça, Escota', name: 'terms', type: 'text' }]
  },
  {
    id: 'nav-safety-at-sea',
    name: 'Segurança e Salvatagem no Mar',
    description: 'Equipamentos e procedimentos de emergência.',
    icon: 'LifeBuoy',
    category: 'Esportes & Fitness',
    prompt: 'Quais são os itens obrigatórios de salvatagem para uma embarcação de esporte e recreio navegando em {navigation_area}?',
    inputs: [{ label: 'Área de Navegação', name: 'navigation_area', type: 'select', options: ['Navegação Interior', 'Mar Aberto (Costeira)', 'Mar Aberto (Oceânica)'] }]
  },
  // --- AVIAÇÃO & AERONÁUTICA ---
  {
    id: 'av-flight-plan-basics',
    name: 'Conceitos de Plano de Voo',
    description: 'Entenda como os pilotos planejam suas rotas.',
    icon: 'Plane',
    category: 'Tecnologia & Gadgets',
    prompt: 'Explique os principais elementos de um plano de voo VFR para uma aeronave de pequeno porte.',
    inputs: []
  },
  {
    id: 'av-aircraft-identification',
    name: 'Identificador de Aeronaves',
    description: 'Conheça os diferentes modelos de aviões.',
    icon: 'Plane',
    category: 'Tecnologia & Gadgets',
    prompt: 'Quais são as principais características visuais para identificar um {aircraft_model}?',
    inputs: [{ label: 'Modelo da Aeronave', placeholder: 'Ex: Boeing 737, Airbus A320, Cessna 172', name: 'aircraft_model', type: 'text' }]
  },
  {
    id: 'av-aerodynamics-explainer',
    name: 'Explicador de Aerodinâmica',
    description: 'Como os aviões conseguem voar.',
    icon: 'Wind',
    category: 'Tecnologia & Gadgets',
    prompt: 'Explique como as quatro forças do voo ({forces}) interagem durante a fase de {flight_phase}.',
    inputs: [
      { label: 'Forças', placeholder: 'Ex: Sustentação, Peso, Tração, Arrasto', name: 'forces', type: 'text' },
      { label: 'Fase do Voo', name: 'flight_phase', type: 'select', options: ['Decolagem', 'Cruzeiro', 'Pouso'] }
    ]
  },
  {
    id: 'av-pilot-training-steps',
    name: 'Passo a Passo para se Tornar Piloto',
    description: 'O caminho para as nuvens.',
    icon: 'GraduationCap',
    category: 'Tecnologia & Gadgets',
    prompt: 'Quais são os requisitos e etapas para obter a licença de {license_type} no Brasil?',
    inputs: [{ label: 'Tipo de Licença', name: 'license_type', type: 'select', options: ['Piloto Privado (PP)', 'Piloto Comercial (PC)', 'Piloto de Linha Aérea (PLA)'] }]
  },
  {
    id: 'av-aviation-safety-culture',
    name: 'Cultura de Segurança na Aviação',
    description: 'Por que voar é o meio de transporte mais seguro.',
    icon: 'ShieldCheck',
    category: 'Tecnologia & Gadgets',
    prompt: 'Explique o conceito de {concept} e como ele contribui para a segurança de voo.',
    inputs: [{ label: 'Conceito', placeholder: 'Ex: CRM (Crew Resource Management), Checklist, Redundância', name: 'concept', type: 'text' }]
  },
  // --- DEFESA & SEGURANÇA ---
  {
    id: 'def-personal-safety-tips',
    name: 'Dicas de Segurança Pessoal Urbana',
    description: 'Proteja-se no dia a dia nas cidades.',
    icon: 'Shield',
    category: 'Jurídico & Compliance',
    prompt: 'Quais são as 5 principais dicas de segurança preventiva para quem transita em {context}?',
    inputs: [{ label: 'Contexto', placeholder: 'Ex: Transporte público à noite, Caixas eletrônicos, Viagens sozinho', name: 'context', type: 'text' }]
  },
  {
    id: 'def-home-security-audit',
    name: 'Auditoria de Segurança Residencial',
    description: 'Identifique pontos vulneráveis na sua casa.',
    icon: 'Lock',
    category: 'Jurídico & Compliance',
    prompt: 'Crie um checklist de segurança para uma residência tipo {home_type} focando em {focus_area}.',
    inputs: [
      { label: 'Tipo de Residência', name: 'home_type', type: 'select', options: ['Casa de rua', 'Apartamento', 'Condomínio fechado'] },
      { label: 'Foco da Auditoria', placeholder: 'Ex: Iluminação, Alarmes, Barreiras físicas', name: 'focus_area', type: 'text' }
    ]
  },
  {
    id: 'def-cyber-defense-basics',
    name: 'Defesa Cibernética para Usuários',
    description: 'Proteja seus dados e senhas online.',
    icon: 'ShieldAlert',
    category: 'Jurídico & Compliance',
    prompt: 'Como se proteger contra ataques de {attack_type} e o que fazer caso seja vítima?',
    inputs: [{ label: 'Tipo de Ataque', placeholder: 'Ex: Phishing, Ransomware, Engenharia Social', name: 'attack_type', type: 'text' }]
  },
  {
    id: 'def-crisis-management-plan',
    name: 'Plano de Gestão de Crises',
    description: 'Saiba como agir em situações extremas.',
    icon: 'AlertTriangle',
    category: 'Jurídico & Compliance',
    prompt: 'Quais os passos imediatos de um plano de contingência para uma empresa que sofreu {crisis_event}?',
    inputs: [{ label: 'Evento de Crise', placeholder: 'Ex: Vazamento de dados, Incêndio, Greve geral', name: 'crisis_event', type: 'text' }]
  },
  {
    id: 'def-self-defense-concepts',
    name: 'Conceitos de Autodefesa',
    description: 'Mentalidade e técnicas de prevenção.',
    icon: 'Activity',
    category: 'Jurídico & Compliance',
    prompt: 'Explique o conceito de {concept} na autodefesa e como praticá-lo.',
    inputs: [{ label: 'Conceito', placeholder: 'Ex: Consciência situacional, Desescalada verbal', name: 'concept', type: 'text' }]
  },
  // --- FILANTROPIA & ONGs ---
  {
    id: 'ngo-fundraising-ideas',
    name: 'Ideias de Captação de Recursos',
    description: 'Financie sua causa social.',
    icon: 'HeartHandshake',
    category: 'Empreendedorismo & Startups',
    prompt: 'Sugira 3 estratégias criativas de fundraising para uma ONG que trabalha com {cause}.',
    inputs: [{ label: 'Causa Social', placeholder: 'Ex: Proteção animal, Educação infantil, Reflorestamento', name: 'cause', type: 'text' }]
  },
  {
    id: 'ngo-volunteer-recruitment',
    name: 'Roteiro de Recrutamento de Voluntários',
    description: 'Engaje pessoas no seu projeto.',
    icon: 'Users',
    category: 'Empreendedorismo & Startups',
    prompt: 'Escreva um post para redes sociais convidando voluntários para a função de {role} no projeto {project_name}.',
    inputs: [
      { label: 'Função do Voluntário', name: 'role', type: 'text' },
      { label: 'Nome do Projeto', name: 'project_name', type: 'text' }
    ]
  },
  {
    id: 'ngo-social-impact-metrics',
    name: 'Métricas de Impacto Social',
    description: 'Meça o resultado do seu trabalho.',
    icon: 'BarChart',
    category: 'Empreendedorismo & Startups',
    prompt: 'Quais são os principais KPIs para medir o impacto social de um projeto de {project_type}?',
    inputs: [{ label: 'Tipo de Projeto', name: 'project_type', type: 'text' }]
  },
  {
    id: 'ngo-partnership-proposal',
    name: 'Proposta de Parceria Corporativa',
    description: 'Consiga apoio de empresas para sua ONG.',
    icon: 'Briefcase',
    category: 'Empreendedorismo & Startups',
    prompt: 'Escreva um e-mail de apresentação para propor uma parceria de responsabilidade social entre a ONG {ngo_name} e a empresa {company_name}.',
    inputs: [
      { label: 'Nome da ONG', name: 'ngo_name', type: 'text' },
      { label: 'Nome da Empresa', name: 'company_name', type: 'text' }
    ]
  },
  {
    id: 'ngo-storytelling-for-causes',
    name: 'Storytelling para Causas Sociais',
    description: 'Comova e engaje através de histórias.',
    icon: 'Feather',
    category: 'Empreendedorismo & Startups',
    prompt: 'Crie um roteiro de vídeo curto (Reels/TikTok) contando a história de superação de {beneficiary} graças ao projeto {project}.',
    inputs: [
      { label: 'Beneficiário (Ex: Uma criança, Um animal)', name: 'beneficiary', type: 'text' },
      { label: 'Nome do Projeto', name: 'project', type: 'text' }
    ]
  },
  // --- URBANISMO & CIDADES INTELIGENTES ---
  {
    id: 'urb-smart-city-solutions',
    name: 'Soluções para Cidades Inteligentes',
    description: 'Tecnologia a serviço da cidadania.',
    icon: 'Building',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Como a tecnologia de {tech} pode resolver o problema de {urban_problem} em grandes metrópoles?',
    inputs: [
      { label: 'Tecnologia', placeholder: 'Ex: Sensores IoT, Big Data, IA', name: 'tech', type: 'text' },
      { label: 'Problema Urbano', placeholder: 'Ex: Trânsito, Gestão de resíduos, Segurança pública', name: 'urban_problem', type: 'text' }
    ]
  },
  {
    id: 'urb-sustainable-mobility',
    name: 'Plano de Mobilidade Sustentável',
    description: 'Cidades mais fáceis de transitar.',
    icon: 'Bike',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira 3 intervenções urbanísticas para incentivar o uso de {transport_mode} no bairro {neighborhood}.',
    inputs: [
      { label: 'Modo de Transporte', name: 'transport_mode', type: 'select', options: ['Bicicletas', 'Caminhada', 'Transporte Público'] },
      { label: 'Bairro/Região', name: 'neighborhood', type: 'text' }
    ]
  },
  {
    id: 'urb-public-space-design',
    name: 'Design de Espaços Públicos',
    description: 'Crie praças e parques que as pessoas amem.',
    icon: 'TreeDeciduous',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Quais elementos de design urbano são essenciais para tornar uma praça {vibe} e acessível para {audience}?',
    inputs: [
      { label: 'Vibe', placeholder: 'Ex: Vibrante, Relaxante, Tecnológica', name: 'vibe', type: 'text' },
      { label: 'Público', placeholder: 'Ex: Idosos, Crianças, Jovens skatistas', name: 'audience', type: 'text' }
    ]
  },
  {
    id: 'urb-urban-farming-ideas',
    name: 'Ideias de Agricultura Urbana',
    description: 'Traga o campo para dentro da cidade.',
    icon: 'Leaf',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Como implementar uma horta comunitária em um(a) {space_type} urbano e quais os benefícios sociais?',
    inputs: [{ label: 'Tipo de Espaço', placeholder: 'Ex: Telhado de prédio, Terreno baldio, Escola pública', name: 'space_type', type: 'text' }]
  },
  {
    id: 'urb-gentrification-analysis',
    name: 'Análise de Gentrificação',
    description: 'Entenda os impactos sociais da renovação urbana.',
    icon: 'TrendingUp',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Explique o fenômeno da gentrificação no bairro {neighborhood} e sugira medidas para mitigar a expulsão de moradores antigos.',
    inputs: [{ label: 'Bairro/Cidade', name: 'neighborhood', type: 'text' }]
  },
  // --- FUTUROLOGIA & PREVISÕES ---
  {
    id: 'fut-tech-trends-2030',
    name: 'Tendências Tecnológicas 2030',
    description: 'Como será o mundo daqui a uma década.',
    icon: 'Zap',
    category: 'Ciência & Espaço',
    prompt: 'Como a evolução da {tech} impactará o mercado de {industry} nos próximos 10 anos?',
    inputs: [
      { label: 'Tecnologia', placeholder: 'Ex: Computação Quântica, Biotecnologia', name: 'tech', type: 'text' },
      { label: 'Indústria/Setor', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'fut-future-of-work',
    name: 'O Futuro do Trabalho',
    description: 'Prepare-se para as novas profissões.',
    icon: 'Briefcase',
    category: 'Ciência & Espaço',
    prompt: 'Quais serão as 3 habilidades mais valorizadas para um profissional de {field} em um mundo dominado por {trend}?',
    inputs: [
      { label: 'Área de Atuação', name: 'field', type: 'text' },
      { label: 'Tendência', placeholder: 'Ex: Inteligência Artificial, Economia Circular', name: 'trend', type: 'text' }
    ]
  },
  {
    id: 'fut-space-colonization',
    name: 'Colonização Espacial AI',
    description: 'A vida além da Terra.',
    icon: 'Rocket',
    category: 'Ciência & Espaço',
    prompt: 'Quais os principais desafios tecnológicos e éticos para estabelecer uma colônia humana em {planet}?',
    inputs: [{ label: 'Planeta/Lua', name: 'planet', type: 'select', options: ['Marte', 'Lua', 'Europa (Lua de Júpiter)'] }]
  },
  {
    id: 'fut-climate-scenarios',
    name: 'Cenários Climáticos Futuros',
    description: 'Entenda os impactos do aquecimento global.',
    icon: 'CloudRain',
    category: 'Ciência & Espaço',
    prompt: 'Descreva como seria a vida na cidade de {city} em um cenário de aumento de {temp} graus na temperatura global.',
    inputs: [
      { label: 'Cidade', name: 'city', type: 'text' },
      { label: 'Aumento (ºC)', name: 'temp', type: 'select', options: ['1.5ºC', '2.0ºC', '3.0ºC+'] }
    ]
  },
  {
    id: 'fut-transhumanism-ethics',
    name: 'Ética do Transumanismo',
    description: 'A fusão entre homem e máquina.',
    icon: 'Cpu',
    category: 'Ciência & Espaço',
    prompt: 'Analise as implicações éticas e sociais do uso de {tech} para o aprimoramento humano.',
    inputs: [{ label: 'Tecnologia', placeholder: 'Ex: Chips cerebrais, Edição genética CRISPR', name: 'tech', type: 'text' }]
  },
  // --- GENEALOGIA & ANCESTRALIDADE ---
  {
    id: 'gen-family-tree-starter',
    name: 'Iniciador de Árvore Genealógica',
    description: 'Descubra suas raízes.',
    icon: 'Network',
    category: 'História & Curiosidades',
    prompt: 'Quais os primeiros passos para pesquisar a ancestralidade de uma família com sobrenome {surname} de origem {origin}?',
    inputs: [
      { label: 'Sobrenome', name: 'surname', type: 'text' },
      { label: 'Origem Provável', placeholder: 'Ex: Italiana, Portuguesa, Indígena, Africana', name: 'origin', type: 'text' }
    ]
  },
  {
    id: 'gen-dna-test-explainer',
    name: 'Explicador de Testes de DNA',
    description: 'Entenda seus resultados de etnicidade.',
    icon: 'Dna',
    category: 'História & Curiosidades',
    prompt: 'Explique o que significa um resultado de {percentage}% de ancestralidade {ethnicity} em um teste de DNA autossômico.',
    inputs: [
      { label: 'Porcentagem', name: 'percentage', type: 'text' },
      { label: 'Etnia/Região', name: 'ethnicity', type: 'text' }
    ]
  },
  {
    id: 'gen-historical-context-ancestor',
    name: 'Contexto Histórico do Antepassado',
    description: 'Saiba como seus avós viviam.',
    icon: 'History',
    category: 'História & Curiosidades',
    prompt: 'Descreva como era a vida cotidiana em {location} no ano {year} para uma família de classe {social_class}.',
    inputs: [
      { label: 'Localização', name: 'location', type: 'text' },
      { label: 'Ano', name: 'year', type: 'text' },
      { label: 'Classe Social', name: 'social_class', type: 'select', options: ['Trabalhadora/Camponesa', 'Média', 'Elite'] }
    ]
  },
  {
    id: 'gen-surname-meaning',
    name: 'Significado e Origem de Sobrenomes',
    description: 'A história por trás do seu nome.',
    icon: 'Book',
    category: 'História & Curiosidades',
    prompt: 'Qual a etimologia e a história do sobrenome {surname}?',
    inputs: [{ label: 'Sobrenome', name: 'surname', type: 'text' }]
  },
  {
    id: 'gen-archival-research-tips',
    name: 'Dicas de Pesquisa em Arquivos',
    description: 'Onde encontrar documentos antigos.',
    icon: 'Search',
    category: 'História & Curiosidades',
    prompt: 'Quais os melhores arquivos digitais ou físicos para buscar certidões de nascimento de antepassados em {country}?',
    inputs: [{ label: 'País/Estado', name: 'country', type: 'text' }]
  },
  // --- ETIQUETA & BOAS MANEIRAS ---
  {
    id: 'et-dining-etiquette',
    name: 'Etiqueta à Mesa',
    description: 'Sinta-se seguro em jantares formais.',
    icon: 'Utensils',
    category: 'Relacionamentos & Social',
    prompt: 'Explique as regras de etiqueta para um jantar de {event_type}, focando no uso de {focus}.',
    inputs: [
      { label: 'Tipo de Evento', placeholder: 'Ex: Casamento, Jantar de negócios', name: 'event_type', type: 'text' },
      { label: 'Foco da Dica', placeholder: 'Ex: Talheres, Guardanapo, Postura', name: 'focus', type: 'text' }
    ]
  },
  {
    id: 'et-digital-etiquette',
    name: 'Netiqueta (Etiqueta Digital)',
    description: 'Comporte-se bem no mundo online.',
    icon: 'Smartphone',
    category: 'Relacionamentos & Social',
    prompt: 'Quais as regras de etiqueta para the uso de {platform} em um contexto {context}?',
    inputs: [
      { label: 'Plataforma', placeholder: 'Ex: WhatsApp, LinkedIn, Zoom', name: 'platform', type: 'text' },
      { label: 'Contexto', name: 'context', type: 'select', options: ['Profissional', 'Pessoal/Amigos'] }
    ]
  },
  {
    id: 'et-gift-giving-guide',
    name: 'Guia de Presentes e Agradecimentos',
    description: 'Acerte sempre no presente.',
    icon: 'Gift',
    category: 'Relacionamentos & Social',
    prompt: 'Sugira um presente apropriado para {person} em um(a) {occasion} com orçamento de {budget}.',
    inputs: [
      { label: 'Para quem?', name: 'person', type: 'text' },
      { label: 'Ocasião', name: 'occasion', type: 'text' },
      { label: 'Orçamento', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'et-wedding-guest-rules',
    name: 'Manual do Convidado de Casamento',
    description: 'O que fazer e o que evitar.',
    icon: 'Heart',
    category: 'Relacionamentos & Social',
    prompt: 'Quais os principais "dos and don\'ts" para um convidado em um casamento {style}?',
    inputs: [{ label: 'Estilo do Casamento', placeholder: 'Ex: Na praia, Black tie, No campo', name: 'style', type: 'text' }]
  },
  {
    id: 'et-business-etiquette-intl',
    name: 'Etiqueta de Negócios Internacional',
    description: 'Tenha sucesso em reuniões globais.',
    icon: 'Globe',
    category: 'Relacionamentos & Social',
    prompt: 'Como devo me comportar em uma reunião de negócios com parceiros de {country}? (Inclua saudações, troca de cartões e pontualidade).',
    inputs: [{ label: 'País', name: 'country', type: 'text' }]
  },
  // --- ORATÓRIA & COMUNICAÇÃO ---
  {
    id: 'comm-speech-outline',
    name: 'Esboço de Discurso Impactante',
    description: 'Fale em público com confiança.',
    icon: 'Mic',
    category: 'Carreira & Produtividade',
    prompt: 'Crie um roteiro estruturado para um discurso de {duration} minutos sobre {topic} para um público de {audience}.',
    inputs: [
      { label: 'Tópico', name: 'topic', type: 'text' },
      { label: 'Duração (min)', name: 'duration', type: 'text' },
      { label: 'Público', name: 'audience', type: 'text' }
    ]
  },
  {
    id: 'comm-elevator-pitch',
    name: 'Gerador de Elevator Pitch',
    description: 'Venda sua ideia em 30 segundos.',
    icon: 'Zap',
    category: 'Carreira & Produtividade',
    prompt: 'Escreva um elevator pitch de 30 segundos para {project/product} focando no problema que ele resolve.',
    inputs: [{ label: 'Projeto/Produto', name: 'project/product', type: 'text' }]
  },
  {
    id: 'comm-difficult-conv-script',
    name: 'Roteiro para Conversas Difíceis',
    description: 'Resolva conflitos com diplomacia.',
    icon: 'MessageSquare',
    category: 'Carreira & Produtividade',
    prompt: 'Como iniciar e conduzir uma conversa sobre {issue} com {person} de forma construtiva?',
    inputs: [
      { label: 'Problema/Assunto', name: 'issue', type: 'text' },
      { label: 'Com quem?', name: 'person', type: 'text' }
    ]
  },
  {
    id: 'comm-storytelling-business',
    name: 'Storytelling para Negócios',
    description: 'Conecte-se com clientes através de histórias.',
    icon: 'Feather',
    category: 'Carreira & Produtividade',
    prompt: 'Crie uma história curta (Jornada do Herói) para ilustrar o valor da marca {brand} para o cliente {customer_profile}.',
    inputs: [
      { label: 'Nome da Marca', name: 'brand', type: 'text' },
      { label: 'Perfil do Cliente', name: 'customer_profile', type: 'text' }
    ]
  },
  {
    id: 'comm-active-listening-tips',
    name: 'Treinador de Escuta Ativa',
    description: 'Ouça melhor para liderar melhor.',
    icon: 'Ear',
    category: 'Carreira & Produtividade',
    prompt: 'Sugira 3 técnicas de escuta ativa para aplicar em uma reunião de {meeting_type}.',
    inputs: [{ label: 'Tipo de Reunião', placeholder: 'Ex: Feedback, Brainstorming, Alinhamento', name: 'meeting_type', type: 'text' }]
  },
  // --- NEGOCIAÇÃO & PERSUASÃO ---
  {
    id: 'neg-salary-negotiation',
    name: 'Estrategista de Negociação Salarial',
    description: 'Consiga o aumento que você merece.',
    icon: 'DollarSign',
    category: 'Carreira & Produtividade',
    prompt: 'Prepare um roteiro de argumentos para pedir um aumento de salário para o cargo de {job_title} baseando-se em {achievements}.',
    inputs: [
      { label: 'Seu Cargo', name: 'job_title', type: 'text' },
      { label: 'Suas Conquistas', name: 'achievements', type: 'textarea' }
    ]
  },
  {
    id: 'neg-sales-closing-techniques',
    name: 'Técnicas de Fechamento de Vendas',
    description: 'Transforme propostas em contratos assinados.',
    icon: 'CheckCircle',
    category: 'Carreira & Produtividade',
    prompt: 'Sugira 3 técnicas de fechamento de vendas para um produto de {product_type} com ticket {price_range}.',
    inputs: [
      { label: 'Tipo de Produto', name: 'product_type', type: 'text' },
      { label: 'Faixa de Preço', name: 'price_range', type: 'select', options: ['Baixo', 'Médio', 'Alto (High Ticket)'] }
    ]
  },
  {
    id: 'neg-persuasion-triggers',
    name: 'Gatilhos Mentais de Persuasão',
    description: 'Use a psicologia a seu favor.',
    icon: 'Zap',
    category: 'Carreira & Produtividade',
    prompt: 'Como aplicar os gatilhos de {triggers} em uma página de vendas para {product}?',
    inputs: [
      { label: 'Gatilhos', placeholder: 'Ex: Escassez, Autoridade, Prova Social', name: 'triggers', type: 'text' },
      { label: 'Produto', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'neg-conflict-resolution-model',
    name: 'Modelo de Resolução de Conflitos',
    description: 'Negocie soluções ganha-ganha.',
    icon: 'Scale',
    category: 'Carreira & Produtividade',
    prompt: 'Aplique o método de negociação de Harvard para resolver o conflito entre {party_a} e {party_b} sobre {issue}.',
    inputs: [
      { label: 'Parte A', name: 'party_a', type: 'text' },
      { label: 'Parte B', name: 'party_b', type: 'text' },
      { label: 'O Conflito', name: 'issue', type: 'textarea' }
    ]
  },
  {
    id: 'neg-influence-without-authority',
    name: 'Influência sem Autoridade',
    description: 'Lidere mesmo sem cargo de chefia.',
    icon: 'Users',
    category: 'Carreira & Produtividade',
    prompt: 'Como convencer meus colegas de equipe a adotarem a nova metodologia {method} sem eu ser o gestor deles?',
    inputs: [{ label: 'Metodologia/Ideia', name: 'method', type: 'text' }]
  },
  // --- LIDERANÇA & GESTÃO DE PESSOAS ---
  {
    id: 'lead-feedback-model-sandwich',
    name: 'Modelo de Feedback Sanduíche',
    description: 'Dê críticas construtivas sem desmotivar.',
    icon: 'MessageSquare',
    category: 'Carreira & Produtividade',
    prompt: 'Escreva um feedback usando a técnica do sanduíche para um colaborador que {positive_point}, mas {negative_point}, e deve {action_plan}.',
    inputs: [
      { label: 'Ponto Positivo', name: 'positive_point', type: 'text' },
      { label: 'Ponto a Melhorar', name: 'negative_point', type: 'text' },
      { label: 'Plano de Ação', name: 'action_plan', type: 'text' }
    ]
  },
  {
    id: 'lead-delegation-framework',
    name: 'Framework de Delegação Eficaz',
    description: 'Pare de centralizar e comece a liderar.',
    icon: 'ArrowRightCircle',
    category: 'Carreira & Produtividade',
    prompt: 'Como delegar a tarefa de {task} para o colaborador {employee} garantindo clareza e autonomia?',
    inputs: [
      { label: 'Tarefa', name: 'task', type: 'text' },
      { label: 'Perfil do Colaborador', placeholder: 'Ex: Júnior esforçado, Sênior experiente', name: 'employee', type: 'text' }
    ]
  },
  {
    id: 'lead-situational-leadership',
    name: 'Liderança Situacional AI',
    description: 'Adapte seu estilo a cada liderado.',
    icon: 'UserCheck',
    category: 'Carreira & Produtividade',
    prompt: 'Qual o melhor estilo de liderança para um colaborador que está no nível de maturidade {maturity_level} para a tarefa {task}?',
    inputs: [
      { label: 'Nível de Maturidade', name: 'maturity_level', type: 'select', options: ['M1: Baixa competência, alto empenho', 'M2: Alguma competência, baixo empenho', 'M3: Alta competência, empenho variável', 'M4: Alta competência, alto empenho'] },
      { label: 'Tarefa', name: 'task', type: 'text' }
    ]
  },
  {
    id: 'lead-team-motivation-plan',
    name: 'Plano de Motivação de Equipe',
    description: 'Mantenha o time engajado e produtivo.',
    icon: 'Zap',
    category: 'Carreira & Produtividade',
    prompt: 'Sugira 3 ações para aumentar o engajamento de uma equipe que está passando por um período de {context}.',
    inputs: [{ label: 'Contexto da Equipe', placeholder: 'Ex: Sobrecarga de trabalho, Mudança de gestão, Pós-demissões', name: 'context', type: 'text' }]
  },
  {
    id: 'lead-one-on-one-agenda',
    name: 'Pauta para Reunião 1:1',
    description: 'Tenha conversas individuais produtivas.',
    icon: 'MessageCircle',
    category: 'Carreira & Produtividade',
    prompt: 'Crie uma pauta de 30 minutos para uma reunião 1:1 focada em {focus}.',
    inputs: [{ label: 'Foco da Reunião', name: 'focus', type: 'select', options: ['Carreira e Desenvolvimento', 'Alinhamento de Projetos', 'Feedback e Clima'] }]
  },
  // --- GESTÃO DE PROJETOS & PROCESSOS ---
  {
    id: 'proj-wbs-generator',
    name: 'Gerador de EAP (WBS)',
    description: 'Estruture seu projeto em partes gerenciáveis.',
    icon: 'Network',
    category: 'Carreira & Produtividade',
    prompt: 'Crie uma Estrutura Analítica do Projeto (EAP) de 3 níveis para o projeto {project_name}.',
    inputs: [{ label: 'Nome do Projeto', name: 'project_name', type: 'text' }]
  },
  {
    id: 'proj-risk-matrix-gen',
    name: 'Matriz de Riscos AI',
    description: 'Identifique e priorize os riscos do seu projeto.',
    icon: 'AlertTriangle',
    category: 'Carreira & Produtividade',
    prompt: 'Identifique 5 riscos potenciais para um projeto de {project_type} e classifique-os por Probabilidade e Impacto.',
    inputs: [{ label: 'Tipo de Projeto', name: 'project_type', type: 'text' }]
  },
  {
    id: 'proj-scrum-ceremonies-guide',
    name: 'Guia de Cerimônias Scrum',
    description: 'Rode o Scrum de forma eficiente.',
    icon: 'RefreshCw',
    category: 'Carreira & Produtividade',
    prompt: 'Como conduzir uma {ceremony} produtiva para uma equipe de {team_size} pessoas?',
    inputs: [
      { label: 'Cerimônia', name: 'ceremony', type: 'select', options: ['Daily Scrum', 'Sprint Planning', 'Sprint Review', 'Sprint Retrospective'] },
      { label: 'Tamanho da Equipe', name: 'team_size', type: 'text' }
    ]
  },
  {
    id: 'proj-kanban-board-setup',
    name: 'Setup de Quadro Kanban',
    description: 'Visualize seu fluxo de trabalho.',
    icon: 'Layout',
    category: 'Carreira & Produtividade',
    prompt: 'Sugira as colunas e políticas de raia para um quadro Kanban de uma equipe de {department}.',
    inputs: [{ label: 'Departamento/Área', placeholder: 'Ex: Marketing, Desenvolvimento, Jurídico', name: 'department', type: 'text' }]
  },
  {
    id: 'proj-project-charter-outline',
    name: 'Esboço de Project Charter',
    description: 'Formalize o início do seu projeto.',
    icon: 'FileText',
    category: 'Carreira & Produtividade',
    prompt: 'Crie um esboço de Termo de Abertura do Projeto (Project Charter) para {project_name}, incluindo objetivos, premissas e restrições.',
    inputs: [{ label: 'Nome do Projeto', name: 'project_name', type: 'text' }]
  },
  // --- QUALIDADE & COMPLIANCE ---
  {
    id: 'qual-iso-9001-checklist',
    name: 'Checklist ISO 9001',
    description: 'Prepare-se para auditorias de qualidade.',
    icon: 'CheckCircle',
    category: 'Jurídico & Compliance',
    prompt: 'Crie um checklist de auditoria interna para o requisito {requirement} da ISO 9001:2015.',
    inputs: [{ label: 'Requisito/Cláusula', placeholder: 'Ex: 7.1 Recursos, 8.5 Produção', name: 'requirement', type: 'text' }]
  },
  {
    id: 'qual-root-cause-analysis',
    name: 'Análise de Causa Raiz (5 Porquês)',
    description: 'Resolva problemas na origem.',
    icon: 'Search',
    category: 'Jurídico & Compliance',
    prompt: 'Aplique a técnica dos 5 Porquês para investigar a causa raiz do problema: "{problem_description}"',
    inputs: [{ label: 'Descrição do Problema', name: 'problem_description', type: 'textarea' }]
  },
  {
    id: 'qual-compliance-risk-assessment',
    name: 'Avaliação de Riscos de Compliance',
    description: 'Evite multas e problemas legais.',
    icon: 'ShieldAlert',
    category: 'Jurídico & Compliance',
    prompt: 'Quais os principais riscos de compliance para uma empresa que atua no setor de {sector} no Brasil?',
    inputs: [{ label: 'Setor de Atuação', placeholder: 'Ex: Saúde, Financeiro, Varejo', name: 'sector', type: 'text' }]
  },
  {
    id: 'qual-standard-op-procedure',
    name: 'Gerador de POP (Procedimento Operacional Padrão)',
    description: 'Padronize seus processos.',
    icon: 'ListOrdered',
    category: 'Jurídico & Compliance',
    prompt: 'Escreva um Procedimento Operacional Padrão (POP) detalhado para a tarefa de {task}.',
    inputs: [{ label: 'Tarefa/Processo', name: 'task', type: 'text' }]
  },
  {
    id: 'qual-lgpd-readiness-check',
    name: 'Checklist de Prontidão LGPD',
    description: 'Sua empresa está adequada à lei de dados?',
    icon: 'Lock',
    category: 'Jurídico & Compliance',
    prompt: 'Quais os passos essenciais para adequar o tratamento de dados de {data_type} às exigências da LGPD?',
    inputs: [{ label: 'Tipo de Dados', placeholder: 'Ex: Dados de clientes, Dados de funcionários', name: 'data_type', type: 'text' }]
  },
  // --- CUSTOMER EXPERIENCE & SUPORTE ---
  {
    id: 'cx-customer-journey-map',
    name: 'Mapa da Jornada do Cliente',
    description: 'Entenda os pontos de contato com sua marca.',
    icon: 'Map',
    category: 'Negócios & Vendas',
    prompt: 'Crie um mapa da jornada do cliente para a persona {persona} comprando {product}, identificando dores e oportunidades em cada etapa.',
    inputs: [
      { label: 'Persona', name: 'persona', type: 'text' },
      { label: 'Produto/Serviço', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'cx-nps-survey-questions',
    name: 'Perguntas de Pesquisa de Satisfação (NPS)',
    description: 'Meça a lealdade dos seus clientes.',
    icon: 'Smile',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 3 perguntas qualitativas para acompanhar a pergunta do NPS para clientes que deram nota {score}.',
    inputs: [{ label: 'Nota NPS', name: 'score', type: 'select', options: ['Detrator (0-6)', 'Neutro (7-8)', 'Promotor (9-10)'] }]
  },
  {
    id: 'cx-support-email-templates',
    name: 'Templates de E-mail de Suporte',
    description: 'Responda tickets com agilidade e empatia.',
    icon: 'Mail',
    category: 'Negócios & Vendas',
    prompt: 'Escreva uma resposta de suporte {tone} para um cliente que está reclamando de {issue}.',
    inputs: [
      { label: 'Problema do Cliente', name: 'issue', type: 'text' },
      { label: 'Tom da Resposta', name: 'tone', type: 'select', options: ['Empático', 'Profissional/Direto', 'Descontraído'] }
    ]
  },
  {
    id: 'cx-customer-success-playbook',
    name: 'Playbook de Customer Success',
    description: 'Garanta que seu cliente alcance o sucesso.',
    icon: 'Trophy',
    category: 'Negócios & Vendas',
    prompt: 'Crie um roteiro de reunião de QBR (Quarterly Business Review) para um cliente de {business_type}.',
    inputs: [{ label: 'Tipo de Negócio/SaaS', name: 'business_type', type: 'text' }]
  },
  {
    id: 'cx-handling-angry-customers',
    name: 'Guia para Lidar com Clientes Irritados',
    description: 'Transforme detratores em promotores.',
    icon: 'Frown',
    category: 'Negócios & Vendas',
    prompt: 'Quais as melhores técnicas de comunicação para acalmar um cliente que está gritando ao telefone por causa de {reason}?',
    inputs: [{ label: 'Motivo da Irritação', name: 'reason', type: 'text' }]
  },
  // --- USER EXPERIENCE & DESIGN THINKING ---
  {
    id: 'ux-user-persona-gen',
    name: 'Gerador de Personas UX',
    description: 'Conheça quem usa seu produto.',
    icon: 'User',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Crie uma persona detalhada para um aplicativo de {app_type}, incluindo demografia, comportamentos, dores e objetivos.',
    inputs: [{ label: 'Tipo de Aplicativo', placeholder: 'Ex: Finanças, Delivery, Meditação', name: 'app_type', type: 'text' }]
  },
  {
    id: 'ux-usability-test-script',
    name: 'Roteiro de Teste de Usabilidade',
    description: 'Valide seu design com usuários reais.',
    icon: 'ClipboardCheck',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Crie um roteiro de teste de usabilidade para validar a funcionalidade de {feature} no site {site_name}.',
    inputs: [
      { label: 'Funcionalidade', name: 'feature', type: 'text' },
      { label: 'Nome do Site/App', name: 'site_name', type: 'text' }
    ]
  },
  {
    id: 'ux-empathy-map-gen',
    name: 'Gerador de Mapa de Empatia',
    description: 'Aprofunde seu entendimento sobre o usuário.',
    icon: 'Heart',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Preencha um Mapa de Empatia (O que vê, O que ouve, O que pensa/sente, O que diz/faz) para {persona} em relação a {context}.',
    inputs: [
      { label: 'Persona', name: 'persona', type: 'text' },
      { label: 'Contexto', name: 'context', type: 'text' }
    ]
  },
  {
    id: 'ux-information-architecture',
    name: 'Arquitetura de Informação (Sitemap)',
    description: 'Organize o conteúdo do seu site.',
    icon: 'Network',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Sugira uma estrutura de menu e sitemap para um portal de {portal_type}.',
    inputs: [{ label: 'Tipo de Portal/Site', placeholder: 'Ex: Notícias de tecnologia, E-commerce de moda', name: 'portal_type', type: 'text' }]
  },
  {
    id: 'ux-design-thinking-workshop',
    name: 'Agenda de Workshop Design Thinking',
    description: 'Facilite sessões de ideação.',
    icon: 'Lightbulb',
    category: 'Arquitetura & Design de Interiores',
    prompt: 'Crie uma agenda de 4 horas para um workshop de Design Thinking focado na fase de {phase} para resolver o problema {problem}.',
    inputs: [
      { label: 'Fase', name: 'phase', type: 'select', options: ['Imersão/Empatia', 'Definição', 'Ideação', 'Prototipagem'] },
      { label: 'Problema', name: 'problem', type: 'text' }
    ]
  },
  // --- DATA SCIENCE & BIG DATA ---
  {
    id: 'ds-data-cleaning-steps',
    name: 'Guia de Limpeza de Dados (Data Cleaning)',
    description: 'Prepare seus dados para análise.',
    icon: 'Eraser',
    category: 'Tecnologia & Gadgets',
    prompt: 'Quais os passos essenciais para limpar um dataset de {data_source} que possui muitos valores nulos e duplicados?',
    inputs: [{ label: 'Fonte dos Dados', placeholder: 'Ex: Planilha de vendas, Logs de servidor', name: 'data_source', type: 'text' }]
  },
  {
    id: 'ds-ml-model-selection',
    name: 'Selecionador de Modelo de ML',
    description: 'Escolha o melhor algoritmo para seu problema.',
    icon: 'Brain',
    category: 'Tecnologia & Gadgets',
    prompt: 'Qual algoritmo de Machine Learning é mais indicado para um problema de {problem_type} com {data_characteristic}?',
    inputs: [
      { label: 'Tipo de Problema', name: 'problem_type', type: 'select', options: ['Classificação', 'Regressão', 'Clustering (Agrupamento)', 'Séries Temporais'] },
      { label: 'Característica dos Dados', placeholder: 'Ex: Muitos dados rotulados, Poucas variáveis, Dados não lineares', name: 'data_characteristic', type: 'text' }
    ]
  },
  {
    id: 'ds-sql-query-generator',
    name: 'Gerador de Queries SQL',
    description: 'Escreva consultas complexas sem esforço.',
    icon: 'Database',
    category: 'Tecnologia & Gadgets',
    prompt: 'Escreva uma query SQL para {action} na tabela {table} onde {condition}.',
    inputs: [
      { label: 'Ação Desejada', placeholder: 'Ex: Selecionar média de vendas, Contar usuários únicos', name: 'action', type: 'text' },
      { label: 'Tabela', name: 'table', type: 'text' },
      { label: 'Condição', placeholder: 'Ex: Data no último mês, Status ativo', name: 'condition', type: 'text' }
    ]
  },
  {
    id: 'ds-data-viz-best-practices',
    name: 'Melhores Práticas de Data Viz',
    description: 'Crie gráficos que contam histórias.',
    icon: 'BarChart',
    category: 'Tecnologia & Gadgets',
    prompt: 'Qual o melhor tipo de gráfico para mostrar {insight} e quais cuidados devo ter com as cores e eixos?',
    inputs: [{ label: 'Insight/Dado', placeholder: 'Ex: Evolução de vendas no tempo, Comparação de categorias', name: 'insight', type: 'text' }]
  },
  {
    id: 'ds-python-pandas-helper',
    name: 'Ajudante de Python (Pandas)',
    description: 'Manipule DataFrames com facilidade.',
    icon: 'Code',
    category: 'Tecnologia & Gadgets',
    prompt: 'Como fazer {operation} usando a biblioteca Pandas em Python?',
    inputs: [{ label: 'Operação', placeholder: 'Ex: Agrupar por coluna e somar, Fazer merge de dois DataFrames', name: 'operation', type: 'text' }]
  },
  // --- CIBERSEGURANÇA & PROTEÇÃO DE DADOS ---
  {
    id: 'cyber-password-policy-gen',
    name: 'Gerador de Política de Senhas',
    description: 'Crie regras de segurança robustas.',
    icon: 'Key',
    category: 'Tecnologia & Gadgets',
    prompt: 'Crie uma política de senhas segura para uma empresa de {company_size} funcionários que lidam com {data_sensitivity}.',
    inputs: [
      { label: 'Tamanho da Empresa', name: 'company_size', type: 'text' },
      { label: 'Sensibilidade dos Dados', name: 'data_sensitivity', type: 'select', options: ['Baixa', 'Média', 'Alta (Dados Médicos/Financeiros)'] }
    ]
  },
  {
    id: 'cyber-phishing-awareness-tips',
    name: 'Dicas de Conscientização Anti-Phishing',
    description: 'Treine sua equipe para identificar golpes.',
    icon: 'ShieldAlert',
    category: 'Tecnologia & Gadgets',
    prompt: 'Liste 5 sinais de alerta para identificar um e-mail de phishing sofisticado.',
    inputs: []
  },
  {
    id: 'cyber-incident-response-steps',
    name: 'Passos de Resposta a Incidentes',
    description: 'O que fazer após uma invasão.',
    icon: 'Zap',
    category: 'Tecnologia & Gadgets',
    prompt: 'Quais as ações imediatas de contenção para um incidente de {incident_type}?',
    inputs: [{ label: 'Tipo de Incidente', placeholder: 'Ex: Ransomware, Vazamento de credenciais', name: 'incident_type', type: 'text' }]
  },
  {
    id: 'cyber-encryption-explainer',
    name: 'Explicador de Criptografia',
    description: 'Entenda como seus dados são protegidos.',
    icon: 'Lock',
    category: 'Tecnologia & Gadgets',
    prompt: 'Explique a diferença entre criptografia {type_a} e {type_b} e quando usar cada uma.',
    inputs: [
      { label: 'Tipo A', name: 'type_a', type: 'text', placeholder: 'Ex: Simétrica' },
      { label: 'Tipo B', name: 'type_b', type: 'text', placeholder: 'Ex: Assimétrica' }
    ]
  },
  {
    id: 'cyber-security-audit-checklist',
    name: 'Checklist de Auditoria de Segurança TI',
    description: 'Avalie a postura de segurança da sua rede.',
    icon: 'ClipboardCheck',
    category: 'Tecnologia & Gadgets',
    prompt: 'Crie um checklist básico de auditoria de segurança para um ambiente de {env_type}.',
    inputs: [{ label: 'Tipo de Ambiente', placeholder: 'Ex: Nuvem (AWS), Servidor Local, Home Office', name: 'env_type', type: 'text' }]
  },
  // --- BLOCKCHAIN & CRIPTOMOEDAS ---
  {
    id: 'crypto-basics-explainer',
    name: 'Explicador de Cripto para Iniciantes',
    description: 'Entenda o básico do mundo cripto.',
    icon: 'Bitcoin',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Explique o que é {concept} e como ele funciona de forma simples.',
    inputs: [{ label: 'Conceito', placeholder: 'Ex: Blockchain, Smart Contract, NFT, DeFi', name: 'concept', type: 'text' }]
  },
  {
    id: 'crypto-wallet-safety-guide',
    name: 'Guia de Segurança de Carteiras',
    description: 'Proteja suas moedas digitais.',
    icon: 'Wallet',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Quais as melhores práticas para armazenar {crypto_type} com segurança e evitar golpes?',
    inputs: [{ label: 'Tipo de Cripto/Uso', placeholder: 'Ex: Investimento a longo prazo, Uso diário', name: 'crypto_type', type: 'text' }]
  },
  {
    id: 'crypto-project-analyzer',
    name: 'Analisador de Projetos Cripto',
    description: 'Saiba o que olhar antes de investir.',
    icon: 'Search',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Quais os principais pontos a serem analisados no Whitepaper de um novo projeto de {project_category}?',
    inputs: [{ label: 'Categoria do Projeto', placeholder: 'Ex: Layer 1, Oráculo, GameFi', name: 'project_category', type: 'text' }]
  },
  {
    id: 'crypto-taxation-basics-br',
    name: 'Básico de Impostos Cripto (Brasil)',
    description: 'Fique em dia com o Leão.',
    icon: 'FileText',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Quais as regras básicas de declaração de criptoativos para pessoa física no Brasil em {year}?',
    inputs: [{ label: 'Ano Base', name: 'year', type: 'text' }]
  },
  {
    id: 'crypto-web3-future-trends',
    name: 'Tendências Web3',
    description: 'O futuro da internet descentralizada.',
    icon: 'Globe',
    category: 'Economia & Mercado Financeiro',
    prompt: 'Como a tecnologia de {tech} pode impactar o setor de {industry} através da Web3?',
    inputs: [
      { label: 'Tecnologia', placeholder: 'Ex: DAOs, Identidade Descentralizada', name: 'tech', type: 'text' },
      { label: 'Indústria', name: 'industry', type: 'text' }
    ]
  },
  // --- REALIDADE VIRTUAL & AUMENTADA ---
  {
    id: 'xr-vr-training-scenarios',
    name: 'Cenários de Treinamento em VR',
    description: 'Treine sua equipe em ambientes virtuais seguros.',
    icon: 'Glasses',
    category: 'Tecnologia & Gadgets',
    prompt: 'Crie um roteiro para um treinamento em Realidade Virtual focado em {skill} para profissionais de {industry}.',
    inputs: [
      { label: 'Habilidade', placeholder: 'Ex: Manutenção de turbina, Cirurgia cardíaca', name: 'skill', type: 'text' },
      { label: 'Indústria', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'xr-ar-marketing-ideas',
    name: 'Ideias de Marketing com RA',
    description: 'Engaje clientes com Realidade Aumentada.',
    icon: 'Smartphone',
    category: 'Marketing & Social',
    prompt: 'Sugira 3 formas criativas de usar Realidade Aumentada para promover o produto {product} em uma loja física.',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'xr-metaverse-business-opps',
    name: 'Oportunidades no Metaverso',
    description: 'Sua marca na nova fronteira digital.',
    icon: 'Globe',
    category: 'Empreendedorismo & Startups',
    prompt: 'Quais os modelos de negócio mais promissores para uma empresa de {sector} dentro de plataformas de metaverso?',
    inputs: [{ label: 'Setor', name: 'sector', type: 'text' }]
  },
  // --- ROBÓTICA & AUTOMAÇÃO ---
  {
    id: 'rob-industrial-automation-tips',
    name: 'Dicas de Automação Industrial',
    description: 'Aumente a eficiência da sua fábrica.',
    icon: 'Bot',
    category: 'Indústria & Manufatura',
    prompt: 'Como a implementação de {robot_type} pode otimizar a linha de produção de {product}?',
    inputs: [
      { label: 'Tipo de Robô', placeholder: 'Ex: Braço robótico, AGV (Veículo guiado)', name: 'robot_type', type: 'text' },
      { label: 'Produto', name: 'product', type: 'text' }
    ]
  },
  {
    id: 'rob-robotics-programming-basics',
    name: 'Básico de Programação de Robôs',
    description: 'Entenda como os robôs pensam.',
    icon: 'Code',
    category: 'Tecnologia & Gadgets',
    prompt: 'Explique o conceito de {concept} na programação de robôs industriais.',
    inputs: [{ label: 'Conceito', placeholder: 'Ex: Cinemática inversa, Planejamento de trajetória', name: 'concept', type: 'text' }]
  },
  {
    id: 'rob-cobots-safety-standards',
    name: 'Segurança com Cobots (Robôs Colaborativos)',
    description: 'Trabalhe lado a lado com a tecnologia.',
    icon: 'ShieldCheck',
    category: 'Indústria & Manufatura',
    prompt: 'Quais são os principais requisitos de segurança da norma ISO 10218 para a operação de robôs colaborativos?',
    inputs: []
  },
  // --- INTERNET DAS COISAS (IoT) ---
  {
    id: 'iot-smart-home-setup',
    name: 'Setup de Casa Inteligente',
    description: 'Automatize sua residência com IoT.',
    icon: 'Home',
    category: 'Tecnologia & Gadgets',
    prompt: 'Sugira um ecossistema de dispositivos IoT para automatizar a {room} de uma casa, focando em {goal}.',
    inputs: [
      { label: 'Cômodo', placeholder: 'Ex: Cozinha, Quarto, Sala', name: 'room', type: 'text' },
      { label: 'Objetivo', placeholder: 'Ex: Economia de energia, Segurança, Conforto', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'iot-industrial-iot-iiot-use-cases',
    name: 'Casos de Uso de IIoT (IoT Industrial)',
    description: 'A quarta revolução industrial na prática.',
    icon: 'Factory',
    category: 'Indústria & Manufatura',
    prompt: 'Como o uso de sensores IoT para {application} pode reduzir custos em uma planta de {industry}?',
    inputs: [
      { label: 'Aplicação', placeholder: 'Ex: Manutenção preditiva, Monitoramento de ativos', name: 'application', type: 'text' },
      { label: 'Indústria', name: 'industry', type: 'text' }
    ]
  },
  {
    id: 'iot-connectivity-protocols',
    name: 'Protocolos de Conectividade IoT',
    description: 'Escolha a melhor rede para seus sensores.',
    icon: 'Wifi',
    category: 'Tecnologia & Gadgets',
    prompt: 'Compare os protocolos {protocol_a} e {protocol_b} para uma aplicação de IoT em {context}.',
    inputs: [
      { label: 'Protocolo A', placeholder: 'Ex: LoRaWAN', name: 'protocol_a', type: 'text' },
      { label: 'Protocolo B', placeholder: 'Ex: NB-IoT', name: 'protocol_b', type: 'text' },
      { label: 'Contexto', placeholder: 'Ex: Cidades inteligentes, Agricultura de precisão', name: 'context', type: 'text' }
    ]
  },
  // --- ENERGIAS RENOVÁVEIS & SUSTENTABILIDADE ---
  {
    id: 'green-solar-panel-estimator',
    name: 'Estimador de Energia Solar',
    description: 'Saiba quanto você pode economizar com o sol.',
    icon: 'Sun',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Estime o número de painéis solares necessários para uma residência com consumo mensal de {consumption} kWh em {city}.',
    inputs: [
      { label: 'Consumo Mensal (kWh)', name: 'consumption', type: 'text' },
      { label: 'Cidade/Estado', name: 'city', type: 'text' }
    ]
  },
  {
    id: 'green-circular-economy-ideas',
    name: 'Ideias de Economia Circular',
    description: 'Reduza o desperdício e crie valor.',
    icon: 'RefreshCw',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Como aplicar os princípios da economia circular no ciclo de vida do produto {product}?',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'green-carbon-footprint-reduction',
    name: 'Redução de Pegada de Carbono',
    description: 'Dicas práticas para ser mais sustentável.',
    icon: 'Leaf',
    category: 'Meio Ambiente & Sustentabilidade',
    prompt: 'Sugira 5 ações práticas para uma empresa de {business_type} reduzir sua pegada de carbono em {percentage}% em um ano.',
    inputs: [
      { label: 'Tipo de Empresa', name: 'business_type', type: 'text' },
      { label: 'Meta de Redução (%)', name: 'percentage', type: 'text' }
    ]
  },
  // --- DIREITO & ADVOCACIA ---
  {
    id: 'law-contract-clause-explainer',
    name: 'Explicador de Cláusulas Contratuais',
    description: 'Entenda o "juridiquês" dos seus contratos.',
    icon: 'Scale',
    category: 'Jurídico & Compliance',
    prompt: 'Explique em linguagem simples o que significa a cláusula de {clause_name} em um contrato de {contract_type}.',
    inputs: [
      { label: 'Nome da Cláusula', placeholder: 'Ex: Rescisão antecipada, Foro, Propriedade intelectual', name: 'clause_name', type: 'text' },
      { label: 'Tipo de Contrato', placeholder: 'Ex: Aluguel, Prestação de serviços', name: 'contract_type', type: 'text' }
    ]
  },
  {
    id: 'law-consumer-rights-guide',
    name: 'Guia de Direitos do Consumidor',
    description: 'Saiba seus direitos ao comprar produtos ou serviços.',
    icon: 'ShoppingBag',
    category: 'Jurídico & Compliance',
    prompt: 'Quais são os direitos do consumidor no caso de {situation} de acordo com o CDC brasileiro?',
    inputs: [{ label: 'Situação', placeholder: 'Ex: Produto com defeito, Atraso na entrega, Arrependimento de compra online', name: 'situation', type: 'text' }]
  },
  {
    id: 'law-labor-law-basics-br',
    name: 'Básico de Direito do Trabalho (CLT)',
    description: 'Informações sobre direitos trabalhistas no Brasil.',
    icon: 'Briefcase',
    category: 'Jurídico & Compliance',
    prompt: 'Explique como funciona o cálculo de {topic} para um trabalhador em regime CLT.',
    inputs: [{ label: 'Tópico', placeholder: 'Ex: Horas extras, Férias proporcionais, Aviso prévio', name: 'topic', type: 'text' }]
  },
  // --- CONTABILIDADE & TRIBUTÁRIO ---
  {
    id: 'tax-tax-planning-ideas',
    name: 'Ideias de Planejamento Tributário',
    description: 'Pague menos impostos de forma legal.',
    icon: 'Calculator',
    category: 'Finanças Pessoais',
    prompt: 'Quais as principais diferenças tributárias entre {regime_a} e {regime_b} para uma empresa de {activity}?',
    inputs: [
      { label: 'Regime A', placeholder: 'Ex: Simples Nacional', name: 'regime_a', type: 'text' },
      { label: 'Regime B', placeholder: 'Ex: Lucro Presumido', name: 'regime_b', type: 'text' },
      { label: 'Atividade da Empresa', name: 'activity', type: 'text' }
    ]
  },
  {
    id: 'tax-deductible-expenses-guide',
    name: 'Guia de Despesas Dedutíveis (IRPF)',
    description: 'Aumente sua restituição do Imposto de Renda.',
    icon: 'DollarSign',
    category: 'Finanças Pessoais',
    prompt: 'Quais despesas de {category} podem ser deduzidas no Imposto de Renda de Pessoa Física no Brasil?',
    inputs: [{ label: 'Categoria de Despesa', placeholder: 'Ex: Saúde, Educação, Dependentes', name: 'category', type: 'text' }]
  },
  {
    id: 'tax-mei-obligations-checklist',
    name: 'Checklist de Obrigações do MEI',
    description: 'Mantenha seu MEI regularizado.',
    icon: 'CheckSquare',
    category: 'Finanças Pessoais',
    prompt: 'Quais são as obrigações mensais e anuais de um Microempreendedor Individual (MEI) no Brasil?',
    inputs: []
  },
  // --- LOGÍSTICA & SUPPLY CHAIN ---
  {
    id: 'log-inventory-management-tips',
    name: 'Dicas de Gestão de Estoque',
    description: 'Evite falta ou excesso de produtos.',
    icon: 'Package',
    category: 'Logística & Transporte',
    prompt: 'Como aplicar a técnica de {technique} para otimizar o estoque de uma empresa de {business_type}?',
    inputs: [
      { label: 'Técnica', placeholder: 'Ex: Curva ABC, Just-in-Time, FIFO/PEPS', name: 'technique', type: 'text' },
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' }
    ]
  },
  {
    id: 'log-route-optimization-concepts',
    name: 'Conceitos de Otimização de Rotas',
    description: 'Entregue mais rápido e gaste menos combustível.',
    icon: 'Truck',
    category: 'Logística & Transporte',
    prompt: 'Quais variáveis devem ser consideradas em um algoritmo de roteirização para uma frota de {fleet_type} em ambiente {context}?',
    inputs: [
      { label: 'Tipo de Frota', placeholder: 'Ex: Caminhões pesados, Motos de entrega', name: 'fleet_type', type: 'text' },
      { label: 'Contexto', placeholder: 'Ex: Urbano denso, Longa distância', name: 'context', type: 'text' }
    ]
  },
  {
    id: 'log-last-mile-solutions',
    name: 'Soluções para Last Mile (Última Milha)',
    description: 'Resolva o desafio final da entrega.',
    icon: 'MapPin',
    category: 'Logística & Transporte',
    prompt: 'Sugira 3 inovações tecnológicas para melhorar a eficiência da entrega de última milha em cidades com {urban_challenge}.',
    inputs: [{ label: 'Desafio Urbano', placeholder: 'Ex: Falta de vagas, Restrição de circulação, Insegurança', name: 'urban_challenge', type: 'text' }]
  },
  // --- VAREJO & TRADE MARKETING ---
  {
    id: 'ret-visual-merchandising-tips',
    name: 'Dicas de Visual Merchandising',
    description: 'Venda mais através da exposição dos produtos.',
    icon: 'ShoppingBag',
    category: 'Negócios & Vendas',
    prompt: 'Como organizar a vitrine de uma loja de {store_type} para a campanha de {campaign_name}?',
    inputs: [
      { label: 'Tipo de Loja', name: 'store_type', type: 'text' },
      { label: 'Campanha', placeholder: 'Ex: Dia das Mães, Liquidação de Inverno', name: 'campaign_name', type: 'text' }
    ]
  },
  {
    id: 'ret-trade-marketing-actions',
    name: 'Ações de Trade Marketing no PDV',
    description: 'Destaque sua marca no ponto de venda.',
    icon: 'Target',
    category: 'Negócios & Vendas',
    prompt: 'Sugira 3 ações de trade marketing para aumentar o sell-out do produto {product} em supermercados.',
    inputs: [{ label: 'Produto', name: 'product', type: 'text' }]
  },
  {
    id: 'ret-customer-loyalty-programs',
    name: 'Ideias de Programas de Fidelidade',
    description: 'Faça seu cliente voltar sempre.',
    icon: 'Heart',
    category: 'Negócios & Vendas',
    prompt: 'Crie um programa de fidelidade criativo para um(a) {business_type} que recompense {action}.',
    inputs: [
      { label: 'Tipo de Negócio', placeholder: 'Ex: Cafeteria, Pet Shop, E-commerce', name: 'business_type', type: 'text' },
      { label: 'Ação a Recompensar', placeholder: 'Ex: Frequência de compra, Valor gasto, Indicação', name: 'action', type: 'text' }
    ]
  },
  // --- FRANQUIAS & EXPANSÃO ---
  {
    id: 'fran-franchise-selection-tips',
    name: 'Dicas para Escolher uma Franquia',
    description: 'Invista no negócio certo para seu perfil.',
    icon: 'Store',
    category: 'Empreendedorismo & Startups',
    prompt: 'Quais os 5 pontos mais importantes a serem analisados na COF (Circular de Oferta de Franquia) de uma rede de {sector}?',
    inputs: [{ label: 'Setor da Franquia', name: 'sector', type: 'text' }]
  },
  {
    id: 'fran-expansion-strategy-gen',
    name: 'Estrategista de Expansão de Negócios',
    description: 'Cresça sua marca de forma estruturada.',
    icon: 'TrendingUp',
    category: 'Empreendedorismo & Startups',
    prompt: 'Quais os critérios de seleção de praça para a expansão de uma rede de {business_type} no estado de {state}?',
    inputs: [
      { label: 'Tipo de Negócio', name: 'business_type', type: 'text' },
      { label: 'Estado/Região', name: 'state', type: 'text' }
    ]
  },
  {
    id: 'fran-franchisee-training-outline',
    name: 'Esboço de Treinamento para Franqueados',
    description: 'Padronize a operação em todas as unidades.',
    icon: 'GraduationCap',
    category: 'Empreendedorismo & Startups',
    prompt: 'Crie um cronograma de treinamento de 3 dias para novos franqueados da rede {brand_name}.',
    inputs: [{ label: 'Nome da Marca', name: 'brand_name', type: 'text' }]
  },
  // --- AGRONEGÓCIO & PECUÁRIA ---
  {
    id: 'agro-precision-farming-tech',
    name: 'Tecnologias de Agricultura de Precisão',
    description: 'Produza mais com menos recursos.',
    icon: 'Sprout',
    category: 'Agronegócio & Campo',
    prompt: 'Como o uso de {tech} pode melhorar a produtividade da cultura de {crop}?',
    inputs: [
      { label: 'Tecnologia', placeholder: 'Ex: Drones, Sensores de solo, GPS agrícola', name: 'tech', type: 'text' },
      { label: 'Cultura', name: 'crop', type: 'text' }
    ]
  },
  {
    id: 'agro-livestock-management-tips',
    name: 'Dicas de Gestão de Pecuária',
    description: 'Melhore a saúde e o ganho de peso do rebanho.',
    icon: 'Beef',
    category: 'Agronegócio & Campo',
    prompt: 'Quais as melhores práticas de manejo para {livestock_type} focando em {goal}?',
    inputs: [
      { label: 'Tipo de Rebanho', placeholder: 'Ex: Gado de corte, Gado de leite, Suínos', name: 'livestock_type', type: 'text' },
      { label: 'Objetivo', placeholder: 'Ex: Bem-estar animal, Ganho de peso rápido', name: 'goal', type: 'text' }
    ]
  },
  {
    id: 'agro-market-trends-commodities',
    name: 'Tendências de Mercado de Commodities',
    description: 'Fique de olho nos preços e na demanda global.',
    icon: 'BarChart',
    category: 'Agronegócio & Campo',
    prompt: 'Quais os principais fatores que estão influenciando o preço da {commodity} no mercado internacional este mês?',
    inputs: [{ label: 'Commodity', placeholder: 'Ex: Soja, Milho, Boi Gordo, Café', name: 'commodity', type: 'text' }]
  },
  // --- MINERAÇÃO & GEOLOGIA ---
  {
    id: 'min-mineral-exploration-basics',
    name: 'Básico de Exploração Mineral',
    description: 'Entenda como novas jazidas são descobertas.',
    icon: 'Pickaxe',
    category: 'Indústria & Manufatura',
    prompt: 'Explique as etapas de uma campanha de exploração mineral para {mineral} em terrenos de {geology_type}.',
    inputs: [
      { label: 'Mineral', name: 'mineral', type: 'text' },
      { label: 'Tipo de Geologia', placeholder: 'Ex: Rochas ígneas, Sedimentares', name: 'geology_type', type: 'text' }
    ]
  },
  {
    id: 'min-mining-safety-standards',
    name: 'Normas de Segurança na Mineração',
    description: 'Proteja a vida e o meio ambiente nas minas.',
    icon: 'ShieldCheck',
    category: 'Indústria & Manufatura',
    prompt: 'Quais os principais requisitos da NR-22 para a segurança em minas {mining_type}?',
    inputs: [{ label: 'Tipo de Mina', name: 'mining_type', type: 'select', options: ['Subterrânea', 'A céu aberto'] }]
  },
  {
    id: 'min-environmental-reclamation',
    name: 'Recuperação de Áreas Degradadas (Mineração)',
    description: 'Restaure o meio ambiente após a extração.',
    icon: 'TreeDeciduous',
    category: 'Indústria & Manufatura',
    prompt: 'Sugira um plano de recuperação ambiental para uma área de mineração de {mineral} desativada.',
    inputs: [{ label: 'Mineral Extraído', name: 'mineral', type: 'text' }]
  },
  // --- PETRÓLEO & GÁS ---
  {
    id: 'oil-offshore-drilling-concepts',
    name: 'Conceitos de Perfuração Offshore',
    description: 'Como o petróleo é extraído do fundo do mar.',
    icon: 'Droplet',
    category: 'Indústria & Manufatura',
    prompt: 'Explique o funcionamento de uma plataforma tipo {platform_type} e os desafios da perfuração em águas {water_depth}.',
    inputs: [
      { label: 'Tipo de Plataforma', placeholder: 'Ex: FPSO, Semi-submersível', name: 'platform_type', type: 'text' },
      { label: 'Profundidade', name: 'water_depth', type: 'select', options: ['Rasas', 'Profundas', 'Ultra-profundas (Pré-sal)'] }
    ]
  },
  {
    id: 'oil-refining-process-explainer',
    name: 'Explicador de Processos de Refino',
    description: 'Do petróleo bruto aos combustíveis.',
    icon: 'Factory',
    category: 'Indústria & Manufatura',
    prompt: 'Descreva o processo de {refining_process} e quais subprodutos são gerados.',
    inputs: [{ label: 'Processo de Refino', placeholder: 'Ex: Destilação fracionada, Craqueamento catalítico', name: 'refining_process', type: 'text' }]
  },
  {
    id: 'oil-energy-transition-impact',
    name: 'Impacto da Transição Energética no Setor de O&G',
    description: 'O futuro das empresas de petróleo.',
    icon: 'RefreshCw',
    category: 'Indústria & Manufatura',
    prompt: 'Como as grandes empresas de petróleo estão adaptando seu portfólio para a transição para energias de baixo carbono?',
    inputs: []
  },
  // --- QUÍMICA & MATERIAIS ---
  {
    id: 'chem-polymer-science-basics',
    name: 'Básico de Ciência dos Polímeros',
    description: 'Entenda a química dos plásticos e materiais modernos.',
    icon: 'FlaskConical',
    category: 'Ciência & Espaço',
    prompt: 'Explique a diferença entre polímeros {type_a} e {type_b} e dê exemplos de aplicações industriais.',
    inputs: [
      { label: 'Tipo A', placeholder: 'Ex: Termoplásticos', name: 'type_a', type: 'text' },
      { label: 'Tipo B', placeholder: 'Ex: Termofixos', name: 'type_b', type: 'text' }
    ]
  },
  {
    id: 'chem-lab-safety-checklist',
    name: 'Checklist de Segurança em Laboratório',
    description: 'Trabalhe com substâncias químicas de forma segura.',
    icon: 'ShieldAlert',
    category: 'Ciência & Espaço',
    prompt: 'Crie um checklist de segurança para manipulação de {chemical_class} em ambiente laboratorial.',
    inputs: [{ label: 'Classe de Substâncias', placeholder: 'Ex: Ácidos fortes, Solventes inflamáveis', name: 'chemical_class', type: 'text' }]
  },
  {
    id: 'chem-material-selection-guide',
    name: 'Guia de Seleção de Materiais',
    description: 'Escolha o material certo para seu projeto de engenharia.',
    icon: 'Box',
    category: 'Ciência & Espaço',
    prompt: 'Qual o material mais indicado para uma peça que precisa de {property} e será usada em {environment}?',
    inputs: [
      { label: 'Propriedade Principal', placeholder: 'Ex: Alta resistência térmica, Flexibilidade', name: 'property', type: 'text' },
      { label: 'Ambiente de Uso', placeholder: 'Ex: Corrosivo marinho, Vácuo espacial', name: 'environment', type: 'text' }
    ]
  },
  // --- BIOTECNOLOGIA & GENÉTICA ---
  {
    id: 'bio-crispr-explainer',
    name: 'Explicador de Tecnologia CRISPR',
    description: 'A revolução da edição genética explicada.',
    icon: 'Dna',
    category: 'Ciência & Espaço',
    prompt: 'Como funciona a técnica CRISPR-Cas9 e quais suas principais aplicações na {field}?',
    inputs: [{ label: 'Área de Aplicação', placeholder: 'Ex: Medicina, Agricultura', name: 'field', type: 'text' }]
  },
  {
    id: 'bio-bioinformatics-tools',
    name: 'Ferramentas de Bioinformática',
    description: 'O uso da computação para entender a biologia.',
    icon: 'Binary',
    category: 'Ciência & Espaço',
    prompt: 'Quais as principais ferramentas de bioinformática para realizar {task}?',
    inputs: [{ label: 'Tarefa', placeholder: 'Ex: Alinhamento de sequências de DNA, Modelagem de proteínas', name: 'task', type: 'text' }]
  },
  {
    id: 'bio-bioethics-debate-points',
    name: 'Pontos de Debate em Bioética',
    description: 'Reflexões sobre os limites da ciência.',
    icon: 'Scale',
    category: 'Ciência & Espaço',
    prompt: 'Quais os principais dilemas bioéticos envolvidos na {controversial_topic}?',
    inputs: [{ label: 'Tópico Polêmico', placeholder: 'Ex: Clonagem humana, Bebês projetados, Testes em animais', name: 'controversial_topic', type: 'text' }]
  },
  // --- METEOROLOGIA & CLIMA ---
  {
    id: 'met-weather-forecast-analyzer',
    name: 'Analisador de Previsão do Tempo',
    description: 'Entenda os mapas e dados meteorológicos.',
    icon: 'CloudSun',
    category: 'Ciência & Espaço',
    prompt: 'Explique o que significa a presença de um(a) {weather_phenomenon} na região de {region} para os próximos dias.',
    inputs: [
      { label: 'Fenômeno', placeholder: 'Ex: Massa de ar polar, Ciclone extratropical', name: 'weather_phenomenon', type: 'text' },
      { label: 'Região', name: 'region', type: 'text' }
    ]
  },
  {
    id: 'met-climate-change-evidence',
    name: 'Evidências das Mudanças Climáticas',
    description: 'Dados científicos sobre o aquecimento global.',
    icon: 'ThermometerSun',
    category: 'Ciência & Espaço',
    prompt: 'Quais as principais evidências científicas que comprovam o aquecimento global antropogênico?',
    inputs: []
  },
  {
    id: 'met-severe-weather-safety',
    name: 'Segurança em Eventos Climáticos Extremos',
    description: 'Saiba como se proteger de tempestades e furacões.',
    icon: 'Zap',
    category: 'Ciência & Espaço',
    prompt: 'Quais os procedimentos de segurança recomendados durante a ocorrência de {extreme_event}?',
    inputs: [{ label: 'Evento Extremo', placeholder: 'Ex: Tempestade de raios, Tornado, Inundação repentina', name: 'extreme_event', type: 'text' }]
  },
  // --- ARQUEOLOGIA & ANTROPOLOGIA ---
  {
    id: 'arch-ancient-civilization-facts',
    name: 'Fatos sobre Civilizações Antigas',
    description: 'Curiosidades e descobertas do passado.',
    icon: 'History',
    category: 'História & Curiosidades',
    prompt: 'Quais as descobertas arqueológicas mais recentes sobre a civilização {civilization}?',
    inputs: [{ label: 'Civilização', placeholder: 'Ex: Maia, Egípcia, Mesopotâmica', name: 'civilization', type: 'text' }]
  },
  {
    id: 'arch-archaeological-methods',
    name: 'Métodos de Escavação Arqueológica',
    description: 'Como os arqueólogos trabalham no campo.',
    icon: 'Pickaxe',
    category: 'História & Curiosidades',
    prompt: 'Explique a diferença entre os métodos de escavação {method_a} e {method_b}.',
    inputs: [
      { label: 'Método A', placeholder: 'Ex: Estratigráfica', name: 'method_a', type: 'text' },
      { label: 'Método B', placeholder: 'Ex: Arbitrária', name: 'method_b', type: 'text' }
    ]
  },
  {
    id: 'arch-cultural-anthropology-intro',
    name: 'Introdução à Antropologia Cultural',
    description: 'Entenda a diversidade das culturas humanas.',
    icon: 'Users',
    category: 'História & Curiosidades',
    prompt: 'Explique o conceito de {concept} na antropologia cultural e dê um exemplo prático.',
    inputs: [{ label: 'Conceito', placeholder: 'Ex: Relativismo cultural, Etnocentrismo, Ritos de passagem', name: 'concept', type: 'text' }]
  },
  // --- LINGUÍSTICA & SEMIÓTICA ---
  {
    id: 'ling-etymology-explorer',
    name: 'Explorador de Etimologia',
    description: 'A origem e evolução das palavras.',
    icon: 'Languages',
    category: 'Idiomas & Tradução',
    prompt: 'Qual a origem etimológica da palavra "{word}" e como seu significado mudou ao longo do tempo?',
    inputs: [{ label: 'Palavra', name: 'word', type: 'text' }]
  },
  {
    id: 'ling-semiotic-analysis-ad',
    name: 'Análise Semiótica de Anúncios',
    description: 'Entenda as mensagens ocultas na publicidade.',
    icon: 'Eye',
    category: 'Idiomas & Tradução',
    prompt: 'Faça uma análise semiótica básica de um anúncio de {product} que utiliza a imagem de {image_element}.',
    inputs: [
      { label: 'Produto', name: 'product', type: 'text' },
      { label: 'Elemento Visual', placeholder: 'Ex: Uma família feliz, Um deserto vasto', name: 'image_element', type: 'text' }
    ]
  },
  {
    id: 'ling-language-learning-hacks',
    name: 'Hacks de Aprendizado de Idiomas',
    description: 'Aprenda qualquer língua mais rápido.',
    icon: 'Brain',
    category: 'Idiomas & Tradução',
    prompt: 'Sugira uma rotina de 15 minutos diários para acelerar o aprendizado de {language} focando em {skill}.',
    inputs: [
      { label: 'Idioma', name: 'language', type: 'text' },
      { label: 'Habilidade', name: 'skill', type: 'select', options: ['Vocabulário', 'Conversação', 'Gramática', 'Escuta'] }
    ]
  },
  // --- EDUCAÇÃO ESPECIAL & INCLUSIVA ---
  {
    id: 'edu-inclusive-classroom-tips',
    name: 'Dicas para Sala de Aula Inclusiva',
    description: 'Estratégias para ensinar a todos os alunos.',
    icon: 'Users',
    category: 'Educação & Aprendizado',
    prompt: 'Sugira 3 adaptações pedagógicas para incluir um aluno com {condition} em uma aula de {subject}.',
    inputs: [
      { label: 'Condição/Deficiência', placeholder: 'Ex: Autismo, TDAH, Deficiência visual', name: 'condition', type: 'text' },
      { label: 'Matéria/Assunto', name: 'subject', type: 'text' }
    ]
  },
  {
    id: 'edu-assistive-tech-guide',
    name: 'Guia de Tecnologias Assistivas',
    description: 'Ferramentas que promovem a autonomia.',
    icon: 'Accessibility',
    category: 'Educação & Aprendizado',
    prompt: 'Quais as melhores tecnologias assistivas para auxiliar uma pessoa com {limitation} na tarefa de {task}?',
    inputs: [
      { label: 'Limitação', placeholder: 'Ex: Dificuldade motora fina, Baixa visão', name: 'limitation', type: 'text' },
      { label: 'Tarefa', placeholder: 'Ex: Escrever no computador, Ler livros', name: 'task', type: 'text' }
    ]
  },
  {
    id: 'edu-neurodiversity-awareness',
    name: 'Conscientização sobre Neurodiversidade',
    description: 'Entenda e valorize as diferentes formas de pensar.',
    icon: 'Brain',
    category: 'Educação & Aprendizado',
    prompt: 'Explique o conceito de neurodiversidade e como as empresas podem se beneficiar ao contratar profissionais {neurotype}.',
    inputs: [{ label: 'Neurotipo', placeholder: 'Ex: Autistas, Disléxicos', name: 'neurotype', type: 'text' }]
  },
  // --- GERONTOLOGIA & TERCEIRA IDADE ---
  {
    id: 'ger-active-aging-tips',
    name: 'Dicas de Envelhecimento Ativo',
    description: 'Saúde e qualidade de vida na melhor idade.',
    icon: 'Heart',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira 3 atividades físicas e mentais para promover o envelhecimento ativo de um idoso de {age} anos.',
    inputs: [{ label: 'Idade', name: 'age', type: 'text' }]
  },
  {
    id: 'ger-caregiver-support-guide',
    name: 'Guia de Apoio ao Cuidador',
    description: 'Dicas para quem cuida de idosos.',
    icon: 'HeartHandshake',
    category: 'Saúde & Bem-estar',
    prompt: 'Como prevenir o esgotamento (burnout) do cuidador familiar de um idoso com {condition}?',
    inputs: [{ label: 'Condição do Idoso', placeholder: 'Ex: Alzheimer, Mobilidade reduzida', name: 'condition', type: 'text' }]
  },
  {
    id: 'ger-home-adaptation-seniors',
    name: 'Adaptação Residencial para Idosos',
    description: 'Torne sua casa segura e acessível.',
    icon: 'Home',
    category: 'Saúde & Bem-estar',
    prompt: 'Quais as principais adaptações necessárias no(a) {room} para evitar quedas e garantir a segurança de um idoso?',
    inputs: [{ label: 'Cômodo', placeholder: 'Ex: Banheiro, Escada, Cozinha', name: 'room', type: 'text' }]
  },
  // --- SEGURANÇA DO TRABALHO & SAÚDE OCUPACIONAL ---
  {
    id: 'osh-ergonomics-workstation-setup',
    name: 'Setup Ergonômico de Posto de Trabalho',
    description: 'Evite dores e lesões no trabalho.',
    icon: 'Monitor',
    category: 'Saúde & Bem-estar',
    prompt: 'Como configurar ergonomicamente uma estação de trabalho para quem passa {hours} horas por dia no computador?',
    inputs: [{ label: 'Horas por dia', name: 'hours', type: 'text' }]
  },
  {
    id: 'osh-ppe-selection-guide',
    name: 'Guia de Seleção de EPIs',
    description: 'Escolha o equipamento de proteção correto.',
    icon: 'HardHat',
    category: 'Indústria & Manufatura',
    prompt: 'Quais os EPIs obrigatórios e recomendados para a atividade de {activity} em ambiente {environment}?',
    inputs: [
      { label: 'Atividade', placeholder: 'Ex: Soldagem, Pintura industrial', name: 'activity', type: 'text' },
      { label: 'Ambiente', placeholder: 'Ex: Espaço confinado, Altura', name: 'environment', type: 'text' }
    ]
  },
  {
    id: 'osh-mental-health-at-work',
    name: 'Saúde Mental no Trabalho',
    description: 'Promova o bem-estar emocional na sua equipe.',
    icon: 'Brain',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira 3 práticas para reduzir o estresse ocupacional em uma equipe de {industry} que lida com {stressor}.',
    inputs: [
      { label: 'Indústria/Setor', name: 'industry', type: 'text' },
      { label: 'Fator de Estresse', placeholder: 'Ex: Prazos apertados, Atendimento ao público', name: 'stressor', type: 'text' }
    ]
  },
  // --- SEGURANÇA CIBERNÉTICA AVANÇADA ---
  {
    id: 'cyber-pentest-report-gen',
    name: 'Gerador de Relatório de Pentest',
    description: 'Estruture os achados de um teste de invasão.',
    icon: 'ShieldAlert',
    category: 'Tecnologia & Gadgets',
    prompt: 'Crie um resumo executivo de um relatório de pentest para a vulnerabilidade {vulnerability} encontrada no sistema {system_name}.',
    inputs: [
      { label: 'Vulnerabilidade', placeholder: 'Ex: SQL Injection, Cross-Site Scripting', name: 'vulnerability', type: 'text' },
      { label: 'Sistema Afetado', name: 'system_name', type: 'text' }
    ]
  },
  {
    id: 'cyber-soc-playbook-gen',
    name: 'Gerador de Playbook de SOC',
    description: 'Padronize a resposta a alertas de segurança.',
    icon: 'Terminal',
    category: 'Tecnologia & Gadgets',
    prompt: 'Crie um playbook de resposta para um alerta de {alert_type} em um ambiente de {env_type}.',
    inputs: [
      { label: 'Tipo de Alerta', placeholder: 'Ex: Brute force detectado, Comunicação com C&C', name: 'alert_type', type: 'text' },
      { label: 'Tipo de Ambiente', name: 'env_type', type: 'text' }
    ]
  },
  // --- INTELIGÊNCIA ARTIFICIAL & ÉTICA ---
  {
    id: 'ai-bias-detection-checklist',
    name: 'Checklist de Detecção de Viés em IA',
    description: 'Garanta que seus modelos sejam justos.',
    icon: 'Scale',
    category: 'Tecnologia & Gadgets',
    prompt: 'Quais os principais pontos a serem analisados para detectar viés de {bias_type} em um modelo de {model_purpose}?',
    inputs: [
      { label: 'Tipo de Viés', placeholder: 'Ex: Gênero, Raça, Socioeconômico', name: 'bias_type', type: 'text' },
      { label: 'Propósito do Modelo', name: 'model_purpose', type: 'text' }
    ]
  },
  {
    id: 'ai-explainability-report',
    name: 'Relatório de Explicabilidade de IA',
    description: 'Torne seus modelos de "caixa preta" compreensíveis.',
    icon: 'Eye',
    category: 'Tecnologia & Gadgets',
    prompt: 'Como explicar o processo de decisão de um modelo de {model_type} para um stakeholder não técnico?',
    inputs: [{ label: 'Tipo de Modelo', placeholder: 'Ex: Random Forest, Rede Neural Profunda', name: 'model_type', type: 'text' }]
  },
  // --- COMPUTAÇÃO QUÂNTICA ---
  {
    id: 'quant-quantum-computing-basics',
    name: 'Básico de Computação Quântica',
    description: 'Entenda os princípios da próxima era da computação.',
    icon: 'Cpu',
    category: 'Ciência & Espaço',
    prompt: 'Explique o conceito de {concept} e como ele difere da computação clássica.',
    inputs: [{ label: 'Conceito', placeholder: 'Ex: Qubit, Superposição, Entrelaçamento', name: 'concept', type: 'text' }]
  },
  {
    id: 'quant-quantum-algorithms-explainer',
    name: 'Explicador de Algoritmos Quânticos',
    description: 'Conheça o poder dos algoritmos do futuro.',
    icon: 'Binary',
    category: 'Ciência & Espaço',
    prompt: 'Como o algoritmo de {algorithm_name} pode revolucionar a área de {field}?',
    inputs: [
      { label: 'Nome do Algoritmo', placeholder: 'Ex: Shor, Grover', name: 'algorithm_name', type: 'text' },
      { label: 'Área/Campo', placeholder: 'Ex: Criptografia, Química computacional', name: 'field', type: 'text' }
    ]
  },
  // --- NANOTECNOLOGIA ---
  {
    id: 'nano-nanotech-applications',
    name: 'Aplicações da Nanotecnologia',
    description: 'O impacto das pequenas partículas no mundo.',
    icon: 'Layers',
    category: 'Ciência & Espaço',
    prompt: 'Quais as aplicações mais promissoras da nanotecnologia no setor de {sector}?',
    inputs: [{ label: 'Setor', placeholder: 'Ex: Medicina, Energia, Têxtil', name: 'sector', type: 'text' }]
  },
  {
    id: 'nano-nanomaterials-properties',
    name: 'Propriedades de Nanomateriais',
    description: 'Entenda como a matéria se comporta em nanoescala.',
    icon: 'Box',
    category: 'Ciência & Espaço',
    prompt: 'Explique as propriedades únicas do(s) {nanomaterial} e por que eles são revolucionários.',
    inputs: [{ label: 'Nanomaterial', placeholder: 'Ex: Grafeno, Nanotubos de carbono, Pontos quânticos', name: 'nanomaterial', type: 'text' }]
  },
  // --- EXPLORAÇÃO OCEÂNICA ---
  {
    id: 'ocean-deep-sea-exploration',
    name: 'Exploração de Mar Profundo',
    description: 'Conheça os mistérios do fundo do oceano.',
    icon: 'Anchor',
    category: 'Ciência & Espaço',
    prompt: 'Quais os principais desafios tecnológicos para explorar a zona {ocean_zone} e quais criaturas vivem lá?',
    inputs: [{ label: 'Zona Oceânica', placeholder: 'Ex: Abissal, Hadal', name: 'ocean_zone', type: 'text' }]
  },
  {
    id: 'ocean-marine-biodiversity-facts',
    name: 'Fatos sobre Biodiversidade Marinha',
    description: 'Curiosidades sobre a vida nos oceanos.',
    icon: 'Droplets',
    category: 'Ciência & Espaço',
    prompt: 'Conte 3 fatos fascinantes sobre o ecossistema de {ecosystem}.',
    inputs: [{ label: 'Ecossistema', placeholder: 'Ex: Recifes de coral, Fontes hidrotermais', name: 'ecosystem', type: 'text' }]
  },
  // --- PALEONTOLOGIA ---
  {
    id: 'paleo-dinosaur-encyclopedia',
    name: 'Enciclopédia de Dinossauros',
    description: 'Tudo sobre os gigantes que habitaram a Terra.',
    icon: 'History',
    category: 'História & Curiosidades',
    prompt: 'Descreva as características, habitat e dieta do dinossauro {dinosaur_name}.',
    inputs: [{ label: 'Nome do Dinossauro', name: 'dinosaur_name', type: 'text' }]
  },
  {
    id: 'paleo-fossilization-process',
    name: 'Processo de Fossilização',
    description: 'Como a vida se torna pedra.',
    icon: 'Pickaxe',
    category: 'História & Curiosidades',
    prompt: 'Explique as etapas do processo de fossilização por {fossil_type}.',
    inputs: [{ label: 'Tipo de Fossilização', placeholder: 'Ex: Permineralização, Moldagem', name: 'fossil_type', type: 'text' }]
  },
  // --- ASTRONOMIA OBSERVACIONAL ---
  {
    id: 'astro-stargazing-guide',
    name: 'Guia de Observação Estelar',
    description: 'Saiba o que olhar no céu hoje.',
    icon: 'Star',
    category: 'Ciência & Espaço',
    prompt: 'Quais constelações e planetas estarão visíveis no hemisfério {hemisphere} durante o mês de {month}?',
    inputs: [
      { label: 'Hemisfério', name: 'hemisphere', type: 'select', options: ['Norte', 'Sul'] },
      { label: 'Mês', name: 'month', type: 'text' }
    ]
  },
  {
    id: 'astro-telescope-selection',
    name: 'Escolha de Telescópio',
    description: 'Encontre o equipamento ideal para seu nível.',
    icon: 'Search',
    category: 'Ciência & Espaço',
    prompt: 'Qual o melhor tipo de telescópio para um iniciante que deseja observar {target}?',
    inputs: [{ label: 'Alvo de Observação', placeholder: 'Ex: Lua e planetas, Nebulosas e galáxias', name: 'target', type: 'text' }]
  },
  // --- ASTROLOGIA & HORÓSCOPO ---
  {
    id: 'astrol-daily-horoscope',
    name: 'Horóscopo Diário AI',
    description: 'Previsões astrológicas personalizadas.',
    icon: 'Moon',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Crie um horóscopo diário para o signo de {zodiac_sign} focado em {focus}.',
    inputs: [
      { label: 'Signo', name: 'zodiac_sign', type: 'select', options: ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'] },
      { label: 'Foco', name: 'focus', type: 'select', options: ['Amor', 'Trabalho', 'Saúde', 'Geral'] }
    ]
  },
  {
    id: 'astrol-birth-chart-intro',
    name: 'Introdução ao Mapa Astral',
    description: 'Entenda o significado dos planetas nas casas.',
    icon: 'Sun',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'O que significa ter {planet} em {zodiac_sign} na casa {house}?',
    inputs: [
      { label: 'Planeta', name: 'planet', type: 'text' },
      { label: 'Signo', name: 'zodiac_sign', type: 'text' },
      { label: 'Casa', name: 'house', type: 'text' }
    ]
  },
  // --- TAROT & ORÁCULOS ---
  {
    id: 'tarot-card-meaning',
    name: 'Significado de Cartas de Tarot',
    description: 'Interprete os arcanos maiores e menores.',
    icon: 'Ghost',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Qual o significado da carta {card_name} no Tarot de Marselha para uma questão de {context}?',
    inputs: [
      { label: 'Nome da Carta', name: 'card_name', type: 'text' },
      { label: 'Contexto', name: 'context', type: 'text' }
    ]
  },
  {
    id: 'tarot-reading-spreads',
    name: 'Métodos de Tiragem de Tarot',
    description: 'Aprenda diferentes formas de ler as cartas.',
    icon: 'Layers',
    category: 'Espiritualidade & Autoconhecimento',
    prompt: 'Explique como funciona o método de tiragem {spread_name} e para quais tipos de perguntas ele é mais indicado.',
    inputs: [{ label: 'Nome do Método', placeholder: 'Ex: Cruz Celta, Peladan, Três Cartas', name: 'spread_name', type: 'text' }]
  },
  // --- MEDITAÇÃO & YOGA ---
  {
    id: 'yoga-routine-gen',
    name: 'Gerador de Rotina de Yoga',
    description: 'Sequências de asanas para seu dia.',
    icon: 'Dumbbell',
    category: 'Saúde & Bem-estar',
    prompt: 'Crie uma sequência de Yoga de 20 minutos focada em {goal} para nível {level}.',
    inputs: [
      { label: 'Objetivo', placeholder: 'Ex: Flexibilidade, Alívio de estresse, Energia matinal', name: 'goal', type: 'text' },
      { label: 'Nível', name: 'level', type: 'select', options: ['Iniciante', 'Intermediário', 'Avançado'] }
    ]
  },
  {
    id: 'med-guided-meditation-script',
    name: 'Roteiro de Meditação Guiada',
    description: 'Crie suas próprias meditações.',
    icon: 'Heart',
    category: 'Saúde & Bem-estar',
    prompt: 'Escreva um roteiro de meditação guiada de 10 minutos com o tema {theme}.',
    inputs: [{ label: 'Tema', placeholder: 'Ex: Gratidão, Foco, Cura emocional', name: 'theme', type: 'text' }]
  },
  // --- TERAPIAS HOLÍSTICAS ---
  {
    id: 'hol-aromatherapy-blends',
    name: 'Misturas de Aromaterapia',
    description: 'O poder dos óleos essenciais.',
    icon: 'Droplet',
    category: 'Saúde & Bem-estar',
    prompt: 'Sugira uma mistura de óleos essenciais para usar no difusor com o objetivo de {goal}.',
    inputs: [{ label: 'Objetivo', placeholder: 'Ex: Melhorar o sono, Concentração nos estudos', name: 'goal', type: 'text' }]
  },
  {
    id: 'hol-crystal-healing-guide',
    name: 'Guia de Cristais e Pedras',
    description: 'Propriedades energéticas dos minerais.',
    icon: 'Gem',
    category: 'Saúde & Bem-estar',
    prompt: 'Quais as propriedades energéticas do cristal {crystal_name} e como limpá-lo e energizá-lo?',
    inputs: [{ label: 'Nome do Cristal', name: 'crystal_name', type: 'text' }]
  },
  // --- ARTES MARCIAIS & LUTAS ---
  {
    id: 'fight-training-drills',
    name: 'Drills de Treinamento de Luta',
    description: 'Melhore sua técnica e condicionamento.',
    icon: 'Dumbbell',
    category: 'Esportes & Fitness',
    prompt: 'Sugira 3 drills de treinamento para melhorar o(a) {skill} no {martial_art}.',
    inputs: [
      { label: 'Arte Marcial', name: 'martial_art', type: 'text' },
      { label: 'Habilidade', placeholder: 'Ex: Jogo de pernas, Velocidade de soco, Defesa de queda', name: 'skill', type: 'text' }
    ]
  },
  {
    id: 'fight-strategy-analyzer',
    name: 'Analisador de Estratégia de Luta',
    description: 'Pense como um campeão.',
    icon: 'Target',
    category: 'Esportes & Fitness',
    prompt: 'Como um lutador de {style_a} deve se comportar contra um oponente de {style_b}?',
    inputs: [
      { label: 'Seu Estilo', name: 'style_a', type: 'text' },
      { label: 'Estilo do Oponente', name: 'style_b', type: 'text' }
    ]
  },
  // --- ESPORTES RADICAIS ---
  {
    id: 'ext-extreme-sports-destinations',
    name: 'Destinos para Esportes Radicais',
    description: 'Onde encontrar a próxima aventura.',
    icon: 'Mountain',
    category: 'Viagens & Turismo',
    prompt: 'Quais os melhores lugares do mundo para praticar {sport} e qual a melhor época do ano?',
    inputs: [{ label: 'Esporte Radical', placeholder: 'Ex: Surf de ondas grandes, Paraquedismo, Escalada em gelo', name: 'sport', type: 'text' }]
  },
  {
    id: 'ext-gear-guide-extreme-sports',
    name: 'Guia de Equipamentos Radicais',
    description: 'Segurança e performance em primeiro lugar.',
    icon: 'Shield',
    category: 'Esportes & Fitness',
    prompt: 'Quais os equipamentos essenciais e cuidados de manutenção para quem pratica {sport}?',
    inputs: [{ label: 'Esporte Radical', name: 'sport', type: 'text' }]
  },
  // --- E-SPORTS & STREAMING ---
  {
    id: 'esport-streaming-setup-guide',
    name: 'Guia de Setup para Streaming',
    description: 'Comece sua carreira de streamer.',
    icon: 'Tv',
    category: 'Jogos & Entretenimento',
    prompt: 'Sugira um setup de hardware e software para fazer streaming de {game} com um orçamento de R$ {budget}.',
    inputs: [
      { label: 'Jogo', name: 'game', type: 'text' },
      { label: 'Orçamento (R$)', name: 'budget', type: 'text' }
    ]
  },
  {
    id: 'esport-meta-game-analyzer',
    name: 'Analisador de Meta Game',
    description: 'Fique por dentro das estratégias vencedoras.',
    icon: 'Gamepad2',
    category: 'Jogos & Entretenimento',
    prompt: 'Qual o meta atual do jogo {game} para a posição de {position}?',
    inputs: [
      { label: 'Jogo', name: 'game', type: 'text' },
      { label: 'Posição/Função', name: 'position', type: 'text' }
    ]
  },
  // --- COLECIONISMO & ANTIGUIDADES ---
  {
    id: 'coll-antique-valuation-tips',
    name: 'Dicas de Avaliação de Antiguidades',
    description: 'Saiba se aquele item antigo tem valor.',
    icon: 'Search',
    category: 'Hobbies & Colecionismo',
    prompt: 'Quais sinais indicam que um(a) {item_type} da época {era} é autêntico e valioso?',
    inputs: [
      { label: 'Tipo de Item', placeholder: 'Ex: Relógio de bolso, Moeda, Móvel', name: 'item_type', type: 'text' },
      { label: 'Época/Estilo', name: 'era', type: 'text' }
    ]
  },
  {
    id: 'coll-collection-storage-tips',
    name: 'Dicas de Conservação de Coleções',
    description: 'Proteja seus tesouros do tempo.',
    icon: 'Archive',
    category: 'Hobbies & Colecionismo',
    prompt: 'Como armazenar e conservar corretamente uma coleção de {collection_type} para evitar danos?',
    inputs: [{ label: 'Tipo de Coleção', placeholder: 'Ex: Selos, Discos de vinil, Cartas de Pokémon', name: 'collection_type', type: 'text' }]
  },
  // --- JARDINAGEM URBANA & HORTAS ---
  {
    id: 'gard-urban-garden-setup',
    name: 'Setup de Horta em Apartamento',
    description: 'Cultive seus próprios temperos em pequenos espaços.',
    icon: 'Leaf',
    category: 'Casa & Jardim',
    prompt: 'Sugira 5 plantas fáceis de cultivar em uma varanda de apartamento que recebe {sun_exposure} e como cuidar delas.',
    inputs: [{ label: 'Exposição Solar', name: 'sun_exposure', type: 'select', options: ['Sol pleno', 'Meia sombra', 'Sombra total'] }]
  },
  {
    id: 'gard-pest-control-organic',
    name: 'Controle de Pragas Orgânico',
    description: 'Livre-se dos bichinhos sem venenos químicos.',
    icon: 'Bug',
    category: 'Casa & Jardim',
    prompt: 'Como combater {pest} de forma natural em uma horta de {plant_type}?',
    inputs: [
      { label: 'Praga', placeholder: 'Ex: Pulgões, Cochonilhas, Lagartas', name: 'pest', type: 'text' },
      { label: 'Tipo de Planta', name: 'plant_type', type: 'text' }
    ]
  },
  // --- DECORAÇÃO DIY ---
  {
    id: 'diy-home-decor-ideas',
    name: 'Ideias de Decoração DIY',
    description: 'Transforme sua casa gastando pouco.',
    icon: 'Palette',
    category: 'DIY & Artesanato',
    prompt: 'Sugira um projeto de decoração DIY para o(a) {room} usando {material}.',
    inputs: [
      { label: 'Cômodo', name: 'room', type: 'text' },
      { label: 'Material Base', placeholder: 'Ex: Pallets, Garrafas de vidro, Tecidos velhos', name: 'material', type: 'text' }
    ]
  },
  {
    id: 'diy-furniture-upcycling',
    name: 'Upcycling de Móveis',
    description: 'Dê vida nova a móveis antigos.',
    icon: 'Hammer',
    category: 'DIY & Artesanato',
    prompt: 'Como transformar um(a) {old_furniture} em um(a) {new_furniture} com um estilo {style}?',
    inputs: [
      { label: 'Móvel Antigo', name: 'old_furniture', type: 'text' },
      { label: 'Novo Uso/Móvel', name: 'new_furniture', type: 'text' },
      { label: 'Estilo', placeholder: 'Ex: Industrial, Vintage, Moderno', name: 'style', type: 'text' }
    ]
  },
  // --- CULINÁRIA VEGANA & VEGETARIANA ---
  {
    id: 'food-vegan-recipe-gen',
    name: 'Gerador de Receitas Veganas',
    description: 'Pratos deliciosos sem ingredientes de origem animal.',
    icon: 'Utensils',
    category: 'Gastronomia & Bebidas',
    prompt: 'Crie uma receita vegana de {dish_type} usando {main_ingredient} que seja pronta em {time} minutos.',
    inputs: [
      { label: 'Tipo de Prato', placeholder: 'Ex: Almoço rápido, Sobremesa sofisticada', name: 'dish_type', type: 'text' },
      { label: 'Ingrediente Principal', name: 'main_ingredient', type: 'text' },
      { label: 'Tempo Máximo (min)', name: 'time', type: 'text' }
    ]
  },
  {
    id: 'food-vegan-substitutes-guide',
    name: 'Guia de Substitutos Veganos',
    description: 'Saiba como substituir ovos, leite e carne.',
    icon: 'RefreshCw',
    category: 'Gastronomia & Bebidas',
    prompt: 'Qual o melhor substituto vegano para {ingredient} em uma receita de {recipe_type}?',
    inputs: [
      { label: 'Ingrediente a Substituir', placeholder: 'Ex: Ovos para dar liga, Creme de leite', name: 'ingredient', type: 'text' },
      { label: 'Tipo de Receita', name: 'recipe_type', type: 'text' }
    ]
  },
  // --- CONFEITARIA & PANIFICAÇÃO ---
  {
    id: 'bake-sourdough-basics',
    name: 'Básico de Pão de Fermentação Natural',
    description: 'Faça seu próprio Levain e pães artesanais.',
    icon: 'Pizza',
    category: 'Gastronomia & Bebidas',
    prompt: 'Quais os passos para criar um Levain do zero e como saber quando ele está pronto para o primeiro pão?',
    inputs: []
  },
  {
    id: 'bake-cake-decorating-tips',
    name: 'Dicas de Decoração de Bolos',
    description: 'Transforme seus bolos em obras de arte.',
    icon: 'Palette',
    category: 'Gastronomia & Bebidas',
    prompt: 'Sugira uma técnica de decoração para um bolo de {event} usando {medium}.',
    inputs: [
      { label: 'Evento', name: 'event', type: 'text' },
      { label: 'Material/Meio', placeholder: 'Ex: Buttercream, Pasta americana, Chantininho', name: 'medium', type: 'text' }
    ]
  },
  // --- SOMMELIER & VINHOS ---
  {
    id: 'wine-pairing-guide',
    name: 'Guia de Harmonização de Vinhos',
    description: 'Escolha o vinho perfeito para sua refeição.',
    icon: 'Coffee',
    category: 'Gastronomia & Bebidas',
    prompt: 'Qual tipo de vinho harmoniza melhor com {dish} e por quê?',
    inputs: [{ label: 'Prato/Comida', name: 'dish', type: 'text' }]
  },
  {
    id: 'wine-tasting-notes-helper',
    name: 'Ajudante de Notas de Degustação',
    description: 'Descreva vinhos como um profissional.',
    icon: 'Feather',
    category: 'Gastronomia & Bebidas',
    prompt: 'Quais as notas típicas de aroma e sabor de um vinho da uva {grape} da região de {region}?',
    inputs: [
      { label: 'Uva', name: 'grape', type: 'text' },
      { label: 'Região', name: 'region', type: 'text' }
    ]
  },
  // --- MIXOLOGIA & COQUETÉIS ---
  {
    id: 'drink-cocktail-recipe-gen',
    name: 'Gerador de Receitas de Coquetéis',
    description: 'Crie drinks clássicos e autorais.',
    icon: 'GlassWater',
    category: 'Gastronomia & Bebidas',
    prompt: 'Crie uma receita de coquetel {style} usando {base_spirit} e um toque de {flavor}.',
    inputs: [
      { label: 'Estilo do Drink', placeholder: 'Ex: Refrescante, Forte, Doce', name: 'style', type: 'text' },
      { label: 'Destilado Base', placeholder: 'Ex: Gin, Vodka, Cachaça', name: 'base_spirit', type: 'text' },
      { label: 'Sabor/Toque', placeholder: 'Ex: Manjericão, Gengibre, Frutas vermelhas', name: 'flavor', type: 'text' }
    ]
  },
  {
    id: 'drink-bar-tools-essentials',
    name: 'Equipamentos Essenciais de Bar',
    description: 'Monte seu home bar profissional.',
    icon: 'Wrench',
    category: 'Gastronomia & Bebidas',
    prompt: 'Quais os 5 utensílios indispensáveis para quem quer começar a fazer coquetéis em casa?',
    inputs: []
  }
];

export const ALL_TEMPLATES = [...TEMPLATES];
