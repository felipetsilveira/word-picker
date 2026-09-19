<script setup lang="ts">
import { ref } from 'vue'
import { items } from './objects-list'
import paperBackground from './assets/paper.png'

type Item = (typeof items.value)[number]

const selectedItem = ref<Item | null>(null)

function pickItem() {
  const randomIndex = Math.floor(Math.random() * items.value.length)
  selectedItem.value = items.value[randomIndex] ?? null
}
</script>

<template>
  <main :style="{ backgroundImage: `url(${paperBackground})` }">
    <div>
      <h1>O que vou desenhar?</h1>

      <button type="button" @click="pickItem">Quero uma sugestão</button>

      <section v-if="selectedItem" aria-live="polite">
        <h2>{{ selectedItem.name }}</h2>
      </section>
    </div>
  </main>
</template>

<style scoped>
main {
  min-height: 100vh;
  width: min(800px, 90%);
  margin: 0 auto;
  padding: 40px;
  font-family: Arial, sans-serif;
  background-size: cover;
  background-repeat: no-repeat;

  @media (max-width: 600px) {
    background-size: contain;
    width: unset;
  }

  div {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 9rem 0rem 0rem 2rem;

    @media (max-width: 600px) {
      margin: unset;
    }
  }

  section {
    background: white;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease-in-out;
    transform: translateY(0);
  }
}

ul {
  display: grid;
  gap: 16px;
  padding: 0;
  list-style: none;
}

p {
  font-size: 1.25rem;
}

li {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

h1 {
  text-align: center;
}

h2 {
  margin: 0 0 8px;
}

button {
  margin: 16px 0;
  padding: 12px 20px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
  font-size: 1rem;
}

section {
  margin: 16px 0 32px;
  padding: 24px;
  border: 2px solid #42b883;
  border-radius: 8px;
}
</style>
