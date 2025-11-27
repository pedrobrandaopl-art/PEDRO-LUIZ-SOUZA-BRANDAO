import { 
  Moon, 
  Star, 
  Cloud, 
  Heart, 
  BookOpen, 
  Music, 
  Sparkles,
  Baby
} from 'lucide-react';
import { Feature, Step, Testimonial } from './types';

export const HERO_CONTENT = {
  title: "Transforme o sono do seu bebê em um momento mágico 🌙",
  subtitle: "Histórias personalizadas, rituais de calma e um guia inteligente para acolher o choro e trazer paz para suas noites.",
  cta: "Quero Acessar o Soninho Mágico",
};

export const BENEFITS = [
  "Ajuda o bebê a dormir mais rápido 😴",
  "Histórias 100% personalizadas para seu filho 📖",
  "Guia inteligente para entender o choro 😢",
  "Reduz a ansiedade materna e do bebê 💛",
  "Cria uma rotina noturna cheia de amor ✨",
  "Melhora a qualidade do sono de toda a família 🏠",
  "Acessível, fácil e feito com carinho 💖"
];

export const STEPS: Step[] = [
  {
    id: 1,
    title: "Conte sobre o bebê",
    description: "Insira o nome, idade e o que ele mais gosta (bichinhos, estrelas, carrinhos...).",
    icon: Baby,
  },
  {
    id: 2,
    title: "Escolha o objetivo",
    description: "Dormir rápido, acalmar choro ou criar um ritual suave.",
    icon: Moon,
  },
  {
    id: 3,
    title: "A Mágica Acontece",
    description: "Nossa IA cria uma história única e um guia passo a passo na hora.",
    icon: Sparkles,
  },
  {
    id: 4,
    title: "Noite de Paz",
    description: "Leia, coloque o áudio suave e veja seu anjinho relaxar.",
    icon: Cloud,
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'stories',
    title: 'Histórias Encantadas',
    description: 'Crie contos onde seu bebê é o herói. Escolha temas fofos como Floresta Mágica, Viagem às Estrelas ou Reino dos Doces.',
    icon: BookOpen,
    color: 'bg-baby-blue',
  },
  {
    id: 'styles',
    title: 'Estilos Suaves',
    description: 'Ajuste o tom da história: relaxamento profundo, educativo ou pura imaginação para sonhar.',
    icon: Star,
    color: 'bg-baby-pink',
  },
  {
    id: 'cry-guide',
    title: 'Guia do Choro',
    description: 'Entenda os sinais do seu bebê. Nosso sistema sugere a melhor técnica de acolhimento para cada tipo de choro.',
    icon: Heart,
    color: 'bg-baby-purple',
  },
  {
    id: 'rituals',
    title: 'Rituais de Calma',
    description: 'Sugestões de massagens, luzes e sons para preparar o ambiente perfeito para o sono.',
    icon: Music,
    color: 'bg-baby-yellow',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: "Mariana S.",
    babyAge: "Mãe do Leo, 8 meses",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
    text: "Eu estava exausta. O Soninho Mágico criou uma história sobre o ursinho preferido do Leo e ele dormiu em 10 minutos! É um milagre."
  },
  {
    id: '2',
    name: "Carla B.",
    babyAge: "Mãe da Sofia, 2 anos",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
    text: "A rotina da noite virou nosso momento favorito. O guia de choro me deu muita segurança. Recomendo pra todas as amigas!"
  },
  {
    id: '3',
    name: "Patrícia L.",
    babyAge: "Mãe de Gêmeos, 6 meses",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
    text: "Com dois bebês, a hora de dormir era um caos. O app me ajudou a criar um ritual que acalma os dois. Simplesmente maravilhoso!"
  }
];

export const OFFER = {
  originalPrice: "97,00",
  price: "27,00",
  benefits: [
    "Gerador de Histórias Ilimitado ♾️",
    "Guia Inteligente do Choro 😢",
    "Rituais de Sono Personalizados 🌙",
    "Acesso Vitalício ao App 📱",
    "Atualizações Gratuitas 🔄"
  ]
};