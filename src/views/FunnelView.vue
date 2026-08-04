<script setup lang="ts">
import { ref, onMounted, defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'

const RegistrationModal = defineAsyncComponent(
  () => import('@/components/RegistrationModal.vue'),
)

const router = useRouter()
const isModalOpen = ref(false)

const openModal = () => {
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

onMounted(() => {
  sessionStorage.setItem('alu_page_entry', String(Date.now()))

  // Clean up any other bg
  document.body.style.backgroundColor = '#000000'
})
</script>

<template>
  <main class="funnel">
    <div class="funnel__container">
      <!-- HEADER -->
      <header class="funnel__header">
        <div class="funnel__logo-wrap">
          <img
            src="https://res.cloudinary.com/ztkfkpit/image/upload/f_auto,q_auto:best/v1785343817/logo_lzyrki.png"
            alt="DISFAMOSA"
            class="funnel__logo-img"
            width="200"
            height="48"
            fetchpriority="high"
            decoding="async"
          />
        </div>
      </header>

      <!-- HERO -->
      <section class="funnel__hero">
        <h1 class="funnel__headline">
          ¿Cansado de la improvisación en tu obra? Descubre por qué el verdadero lujo está en la
          <span class="funnel__headline-accent">precisión milimétrica</span>
        </h1>

        <p class="funnel__hero-sub">
          Si estás construyendo o remodelando la casa de tus sueños, o si eres un arquitecto cansado
          de que los proveedores arruinen tus proyectos, descubre cómo desterrar la improvisación
          para siempre.
        </p>

        <div class="funnel__content-grid">
          <div class="funnel__vsl-column">
            <!-- VSL Falso (Abre modal) -->
            <div class="funnel__vsl-wrap" @click="openModal">
              <div class="funnel__vsl-overlay">
                <button class="funnel__play-btn" aria-label="Reproducir video">
                  <i class="fa-solid fa-play"></i>
                </button>
                <span class="funnel__vsl-msg">Haz clic para descubrir nuestro método</span>
              </div>
              <img
                src="https://fast.wistia.com/embed/medias/w9zd3erj5r/swatch"
                class="funnel__vsl-thumb"
                alt="Video de entrenamiento"
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
              />
            </div>

            <button class="funnel__cta" @click="openModal">
              <i class="fa-solid fa-video"></i>
              VER VIDEO DEL MÉTODO
            </button>
            <p class="funnel__guarantee">
              <i class="fa-solid fa-lock"></i> 100% gratuito · Sin compromiso · Cupos limitados
            </p>
          </div>

          <div class="funnel__bullets-column">
            <div class="funnel__bullets-box">
              <p class="funnel__bullets-title">Arquitectura Modular de Alta Fidelidad:</p>
              <ul class="funnel__bullets">
                <li>
                  <i class="fa-solid fa-circle-check"></i>
                  <strong>Auditoría Técnica Espacial:</strong> Levantamiento milimétrico cruzado con
                  planos eléctricos y sanitarios para optimizar hasta un 30% el espacio.
                </li>
                <li>
                  <i class="fa-solid fa-circle-check"></i>
                  <strong>Ingeniería de Materiales:</strong> Selección técnica para cada zona,
                  cantos sellados a máquina y herrajes de alta durabilidad.
                </li>
                <li>
                  <i class="fa-solid fa-circle-check"></i>
                  <strong>Ejecución Confiable:</strong> Coordinación directa con directores de obra
                  para encajar a la perfección con pintura, pisos y acabados.
                </li>
                <li>
                  <i class="fa-solid fa-circle-check"></i> <strong>Cero Improvisación:</strong> Lo
                  que se dibuja en el plano es exactamente lo que se instala, sin excusas ni
                  retrasos.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- STATS SECTION -->
      <section class="funnel__stats">
        <p class="funnel__stats-eyebrow">RESPALDO DE EXCELENCIA</p>
        <div class="funnel__stats-grid">
          <div class="funnel__stats-card">
            <div class="funnel__stats-icon"><i class="fa-solid fa-calendar-check"></i></div>
            <h3 class="funnel__stats-number">30</h3>
            <p class="funnel__stats-text">
              años de trayectoria familiar en el mercado de mobiliario modular
            </p>
          </div>
          <div class="funnel__stats-card">
            <div class="funnel__stats-icon"><i class="fa-solid fa-ruler-combined"></i></div>
            <h3 class="funnel__stats-number">100%</h3>
            <p class="funnel__stats-text">
              de precisión garantizada entre el plano técnico y la instalación real
            </p>
          </div>
          <div class="funnel__stats-card">
            <div class="funnel__stats-icon"><i class="fa-solid fa-shield-halved"></i></div>
            <h3 class="funnel__stats-number">0</h3>
            <p class="funnel__stats-text">
              excusas: reducimos a cero los errores de montaje entregando en plazos exactos
            </p>
          </div>
        </div>
      </section>

      <!-- AUTHORITY SECTION -->
      <section class="funnel__authority" aria-labelledby="authority-heading">
        <div class="funnel__authority-inner">
          <div class="funnel__authority-photo-wrap">
            <div class="funnel__authority-avatar" aria-hidden="true">
              <i class="fa-solid fa-user-tie"></i>
            </div>
          </div>
          <div class="funnel__authority-content">
            <p class="funnel__authority-eyebrow">Director de Proyectos</p>
            <h2 id="authority-heading" class="funnel__authority-name">Manuel Mantilla Plaza</h2>
            <p class="funnel__authority-role">Especialista en Arquitectura Modular — DISFAMOSA</p>
            <p class="funnel__authority-bio">
              "Mi familia y yo llevamos 30 años de trayectoria. El verdadero problema que sufren
              propietarios y arquitectos no es la falta de materiales; es la alarmante falta de
              responsabilidad. Decidimos estructurar nuestra experiencia en una metodología
              estricta: Arquitectura Modular. Un modelo diseñado para blindar tu inversión y
              garantizar que lo que se dibuja sea lo que se instala."
            </p>
          </div>
        </div>
      </section>

      <!-- FINAL CTA -->
      <section class="funnel__final-cta">
        <div class="funnel__logo-wrap funnel__logo-wrap--large">
          <img
            src="https://res.cloudinary.com/ztkfkpit/image/upload/f_auto,q_auto:best/v1785343817/logo_lzyrki.png"
            alt="DISFAMOSA"
            class="funnel__logo-img funnel__logo-img--large"
            width="300"
            height="72"
            loading="lazy"
            decoding="async"
          />
        </div>
        <h2 class="funnel__final-title">
          ¿Listo para desterrar la<br />
          <span class="funnel__final-accent">improvisación de tu obra?</span>
        </h2>
        <p class="funnel__final-sub">
          Accede al video y descubre cómo protegemos tu inversión con ejecución limpia, milimétrica
          y perfecta.<br /><br />
        </p>
        <button class="funnel__cta funnel__cta--pulse" @click="openModal">
          <i class="fa-solid fa-video"></i>
          ¡QUIERO VER EL VIDEO!
        </button>
        <p class="funnel__guarantee">
          <i class="fa-solid fa-lock"></i> 100% gratuito · Sin compromiso
        </p>
      </section>
    </div>

    <!-- Registration Modal -->
    <RegistrationModal :open="isModalOpen" @close="closeModal" />

    <footer class="funnel__footer">
      <nav class="funnel__footer-links" aria-label="Legal">
        <RouterLink to="/politicas-privacidad">Política de Privacidad</RouterLink>
        <RouterLink to="/aviso-legal">Aviso Legal</RouterLink>
      </nav>
      <p class="funnel__footer-copy">
        © {{ new Date().getFullYear() }} DISFAMOSA. Todos los derechos reservados.
      </p>
      <p class="funnel__footer-dev">
        Hecho por
        <a href="https://github.com/MrKanx" target="_blank" rel="noopener noreferrer">Kankox</a>
      </p>
    </footer>
  </main>
</template>

<style lang="scss" scoped>
@use '@/styles/colorVariables.module.scss' as colors;
@use '@/styles/fonts.modules.scss' as fonts;

.funnel {
  min-height: 100vh;
  background-color: #000000;
  color: #ffffff;
  font-family: fonts.$font-secondary;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.funnel__container {
  width: 100%;
  max-width: 1000px;
  padding: 0 20px;
  flex: 1;
}

.funnel__header {
  display: flex;
  justify-content: center;
  padding: 2rem 0 1rem;
  min-height: 80px;
}

.funnel__logo-img {
  height: 48px;
  width: auto;
  aspect-ratio: 200 / 48;
  object-fit: contain;

  &--large {
    height: 72px;
    aspect-ratio: 300 / 72;
  }
}

.funnel__hero {
  text-align: center;
  margin-top: 1rem;
}

.funnel__headline {
  font-family: fonts.$font-principal;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.1;
  color: #ffffff;
  margin-bottom: 1rem;
  letter-spacing: -1px;
}

.funnel__headline-accent {
  color: colors.$DIS-GOLD;
}

.funnel__hero-sub {
  font-size: 1.1rem;
  color: #a0aec0;
  max-width: 700px;
  margin: 0 auto 2.5rem;
  line-height: 1.5;
}

.funnel__content-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2rem;
  align-items: start;
  text-align: left;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
}

.funnel__vsl-column {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.funnel__vsl-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background: #111;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 25px 50px rgba(colors.$DIS-GOLD, 0.15);

    .funnel__play-btn {
      transform: scale(1.1);
      background: colors.$DIS-GOLD;
      color: #000;
    }
  }
}

.funnel__vsl-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.5;
}

.funnel__vsl-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.funnel__play-btn {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(4px);
  border: 2px solid colors.$DIS-GOLD;
  color: colors.$DIS-GOLD;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 1rem;
}

.funnel__vsl-msg {
  font-family: fonts.$font-interface;
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
  letter-spacing: 1px;
  text-transform: uppercase;
  background: rgba(0, 0, 0, 0.6);
  padding: 4px 12px;
  border-radius: 20px;
}

.funnel__cta {
  margin-top: 2rem;
  width: 100%;
  background: colors.$DIS-GOLD;
  color: #000000;
  font-family: fonts.$font-accent;
  font-size: 1.1rem;
  font-weight: 800;
  text-transform: uppercase;
  padding: 18px 30px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  box-shadow: 0 10px 20px rgba(colors.$DIS-GOLD, 0.2);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    background-color 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 30px rgba(colors.$DIS-GOLD, 0.4);
    background-color: #ffd25b;
  }
}

.funnel__cta--pulse {
  background: linear-gradient(90deg, #d49a1e 0%, #ffd25b 100%);
  margin-top: 2.5rem;
  max-width: 450px;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 0 25px rgba(colors.$DIS-GOLD, 0.4);
  animation: pulse 2s infinite;

  &:hover {
    animation: none;
    box-shadow: 0 0 35px rgba(colors.$DIS-GOLD, 0.6);
    background: linear-gradient(90deg, #ffd25b 0%, #ffe082 100%);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 0 15px rgba(colors.$DIS-GOLD, 0.3);
  }
  50% {
    transform: scale(1.02);
    box-shadow: 0 0 35px rgba(colors.$DIS-GOLD, 0.5);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 15px rgba(colors.$DIS-GOLD, 0.3);
  }
}

.funnel__guarantee {
  margin-top: 1rem;
  font-size: 0.75rem;
  color: #718096;
  font-family: fonts.$font-interface;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  i {
    color: colors.$DIS-GOLD;
  }
}

.funnel__bullets-box {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 2rem;
  height: 100%;
}

.funnel__bullets-title {
  font-family: fonts.$font-interface;
  font-size: 0.9rem;
  font-weight: 600;
  color: #cbd5e0;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin: 0 0 1.5rem;
}

.funnel__bullets {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  li {
    font-size: 1.05rem;
    line-height: 1.4;
    color: #e2e8f0;
    display: flex;
    align-items: flex-start;
    gap: 12px;

    i {
      color: colors.$DIS-GOLD;
      font-size: 1.2rem;
      margin-top: 3px;
      flex-shrink: 0;
    }
  }
}

/* STATS */
.funnel__stats {
  margin-top: 6rem;
  padding: 3rem 0;
  border-top: 1px solid #222;
  border-bottom: 1px solid #222;
}

.funnel__stats-eyebrow {
  text-align: center;
  font-family: fonts.$font-interface;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: colors.$DIS-GOLD;
  text-transform: uppercase;
  margin-bottom: 2rem;
}

.funnel__stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.funnel__stats-card {
  background: #111;
  border: 1px solid #222;
  border-radius: 16px;
  padding: 2rem 1.5rem;
  text-align: center;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(colors.$DIS-GOLD, 0.3);
  }
}

.funnel__stats-icon {
  width: 50px;
  height: 50px;
  margin: 0 auto 1rem;
  background: rgba(colors.$DIS-GOLD, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;

  i {
    font-size: 1.5rem;
    color: colors.$DIS-GOLD;
  }
}

.funnel__stats-number {
  font-family: fonts.$font-principal;
  font-size: 2.5rem;
  font-weight: 900;
  color: #fff;
  margin: 0 0 0.5rem;
}

.funnel__stats-text {
  font-size: 0.95rem;
  color: #a0aec0;
  margin: 0;
  line-height: 1.5;
}

/* AUTHORITY */
.funnel__authority {
  margin-top: 5rem;
  padding: 2.5rem;
  background: #0a0a0a;
  border: 1px solid #222222;
  border-radius: 20px;
}

.funnel__authority-inner {
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 650px) {
    flex-direction: column;
    text-align: center;
  }
}

.funnel__authority-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 3px solid #333;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  background: #111;
  display: flex;
  align-items: center;
  justify-content: center;

  i {
    color: colors.$DIS-GOLD;
    font-size: 2.5rem;
  }
}

.funnel__authority-eyebrow {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  color: colors.$DIS-GOLD;
  letter-spacing: 0.05em;
  margin: 0 0 0.4rem;
}

.funnel__authority-name {
  @include fonts.heading-font(800);
  font-size: 1.8rem;
  color: #ffffff;
  margin: 0 0 0.25rem;
}

.funnel__authority-role {
  font-size: 0.9rem;
  color: #cccccc;
  margin: 0 0 1rem;
}

.funnel__authority-bio {
  font-size: 0.95rem;
  color: #a0aec0;
  line-height: 1.6;
  margin: 0;

  strong {
    color: #ffffff;
  }
}

/* FINAL CTA */
.funnel__final-cta {
  margin-top: 6rem;
  margin-bottom: 4rem;
  text-align: center;
  padding: 4rem 2rem;
  background: radial-gradient(circle at center, rgba(colors.$DIS-GOLD, 0.05) 0%, transparent 60%);
}

.funnel__logo-wrap--large {
  margin-bottom: 1.5rem;
}

.funnel__final-title {
  font-family: fonts.$font-principal;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 1.5rem;
  line-height: 1.1;
}

.funnel__final-accent {
  color: colors.$DIS-GOLD;
}

.funnel__final-sub {
  font-size: 1.1rem;
  color: #a0aec0;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* FOOTER */
.funnel__footer {
  width: 100%;
  padding: 2rem;
  border-top: 1px solid #222;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  background: #000;
}

.funnel__footer-links {
  display: flex;
  gap: 1.5rem;

  a {
    font-size: 0.8rem;
    color: #a0aec0;
    text-decoration: none;

    &:hover {
      color: colors.$DIS-GOLD;
    }
  }
}

.funnel__footer-copy {
  font-size: 0.75rem;
  color: #718096;
  margin: 0;
}

.funnel__footer-dev {
  font-size: 0.75rem;
  color: #4a5568;
  margin: 0;

  a {
    color: #718096;
    text-decoration: none;
    font-weight: bold;

    &:hover {
      color: colors.$DIS-GOLD;
    }
  }
}
</style>
