export type Category = {
  id: string
  unitId: string
  name: string
}

export type Unit = {
  id: string
  name: string
}

export type Area = {
  id: string
  unitId: string
  name: string
  iconName: string
}

export type SubArea = {
  id: string
  areaId: string
  unitId: string
  name: string
}

export type Product = {
  id: string
  unitId: string
  name: string
  categoryId: string
  unit: string
  imageUrl: string
  minStock: number
  avgStock: number
  price: number
  compoeCMV: boolean
  initialStock: number
}

export type Role = 'gestor' | 'lider' | 'padrao'

export type User = {
  id: string
  unitId: string
  name: string
  email: string
  password?: string
  role: Role
  assignedAreaIds: string[]
  avatarUrl: string
}

export const MOCK_UNITS: Unit[] = [
  { id: 'u1', name: 'Matriz - Centro' },
  { id: 'u2', name: 'Filial - Sul' },
]

export const MOCK_USERS: User[] = [
  {
    id: 'usr1',
    unitId: 'u1',
    name: 'Carlos Gestor',
    email: 'admin@estoquecena.com',
    password: 'Estoquecena123',
    role: 'gestor',
    assignedAreaIds: [],
    avatarUrl: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=1',
  },
  {
    id: 'usr2',
    unitId: 'u1',
    name: 'Ana Líder',
    email: 'lider@estoquecena.com',
    password: 'Estoquecena123',
    role: 'lider',
    assignedAreaIds: ['a1', 'a2', 'a3'],
    avatarUrl: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=2',
  },
  {
    id: 'usr3',
    unitId: 'u1',
    name: 'João Padrão',
    email: 'joao@estoquecena.com',
    password: 'Estoquecena123',
    role: 'padrao',
    assignedAreaIds: ['a3'],
    avatarUrl: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=3',
  },
]

export const MOCK_CATEGORIES: Category[] = [
  { id: 'c1', unitId: 'u1', name: 'Bebidas' },
  { id: 'c2', unitId: 'u1', name: 'Proteínas' },
  { id: 'c3', unitId: 'u1', name: 'Hortifruti' },
  { id: 'c4', unitId: 'u1', name: 'Limpeza' },
]

export const MOCK_AREAS: Area[] = [
  { id: 'a1', unitId: 'u1', name: 'Cozinha', iconName: 'ChefHat' },
  { id: 'a2', unitId: 'u1', name: 'Salão', iconName: 'Warehouse' },
  { id: 'a3', unitId: 'u1', name: 'Bar', iconName: 'Wine' },
]

export const MOCK_SUBAREAS: SubArea[] = [
  { id: 'sa1', areaId: 'a1', unitId: 'u1', name: 'Chef' },
  { id: 'sa2', areaId: 'a1', unitId: 'u1', name: 'Freezer bancada' },
  { id: 'sa3', areaId: 'a1', unitId: 'u1', name: 'Geladeira 1' },
  { id: 'sa4', areaId: 'a1', unitId: 'u1', name: 'Geladeira 2' },
  { id: 'sa5', areaId: 'a1', unitId: 'u1', name: 'Freezer externo' },
  { id: 'sa6', areaId: 'a2', unitId: 'u1', name: 'Banheiro feminino' },
  { id: 'sa7', areaId: 'a2', unitId: 'u1', name: 'Banheiro masculino' },
  { id: 'sa8', areaId: 'a2', unitId: 'u1', name: 'Estoque' },
  { id: 'sa9', areaId: 'a2', unitId: 'u1', name: 'Limpeza' },
  { id: 'sa10', areaId: 'a2', unitId: 'u1', name: 'Descartáveis' },
  { id: 'sa11', areaId: 'a2', unitId: 'u1', name: 'Escritório' },
  { id: 'sa12', areaId: 'a2', unitId: 'u1', name: 'Vinhos' },
  { id: 'sa13', areaId: 'a3', unitId: 'u1', name: 'Bar Principal' },
]

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    unitId: 'u1',
    name: 'Coca-Cola (Lata)',
    categoryId: 'c1',
    unit: 'Unidade',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=coke',
    minStock: 50,
    avgStock: 120,
    price: 3.5,
    compoeCMV: true,
    initialStock: 80,
  },
  {
    id: 'p2',
    unitId: 'u1',
    name: 'Cerveja IPA (Long Neck)',
    categoryId: 'c1',
    unit: 'Unidade',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=beer',
    minStock: 30,
    avgStock: 80,
    price: 8.9,
    compoeCMV: true,
    initialStock: 45,
  },
  {
    id: 'p3',
    unitId: 'u1',
    name: 'Água Mineral',
    categoryId: 'c1',
    unit: 'Unidade',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=water%20bottle',
    minStock: 100,
    avgStock: 250,
    price: 2.0,
    compoeCMV: true,
    initialStock: 150,
  },
  {
    id: 'p4',
    unitId: 'u1',
    name: 'Picanha',
    categoryId: 'c2',
    unit: 'Kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=raw%20meat',
    minStock: 10,
    avgStock: 25,
    price: 45.0,
    compoeCMV: true,
    initialStock: 15,
  },
  {
    id: 'p5',
    unitId: 'u1',
    name: 'Peito de Frango',
    categoryId: 'c2',
    unit: 'Kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=chicken%20meat',
    minStock: 20,
    avgStock: 40,
    price: 18.0,
    compoeCMV: true,
    initialStock: 25,
  },
  {
    id: 'p6',
    unitId: 'u1',
    name: 'Tomate',
    categoryId: 'c3',
    unit: 'Kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=tomato',
    minStock: 15,
    avgStock: 30,
    price: 6.5,
    compoeCMV: true,
    initialStock: 20,
  },
  {
    id: 'p7',
    unitId: 'u1',
    name: 'Cebola',
    categoryId: 'c3',
    unit: 'Kg',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=onion',
    minStock: 10,
    avgStock: 20,
    price: 4.5,
    compoeCMV: true,
    initialStock: 12,
  },
  {
    id: 'p8',
    unitId: 'u1',
    name: 'Detergente Líquido',
    categoryId: 'c4',
    unit: 'Litro',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=soap%20bottle',
    minStock: 5,
    avgStock: 15,
    price: 3.2,
    compoeCMV: false,
    initialStock: 10,
  },
  {
    id: 'p9',
    unitId: 'u1',
    name: 'Esponja',
    categoryId: 'c4',
    unit: 'Pacote/Pote',
    imageUrl: 'https://img.usecurling.com/p/200/200?q=sponge',
    minStock: 20,
    avgStock: 50,
    price: 1.5,
    compoeCMV: false,
    initialStock: 30,
  },
]

export const MOCK_RECENT_ACTIVITY = [
  { id: 'act1', user: 'Carlos Gestor', area: 'Cozinha', time: '10 min atrás' },
  { id: 'act2', user: 'Ana Líder', area: 'Bar', time: '1 hora atrás' },
  { id: 'act3', user: 'João Padrão', area: 'Salão', time: '3 horas atrás' },
]
