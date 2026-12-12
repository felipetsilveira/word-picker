<script setup lang="ts">
import { ref } from 'vue'
import { items } from './objects-list'
import { actions, characters } from './scenes-list'
import paperBackground from './assets/paper.png'

type Item = (typeof items.value)[number]

const selectedItem = ref<Item | null>(null)
const selectedScene = ref<string | null>(null)
const sceneMode = ref(false)
const selectionKey = ref(0)

function pickItem() {
  selectionKey.value++

  if (sceneMode.value) {
    if (!characters.value.length || !actions.value.length) return

    const characterIndex = Math.floor(Math.random() * characters.value.length)
    const actionIndex = Math.floor(Math.random() * actions.value.length)
    const character = characters.value[characterIndex]
    const action = actions.value[actionIndex]

    selectedScene.value = character && action ? `${character.name} ${action.name}` : null
    selectedItem.value = null
    return
  }

  if (!items.value.length) return

  let randomIndex = Math.floor(Math.random() * items.value.length)

  if (items.value.length > 1 && selectedItem.value) {
    while (items.value[randomIndex]?.id === selectedItem.value.id) {
      randomIndex = Math.floor(Math.random() * items.value.length)
    }
  }

  selectedItem.value = items.value[randomIndex] ?? null
  selectedScene.value = null
}

function toggleMode() {
  selectedItem.value = null
  selectedScene.value = null
}
</script>

<template>
  <main :style="{ backgroundImage: `url(${paperBackground})` }">
    <div class="picker">
      <div class="heading">
        <span class="eyebrow">Desafio de desenho</span>
        <h1>O que vou desenhar?</h1>
        <p>Deixe o sorteio escolher seu próximo desenho.</p>
      </div>

      <label class="mode-switch">
        <input v-model="sceneMode" type="checkbox" @change="toggleMode" />
        <span class="switch-track" aria-hidden="true">
          <span class="switch-thumb"></span>
        </span>
        <span>Modo cena</span>
      </label>

      <section
        class="result"
        :class="{ 'has-result': selectedItem || selectedScene }"
        aria-live="polite"
      >
        <template v-if="selectedItem">
          <span class="result-label">Sua sugestão é</span>
          <h2 :key="selectionKey">{{ selectedItem.name }}</h2>
        </template>
        <template v-else-if="selectedScene">
          <span class="result-label">Sua cena é</span>
          <h2 :key="selectionKey">{{ selectedScene }}</h2>
        </template>
        <template v-else>
          <span class="pencil-icon" aria-hidden="true">✎</span>
          <p>
            {{ sceneMode ? 'Sorteie uma cena para começar' : 'Sorteie uma ideia para começar' }}
          </p>
        </template>
      </section>

      <button type="button" @click="pickItem">
        <span aria-hidden="true">✦</span>
        {{ selectedItem || selectedScene ? 'Sortear outro' : 'Quero uma sugestão' }}
      </button>

      <span class="item-count">
        {{
          sceneMode
            ? `${characters.length} personagens + ${actions.length} ações`
            : `${items.length} objetos disponíveis`
        }}
      </span>
    </div>
  </main>
</template>

<style scoped>
main {
  --ink: #2f4057;
  --blue: #5e7895;
  --coral: #d96d52;

  width: min(800px, calc(100% - 32px));
  min-height: 720px;
  margin: 24px auto;
  padding: 154px 70px 56px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  color: var(--ink);
  font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
}

.picker {
  display: flex;
  width: min(560px, 100%);
  margin: 0 auto;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.heading {
  margin-bottom: 20px;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  color: var(--coral);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

h1 {
  color: var(--ink);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2.35rem, 7vw, 3.75rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}

.heading p {
  margin-top: 14px;
  color: #718096;
  font-size: 1rem;
}

.mode-switch {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  color: var(--ink);
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 800;
}

.mode-switch input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.switch-track {
  width: 46px;
  height: 26px;
  padding: 3px;
  border-radius: 999px;
  background: #b9c4cf;
  transition: background 180ms ease;
}

.switch-thumb {
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 2px 6px rgba(47, 64, 87, 0.22);
  transition: transform 180ms ease;
}

.mode-switch input:checked + .switch-track {
  background: var(--coral);
}

.mode-switch input:checked + .switch-track .switch-thumb {
  transform: translateX(20px);
}

.mode-switch input:focus-visible + .switch-track {
  outline: 3px solid rgba(94, 120, 149, 0.35);
  outline-offset: 3px;
}

.result {
  display: grid;
  width: 100%;
  min-height: 146px;
  place-content: center;
  margin: 0 0 24px;
  padding: 26px 32px;
  border: 1px solid rgba(93, 117, 141, 0.14);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.76);
  box-shadow: 0 12px 30px rgba(73, 90, 110, 0.1);
  backdrop-filter: blur(4px);
  transition: 180ms ease;
}

.result.has-result {
  border-color: rgba(217, 109, 82, 0.24);
  box-shadow: 0 14px 32px rgba(217, 109, 82, 0.12);
}

.result-label {
  margin-bottom: 6px;
  color: var(--coral);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.result h2 {
  margin: 0;
  color: var(--ink);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2rem, 8vw, 3.2rem);
  line-height: 1.1;
  animation: reveal 420ms cubic-bezier(0.2, 0.75, 0.25, 1);
}

.result p {
  margin: 6px 0 0;
  color: #7c8897;
}

.pencil-icon {
  color: var(--blue);
  font-size: 2.2rem;
  line-height: 1;
}

button {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0;
  padding: 14px 26px;
  border: 0;
  border-radius: 999px;
  background: var(--coral);
  box-shadow: 0 9px 18px rgba(217, 109, 82, 0.24);
  color: white;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 800;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
}

button span {
  font-size: 0.9rem;
}

button:hover {
  background: #c85e45;
  box-shadow: 0 12px 24px rgba(217, 109, 82, 0.32);
  transform: translateY(-2px);
}

button:active {
  transform: translateY(0) scale(0.98);
}

button:focus-visible {
  outline: 3px solid rgba(94, 120, 149, 0.35);
  outline-offset: 4px;
}

.item-count {
  margin-top: 16px;
  color: #98a2ae;
  font-size: 0.78rem;
}

@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 600px) {
  main {
    width: 100%;
    min-height: 620px;
    margin: 0;
    padding: 122px 28px 36px;
    background-position: center top;
  }

  .heading {
    margin-bottom: 16px;
  }

  .heading p {
    font-size: 0.9rem;
  }

  .result {
    min-height: 130px;
    padding: 22px 18px;
  }

  button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
</style>
