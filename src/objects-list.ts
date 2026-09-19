import { ref } from 'vue'

type Item = {
  id: number
  name: string
}

export const items = ref<Item[]>([
  {
    id: 1,
    name: 'Geladeira',
  },
  {
    id: 2,
    name: 'Forno',
  },
  {
    id: 3,
    name: 'Faca',
  },
  {
    id: 4,
    name: 'Colher',
  },
  {
    id: 5,
    name: 'Garfo',
  },
  {
    id: 6,
    name: 'Prato',
  },
  {
    id: 7,
    name: 'Copo',
  },
  {
    id: 8,
    name: 'Xícara',
  },
  {
    id: 9,
    name: 'Panela',
  },
  {
    id: 10,
    name: 'Liquidificador',
  },
  {
    id: 11,
    name: 'Torradeira',
  },
  {
    id: 12,
    name: 'Micro-ondas',
  },
  {
    id: 13,
    name: 'Cafeteira',
  },
  {
    id: 14,
    name: 'Mesa',
  },
  {
    id: 15,
    name: 'Cadeira',
  },
  {
    id: 16,
    name: 'Sofá',
  },
  {
    id: 17,
    name: 'Cama',
  },
  {
    id: 18,
    name: 'Travesseiro',
  },
  {
    id: 19,
    name: 'Cobertor',
  },
  {
    id: 20,
    name: 'Lâmpada',
  },
  {
    id: 21,
    name: 'Relógio',
  },
  {
    id: 22,
    name: 'Espelho',
  },
  {
    id: 23,
    name: 'Guarda-chuva',
  },
  {
    id: 24,
    name: 'Mochila',
  },
  {
    id: 25,
    name: 'Carteira',
  },
  {
    id: 26,
    name: 'Chave',
  },
  {
    id: 27,
    name: 'Óculos',
  },
  {
    id: 28,
    name: 'Chapéu',
  },
  {
    id: 29,
    name: 'Sapato',
  },
  {
    id: 30,
    name: 'Camiseta',
  },
  {
    id: 31,
    name: 'Calça',
  },
  {
    id: 32,
    name: 'Casaco',
  },
  {
    id: 33,
    name: 'Cinto',
  },
  {
    id: 34,
    name: 'Escova de dentes',
  },
  {
    id: 35,
    name: 'Pente',
  },
  {
    id: 36,
    name: 'Sabonete',
  },
  {
    id: 37,
    name: 'Toalha',
  },
  {
    id: 38,
    name: 'Livro',
  },
  {
    id: 39,
    name: 'Caderno',
  },
  {
    id: 40,
    name: 'Lápis',
  },
  {
    id: 41,
    name: 'Caneta',
  },
  {
    id: 42,
    name: 'Borracha',
  },
  {
    id: 43,
    name: 'Tesoura',
  },
  {
    id: 44,
    name: 'Régua',
  },
  {
    id: 45,
    name: 'Bola',
  },
  {
    id: 46,
    name: 'Boneca',
  },
  {
    id: 47,
    name: 'Carrinho',
  },
  {
    id: 48,
    name: 'Bicicleta',
  },
  {
    id: 49,
    name: 'Violão',
  },
  {
    id: 50,
    name: 'Martelo',
  },
  {
    id: 51,
    name: 'Chaveiro',
  },
  {
    id: 52,
    name: 'Alicate',
  },
  {
    id: 53,
    name: 'Serrote',
  },
  {
    id: 54,
    name: 'Furadeira',
  },
  {
    id: 55,
    name: 'Prego',
  },
  {
    id: 56,
    name: 'Parafuso',
  },
  {
    id: 57,
    name: 'Escada',
  },
  {
    id: 58,
    name: 'Vassoura',
  },
  {
    id: 59,
    name: 'Rodo',
  },
  {
    id: 60,
    name: 'Balde',
  },
  {
    id: 61,
    name: 'Aspirador de pó',
  },
  {
    id: 62,
    name: 'Ventilador',
  },
  {
    id: 63,
    name: 'Televisão',
  },
  {
    id: 64,
    name: 'Rádio',
  },
  {
    id: 65,
    name: 'Telefone',
  },
  {
    id: 66,
    name: 'Computador',
  },
  {
    id: 67,
    name: 'Teclado',
  },
  {
    id: 68,
    name: 'Mouse',
  },
  {
    id: 69,
    name: 'Monitor',
  },
  {
    id: 70,
    name: 'Impressora',
  },
  {
    id: 71,
    name: 'Câmera',
  },
  {
    id: 72,
    name: 'Fones de ouvido',
  },
  {
    id: 73,
    name: 'Carregador',
  },
  {
    id: 74,
    name: 'Controle remoto',
  },
  {
    id: 75,
    name: 'Extensão elétrica',
  },
  {
    id: 76,
    name: 'Envelope',
  },
  {
    id: 77,
    name: 'Caixa de papelão',
  },
  {
    id: 78,
    name: 'Jornal',
  },
  {
    id: 79,
    name: 'Revista',
  },
  {
    id: 80,
    name: 'Mapa',
  },
  {
    id: 81,
    name: 'Calendário',
  },
  {
    id: 82,
    name: 'Assadeira',
  },
  {
    id: 83,
    name: 'Espátula',
  },
  {
    id: 84,
    name: 'Ralador',
  },
  {
    id: 85,
    name: 'Peneira',
  },
  {
    id: 86,
    name: 'Abridor de latas',
  },
  {
    id: 87,
    name: 'Taça',
  },
  {
    id: 88,
    name: 'Jarra',
  },
  {
    id: 89,
    name: 'Chaleira',
  },
  {
    id: 90,
    name: 'Forma de bolo',
  },
  {
    id: 91,
    name: 'Saleiro',
  },
  {
    id: 92,
    name: 'Pimenteiro',
  },
  {
    id: 93,
    name: 'Guardanapo',
  },
  {
    id: 94,
    name: 'Pote',
  },
  {
    id: 95,
    name: 'Cortina',
  },
  {
    id: 96,
    name: 'Tapete',
  },
  {
    id: 97,
    name: 'Almofada',
  },
  {
    id: 98,
    name: 'Quadro',
  },
  {
    id: 99,
    name: 'Vaso sanitário',
  },
  {
    id: 100,
    name: 'Escorredor de pratos',
  },
])
