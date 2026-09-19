<script setup lang="ts">
import { ref } from 'vue'
import { items } from './objects-list'

type Item = (typeof items.value)[number]

const selectedItem = ref<Item | null>(null)

function pickItem() {
  const randomIndex = Math.floor(Math.random() * items.value.length)
  selectedItem.value = items.value[randomIndex] ?? null
}
</script>

<template>
  <main>
    <h1>O que vou desenhar?</h1>

    <button type="button" @click="pickItem">O que vou desenhar?</button>

    <section v-if="selectedItem" aria-live="polite">
      <h2>{{ selectedItem.name }}</h2>
    </section>
  </main>
</template>

<style scoped>
main {
  width: min(800px, 90%);
  margin: 40px auto;
  font-family: Arial, sans-serif;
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
