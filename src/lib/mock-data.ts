export type Category = {
  id: string
  name: string
}

export type Area = {
  id: string
  name: string
  iconName: string
}

export type SubArea = {
  id: string
  areaId: string
  name: string
}

export type Product = {
  id: string
  name: string
  categoryId: string
  unit: string
  imageUrl: string
  minStock: number
  avgStock: number
}

export const MOCK_CATEGORIES: Category[] = [
  { id: 'c1', name: 'Bebidas' },
  { id: 'c2', name: 'Proteínas' },
  { id: 'c3', name: 'Hortifruti' },
  { id: 'c4', name: 'Limpeza' },
]

export const MOCK_AREAS: Area[] = [
  { id: 'a1', name: 'Cozinha', iconName: 'ChefHat' },
  { id: 'a2', name: 'Salão', iconName: 'Warehouse' },
  { id: 'a3', name: 'Bar', iconName: 'Wine' },
]

export const MOCK_SUBAREAS: SubArea[] = [
  // Cozinha
  { id: 'sa1', areaId: 'a1', name: 'Chef' },
  { id: 'sa2', areaId: 'a1', name: 'Freezer bancada' },
  { id: 'sa3', areaId: 'a1', name: 'Geladeira 1' },
  { id: 'sa4', areaId: 'a1', name: 'Geladeira 2' },
  { id: 'sa5', areaId: 'a1', name: 'Freezer externo' },
  // Salão
  { id: 'sa6', areaId: 'a2', name: 'Banheiro feminino' },
  { id: 'sa7', areaId: 'a2', name: 'Banheiro masculino' },
  { id: 'sa8', areaId: 'a2', name: 'Estoque' },
  { id: 'sa9', areaId: 'a2', name: 'Limpeza' },
  { id: 'sa10', areaId: 'a2', name: 'Descartáveis' },
  { id: 'sa11', areaId: 'a2', name: 'Escritório' },
  { id: 'sa12', areaId: 'a2', name: 'Vinhos' },
  // Bar
  { id: 'sa13', areaId: 'a3', name: 'Bar Principal' },
]

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Coca-Cola (Lata)',
    categoryId: 'c1',
    unit: 'un',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=coke',
    minStock: 50,
    avgStock: 120,
  },
  {
    id: 'p2',
    name: 'Cerveja IPA (Long Neck)',
    categoryId: 'c1',
    unit: 'un',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=beer',
    minStock: 30,
    avgStock: 80,
  },
  {
    id: 'p3',
    name: 'Água Mineral',
    categoryId: 'c1',
    unit: 'un',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=water%20bottle',
    minStock: 100,
    avgStock: 250,
  },
  {
    id: 'p4',
    name: 'Picanha',
    categoryId: 'c2',
    unit: 'kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=raw%20meat',
    minStock: 10,
    avgStock: 25,
  },
  {
    id: 'p5',
    name: 'Peito de Frango',
    categoryId: 'c2',
    unit: 'kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=chicken%20meat',
    minStock: 20,
    avgStock: 40,
  },
  {
    id: 'p6',
    name: 'Tomate',
    categoryId: 'c3',
    unit: 'kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=tomato',
    minStock: 15,
    avgStock: 30,
  },
  {
    id: 'p7',
    name: 'Cebola',
    categoryId: 'c3',
    unit: 'kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=onion',
    minStock: 10,
    avgStock: 20,
  },
  {
    id: 'p8',
    name: 'Detergente Líquido',
    categoryId: 'c4',
    unit: 'l',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=soap%20bottle',
    minStock: 5,
    avgStock: 15,
  },
  {
    id: 'p9',
    name: 'Esponja',
    categoryId: 'c4',
    unit: 'un',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=sponge',
    minStock: 20,
    avgStock: 50,
  },
]

export const MOCK_RECENT_ACTIVITY = [
  { id: 'act1', user: 'Carlos Silva', area: 'Cozinha', time: '10 min atrás' },
  { id: 'act2', user: 'Ana Souza', area: 'Bar', time: '1 hora atrás' },
  { id: 'act3', user: 'Marcos Lima', area: 'Salão', time: '3 horas atrás' },
]
