import { Location, Plan, Professional, Service, Franchise } from './types';
import { Scissors, Zap, Sparkles, Droplets, Paintbrush, PlusSquare, Smile, SprayCan, Sun, Wind } from 'lucide-react';


const BASE_CHECKOUT_URL = 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza';

export const plans: Plan[] = [
  // Planos - Sul, Center, Avenida
  {
    id: 'black',
    name: 'BLACK - Cabelo e Barba - ILIMITADO',
    price: 239.90,
    description: 'Corte + Barba + Raspado máquina. O pacote mais completo para o seu visual.',
    features: [
      'ILIMITADO',
      'Desconto em Produtos',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/10.jpeg',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/black-cabelo-barba-e-sobrancelha-ilimita/10'
  },
  {
    id: 'premium',
    name: 'PREMIUM - Corte de Cabelo - ILIMITADO',
    price: 129.90,
    description: 'Corte de cabelo sem limites para um visual sempre bem alinhado.',
    features: [
      'ILIMITADO',
      'Desconto em Produtos',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/3.jpeg',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/premium-corte-de-cabelo-sobrancelha-ilim/9'
  },
  {
    id: 'week',
    name: 'WEEK - Corte de Cabelo - Terça a Quinta',
    price: 109.90,
    description: 'Corte de cabelo de terça a quinta para os dias mais tranquilos de semana.',
    features: [
      'Terça a Quinta',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/2.jpeg',
    imageClassName: 'object-top',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/week-corte-de-cabelo-terca-a-quinta/20'
  },
  {
    id: 'barba-ili',
    name: 'Barba ILIMITADO',
    price: 169.90,
    description: 'Apenas barba, mas com visitas ilimitadas ao longo do mês.',
    features: [
      'Barba ILIMITADA',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/5.jpeg',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/barba-ilimitado/6'
  },
  {
    id: 'duo',
    name: 'Plano DUO - Corte de Cabelo - (2 pessoas)',
    price: 249.90,
    description: 'Corte de cabelo para você e mais uma pessoa do seu círculo.',
    features: [
      '2 Pessoas',
      'Desconto em Produtos',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/6.jpeg',
    imageClassName: 'object-top',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/plano-duo-corte-de-cabelo-sobrancelha-2-/21'
  },
  {
    id: 'one',
    name: 'Plano ONE - Corte de Cabelo - 1 Corte por Mês',
    price: 55.00,
    description: 'A assinatura mínima para não perder o ritmo: 1 corte mensal.',
    features: [
      '1 Corte por Mês',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/IMG_1230.webp',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/plano-one-corte-de-cabelo-1-corte-por-me/22'
  },
  {
    id: 'careca',
    name: 'Careca Club - Somente Máquina',
    price: 89.90,
    description: 'Focado em quem raspa na máquina. Venha quantas vezes precisar.',
    features: [
      'Somente Máquina',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/plano-careca-real.jpg',
    imageClassName: 'object-top',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/careca-club-somente-maquina/23'
  },
  {
    id: 'basic-terca',
    name: 'TERÇA CLUB - CORTE ILIMITADO TODAS AS TERÇAS-FEIRAS',
    price: 99.90,
    description: 'CORTE ILIMITADO TODAS AS TERÇAS-FEIRAS',
    features: [
      'Corte Terça-Feira',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/N1.webp',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/basic-terca-feira-corte/43'
  },
  {
    id: 'combo-one',
    name: 'Combo One - 1 Corte e 1 Barba/mês',
    price: 109.90,
    description: 'Um corte e uma barba por mês',
    features: [
      '1 Corte + 1 Barba/mês',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/N2.webp',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/combo-one-corte-e-barba-1x-no-mes/44'
  },
  {
    id: 'smart-2x',
    name: 'SMART - 2 CORTES E 2 BARBAS',
    price: 199.90,
    description: '2 CORTES E DUAS BARBAS',
    features: [
      '2 Cortes e 2 Barbas/mês',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/N4.webp',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/smart-cabelo-e-barba-2x-por-mes/46'
  },

  // Planos - Bela Vista (Exclusivos)
  {
    id: 'bv-vip',
    name: 'VIP - COMBO - HORÁRIO FIXO (SOMENTE UNIDADE BELA VISTA)',
    price: 250.00,
    description: 'Corte + Barba com seu horário já cravado na agenda.',
    features: [
      'Horário Fixo',
      'Desconto em Produtos',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/13.jpeg',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/vip-combo-horario-fixo-somente-unidade-b/42'
  },
  {
    id: 'bv-smart',
    name: 'SMART - 2 CORTES E 2 BARBAS (SOMENTE UNIDADE BELA VISTA)',
    price: 159.90,
    description: 'O pacote que te acompanha com a frequência ideal de visitas.',
    features: [
      '2 Cortes e 2 Barbas/mês',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/12.jpeg',
    imageClassName: 'object-center',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/smart-2-cortes-e-2-barbas-somente-unidad/39'
  },
  {
    id: 'bv-corte-ili',
    name: 'CORTE ILIMITADO (SOMENTE UNIDADE BELA VISTA)',
    price: 99.90,
    description: 'Corte seu cabelo quantas vezes quiser o dia que quiser.',
    features: [
      'Corte ILIMITADO',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/IMG_1230.webp',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/corte-ilimitado-somente-unidade-bela-vis/24'
  },
  {
    id: 'bv-week',
    name: 'Week - Segunda a Quarta - (SOMENTE UNIDADE BELA VISTA)',
    price: 79.90,
    description: 'Comece a semana alinhado vindo na parte inicial da semana.',
    features: [
      'Segunda a Quarta',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/14.jpeg',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/week-segunda-a-quarta-somente-unidade-be/37'
  },
  {
    id: 'bv-cabelo-barba',
    name: 'CABELO E BARBA ILIMITADO (SOMENTE UNIDADE BELA VISTA)',
    price: 180.00,
    description: 'A experiência total de barbearia do jeito que você preferir e quando quiser.',
    features: [
      'Raspado Máquina Incluso',
      'ILIMITADO',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/IMG_1106.webp',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/cabelo-e-barba-ilimitado-somente-unidade/26'
  },
  {
    id: 'bv-barba-ili',
    name: 'BARBA ILIMITADO (SOMENTE UNIDADE BELA VISTA)',
    price: 119.90,
    description: 'Sua barba desenhada toda semana sem preocupações.',
    features: [
      'Barba ILIMITADA',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/plano-careca.jpg',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/barba-ilimitado-somente-unidade-bela-vis/25'
  },
  {
    id: 'bv-one',
    name: 'ONE - 1 CORTE POR MÊS (SOMENTE UNIDADE BELA VISTA)',
    price: 40.00,
    description: 'Um trato por mês para seu cabelo.',
    features: [
      '1 Corte por Mês',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/plano-one-belavista.jpg',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/one-1-corte-por-mes-somente-unidade-bela/40'
  },
  {
    id: 'bv-combo-one',
    name: 'COMBO ONE - 1 CORTE + BARBA POR MÊS (SOMENTE UNIDADE BELA VISTA)',
    price: 85.00,
    description: 'O combo básico.',
    features: [
      '1 Corte + 1 Barba/mês',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/N4.webp',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/combo-one-1-corte-barba-por-mes-somente-/45'
  },
  {
    id: 'bv-careca',
    name: 'CARECA CLUB - (SOMENTE UNIDADE BELA VISTA)',
    price: 69.90,
    description: 'Focado na máquina e no estilo rápido.',
    features: [
      'Apenas Máquina',
      'Sem taxa de adesão',
      'Cancele quando quiser'
    ],
    imageUrl: '/plano-careca-real.jpg',
    imageClassName: 'object-center',
    checkoutUrl: 'https://celcash.celcoin.com.br/venezabarbearia/clubeveneza/assinar-plano/careca-club-somente-unidade-bela-vista/41'
  }
];

const mainPlansIds = [
  'black', 'premium', 'week', 'barba-ili', 'duo', 'one', 'careca', 'basic-terca', 'combo-one', 'smart-2x'
];

const belaVistaPlansIds = [
  'bv-vip', 'bv-corte-ili', 'bv-careca', 'bv-week', 'bv-cabelo-barba', 'bv-smart', 'bv-barba-ili', 'bv-one', 'bv-combo-one'
];

export const locations: Location[] = [
  {
    id: 'loc-sul',
    name: 'Comper Sul',
    address: 'Av. Nereu Ramos, 1271d - Palmital, Chapecó - SC, 89814-247',
    imageUrl: '/Sul.jpeg',
    planIds: mainPlansIds,
    mapsUrl: 'https://share.google/XwEJmQZq51X5kIQOr',
  },
  {
    id: 'loc-center',
    name: 'Comper Center',
    address: 'R. Rui Barbosa, 441E - Centro, Chapecó - SC, 89802-140',
    imageUrl: '/center.jpeg',
    planIds: mainPlansIds,
    mapsUrl: 'https://share.google/guET0INTzM3oeYssR',
  },
  {
    id: 'loc-avenida',
    name: 'Unidade Avenida',
    address: 'Av. Getúlio Dorneles Vargas, 3430 - Centro, Chapecó - SC, 89802-001',
    imageUrl: '/Avenida.jpeg',
    imageClassName: 'object-[center_20%]',
    planIds: mainPlansIds,
    mapsUrl: 'https://share.google/x7u0gNG0E4ANDmXNI',
  },
  {
    id: 'loc-belavista',
    name: 'Unidade Bela Vista',
    address: 'R. Afonso Pena - Bela Vista, Chapecó - SC, 89804-111',
    imageUrl: '/bela-vista.jpeg',
    planIds: belaVistaPlansIds,
    mapsUrl: 'https://share.google/msOuWTOYJT5hseJ4w',
  }
];

export const servicesList: Service[] = [
  { name: 'CORTE', price: 50, icon: Scissors },
  { name: 'BARBA', price: 45, icon: Zap },
  { name: 'COMBO', price: 90, icon: PlusSquare },
  { name: 'BARBA RÁPIDA', price: 30, icon: Zap },
  { name: 'CORTE RASPADO', price: 30, icon: Scissors },
  { name: 'DEPILAÇÃO NARIZ', price: 20, icon: Smile },
  { name: 'DEPILAÇÃO NARIZ ORELHA', price: 30, icon: Smile },
  { name: 'LIMPEZA DE PELE', price: 50, icon: Sparkles },
  { name: 'HIDRATAÇÃO', price: 25, icon: Droplets },
  { name: 'SELAGEM CAPILAR', price: 130, icon: Sparkles },
  { name: 'PEZINHO', price: 10, icon: Scissors },
  { name: 'PIGMENTAÇÃO DA BARBA', price: 40, icon: Paintbrush },
  { name: 'RELAXAMENTO CAPILAR', price: 40, icon: Wind },
  { name: 'SOBRANCELHA', price: 15, icon: Scissors }
];

export const professionals: Professional[] = [
  // Avenida
  { name: 'Rafa', description: '', imageUrl: '/RAFA.webp', locationId: 'loc-avenida' },
  { name: 'Jesus', description: '', imageUrl: '/JESUS.webp', locationId: 'loc-avenida' },
  { name: 'Lucas', description: '', imageUrl: '/LUCAS.webp', locationId: 'loc-avenida' },
  // Bela Vista
  { name: 'Alexandre', description: '', imageUrl: '/ALEXANDRE.webp', locationId: 'loc-belavista' },
  { name: 'Diego', description: '', imageUrl: '/DIEGO.webp', locationId: 'loc-belavista' },
  // Center
  { name: 'Vini', description: '', imageUrl: '/VINI.webp', locationId: 'loc-center' },
  { name: 'Hasus', description: '', imageUrl: '/HASUS.webp', locationId: 'loc-center' },
  { name: 'Cassiano', description: '', imageUrl: '/CASSIANO.png', locationId: 'loc-center' },
  // Sul
  { name: 'Gabriel', description: '', imageUrl: '/GUSTAVO.webp', locationId: 'loc-sul' },
  { name: 'Enzo', description: '', imageUrl: '/ENZO.webp', locationId: 'loc-sul' },
  { name: 'Leonardo', description: '', imageUrl: '/LEONARDO.webp', locationId: 'loc-sul' }
];

export const franchises: Franchise[] = [
  {
    id: 'franquia-jardim-america',
    name: 'Unidade Jardim América',
    address: 'Av. São Pedro, 2199 - Jardim América, dentro do Supermercado Brasão Jardim América',
    addressLines: [
      'Av. São Pedro, 2199 - Jardim América',
      'Dentro do Supermercado Brasão Jardim América',
      'Chapecó/SC',
    ],
    instagramHandle: 'venezabarbearia.jardimamerica',
    instagramUrl: 'https://www.instagram.com/venezabarbearia.jardimamerica/',
    whatsappDisplay: '(49) 93380-6083',
    whatsappUrl: 'https://wa.me/5549933806083',
    imageUrl: '/franquia.jardim.america.webp',
  },
  {
    id: 'franquia-palmital',
    name: 'Unidade Palmital',
    address: 'Av. Irineu Bornhausen, 900 E - Palmital. Ao lado da Lojas Nazari',
    addressLines: [
      'Av. Irineu Bornhausen, 900 E - Palmital',
      'Ao lado da Lojas Nazari',
      'Chapecó/SC',
    ],
    instagramHandle: 'venezabarbearia.palmital',
    instagramUrl: 'https://www.instagram.com/venezabarbearia.palmital/',
    whatsappDisplay: '(49) 93381-2017',
    whatsappUrl: 'https://wa.me/5549933812017',
    imageUrl: '/franquia.palmital.webp',
  },
];
