
import { Nominee } from './types';

export const NOMINEES: Nominee[] = [
  {
    id: '1',
    name: 'Ana Silva',
    role: 'Promotora Sénior - Lisboa',
    imageUrl: 'https://picsum.photos/seed/ana/300/300'
  },
  {
    id: '2',
    name: 'Beatriz Santos',
    role: 'Promotora de Eventos - Porto',
    imageUrl: 'https://picsum.photos/seed/beatriz/300/300'
  },
  {
    id: '3',
    name: 'Carla Mendes',
    role: 'Brand Ambassador - Algarve',
    imageUrl: 'https://picsum.photos/seed/carla/300/300'
  },
  {
    id: '4',
    name: 'Daniela Ferreira',
    role: 'Promotora de Vendas - Coimbra',
    imageUrl: 'https://picsum.photos/seed/daniela/300/300'
  },
  {
    id: '5',
    name: 'Elena Rodrigues',
    role: 'Coordenadora de Equipa - Braga',
    imageUrl: 'https://picsum.photos/seed/elena/300/300'
  },
  {
    id: '6',
    name: 'Filipa Costa',
    role: 'Promotora Júnior - Setúbal',
    imageUrl: 'https://picsum.photos/seed/filipa/300/300'
  }
];

export const RATING_CATEGORIES = [
  { key: 'professionalism', label: 'Profissionalismo', description: 'Ética de trabalho e postura profissional.' },
  { key: 'dedication', label: 'Dedicação', description: 'Empenho e disponibilidade demonstrados.' },
  { key: 'performance', label: 'Desempenho', description: 'Qualidade da execução das tarefas.' },
  { key: 'impact', label: 'Impacto Positivo', description: 'Influência nos resultados e na equipa.' }
];
