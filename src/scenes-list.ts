import { ref } from 'vue'

type Item = {
  id: number
  name: string
}

export const characters = ref<Item[]>([
  {
    id: 1,
    name: 'Homem',
  },
  {
    id: 2,
    name: 'Mulher',
  },
  {
    id: 3,
    name: 'Criança',
  },
  {
    id: 4,
    name: 'Idoso',
  },
  {
    id: 5,
    name: 'Cachorro',
  },
  {
    id: 6,
    name: 'Gato',
  },
  {
    id: 7,
    name: 'Pássaro',
  },
  {
    id: 8,
    name: 'Peixe',
  },
  {
    id: 9,
    name: 'Coelho',
  },
  {
    id: 10,
    name: 'Hamster',
  },
  {
    id: 11,
    name: 'Tartaruga',
  },
  {
    id: 12,
    name: 'Cavalo',
  },
  {
    id: 13,
    name: 'Vaca',
  },
  {
    id: 14,
    name: 'Porco',
  },
  {
    id: 15,
    name: 'Ovelha',
  },
  {
    id: 16,
    name: 'Galinha',
  },
  {
    id: 17,
    name: 'Pato',
  },
  {
    id: 18,
    name: 'Galo',
  },
  {
    id: 19,
    name: 'Elefante',
  },
  {
    id: 20,
    name: 'Policial',
  },
  {
    id: 21,
    name: 'Médico',
  },
  {
    id: 22,
    name: 'Professor',
  },
  {
    id: 23,
    name: 'Engenheiro',
  },
  {
    id: 24,
    name: 'Advogado',
  },
  {
    id: 25,
    name: 'Cientista',
  },
])

export const actions = ref<Item[]>([
  {
    id: 1,
    name: 'correndo',
  },
  {
    id: 2,
    name: 'pulando',
  },
  {
    id: 3,
    name: 'nadando',
  },
  {
    id: 4,
    name: 'voando',
  },
  {
    id: 5,
    name: 'dormindo',
  },
  {
    id: 6,
    name: 'comendo',
  },
  {
    id: 7,
    name: 'bebendo',
  },
  {
    id: 8,
    name: 'falando',
  },
  {
    id: 9,
    name: 'escrevendo',
  },
  {
    id: 10,
    name: 'lendo',
  },
])
