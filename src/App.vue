<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const isLocalhost = ref(false)
onMounted(() => {
  isLocalhost.value =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
})

const devRoutes = [
  { path: '/', label: 'Funnel (/)' },
  { path: '/ver-video', label: 'Video (/ver-video)' },
  { path: '/agendar', label: 'Agendar (/agendar)' },
  { path: '/cita-confirmada', label: 'Confirmada (/cita-confirmada)' },
  { path: '/sin-espacio', label: 'Sin Espacio (/sin-espacio)' },
  { path: '/politicas-privacidad', label: 'Privacidad' },
  { path: '/aviso-legal', label: 'Aviso Legal' },
]
</script>

<template>
  <RouterView />

  <!-- Localhost Navigation Bar -->
  <div v-if="isLocalhost" class="dev-nav" role="navigation" aria-label="Dev Navigation">
    <span class="dev-nav__title">⚡ DEV NAV:</span>
    <button
      v-for="r in devRoutes"
      :key="r.path"
      class="dev-nav__btn"
      :class="{ 'dev-nav__btn--active': route.path === r.path }"
      @click="router.push(r.path)"
    >
      {{ r.label }}
    </button>
  </div>
</template>

<style lang="scss">
.dev-nav {
  position: fixed;
  bottom: 12px;
  right: 12px;
  z-index: 999999;
  background: rgba(18, 18, 20, 0.92);
  border: 1px solid #ffcc00;
  backdrop-filter: blur(8px);
  padding: 6px 12px;
  border-radius: 30px;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  font-size: 11px;
  color: #ffffff;
  max-width: 95vw;
  overflow-x: auto;

  &__title {
    font-weight: bold;
    color: #ffcc00;
    margin-right: 2px;
    white-space: nowrap;
  }

  &__btn {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #eeeeee;
    padding: 3px 9px;
    border-radius: 16px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s ease;

    &:hover {
      background: #ffcc00;
      color: #000000;
      border-color: #ffcc00;
    }

    &--active {
      background: #ffcc00;
      color: #000000;
      border-color: #ffcc00;
    }
  }
}
</style>
