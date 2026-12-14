// Guardamos los elementos clave del HTML para manipularlos desde JS
// We save key HTML elements to control them from JS
const carousel = document.getElementById('carousel')
const carouselContainer = document.querySelector('.carousel-container')
const prevBtn = document.getElementById('prevBtn')
const nextBtn = document.getElementById('nextBtn')
const indicators = document.getElementById('indicators')

// Índice de la foto actual (empieza en 0, que es la primera)
// Index of the current slide (starts at 0, the first one)
let currentIndex = 0
const items = document.querySelectorAll('.carousel-item')
const totalItems = items.length

// Guarda el temporizador del avance automático (cada 4 segundos)
// Stores the timer for automatic sliding (every 4 seconds)
let autoPlayInterval = null
const AUTO_PLAY_DELAY = 4000

// Crea un puntito por cada imagen y permite ir a ella al hacer clic
// Creates one dot per slide and lets you jump to it on click
for (let i = 0; i < totalItems; i++) {
  const dot = document.createElement('div')
  dot.classList.add('indicator')
  if (i === 0) dot.classList.add('active')
  dot.addEventListener('click', () => {
    goToSlide(i)
    restartAutoPlay() // Reinicia el conteo para que no cambie de golpe tras tu clic / Resets timer after manual click
  })
  indicators.appendChild(dot)
}

// Marca qué puntito corresponde a la imagen activa
// Highlights which dot matches the active slide
function updateIndicators() {
  document.querySelectorAll('.indicator').forEach((indicator, index) => {
    indicator.classList.toggle('active', index === currentIndex)
  })
}

// Mueve el carrusel según el número de imagen elegido
// Moves the carousel to the selected slide number
function goToSlide(index) {
  currentIndex = index
  carousel.style.transform = `translateX(-${currentIndex * 100}%)`
  updateIndicators()
}

// Pasa a la siguiente imagen; si está en la última, vuelve a la primera
// Goes to the next slide; wraps back to the first after the last one
function nextSlide() {
  currentIndex = (currentIndex + 1) % totalItems
  goToSlide(currentIndex)
}

// Vuelve a la imagen anterior; si está en la primera, pasa a la última
// Goes to the previous slide; wraps to the last one from the first
function prevSlide() {
  currentIndex = (currentIndex - 1 + totalItems) % totalItems
  goToSlide(currentIndex)
}

// Inicia o reinicia el avance automático de diapositivas
// Starts or restarts automatic slide progression
function startAutoPlay() {
  stopAutoPlay() // Evita crear dos temporizadores al mismo tiempo / Prevents duplicate timers
  autoPlayInterval = setInterval(nextSlide, AUTO_PLAY_DELAY)
}

// Detiene el avance automático
// Stops automatic slide progression
function stopAutoPlay() {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
    autoPlayInterval = null
  }
}

function restartAutoPlay() {
  startAutoPlay()
}

// Detecta los clics en los botones de avanzar y retroceder
// Listens for clicks on the next and previous buttons
nextBtn.addEventListener('click', () => {
  nextSlide()
  restartAutoPlay()
})

prevBtn.addEventListener('click', () => {
  prevSlide()
  restartAutoPlay()
})

// Permite cambiar de imagen con las flechas izquierda y derecha del teclado
// Allows changing slides with the left and right keyboard arrow keys
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    nextSlide()
    restartAutoPlay()
  } else if (event.key === 'ArrowLeft') {
    prevSlide()
    restartAutoPlay()
  }
})

// Pausa al poner el mouse encima y reanuda al quitarlo
// Pauses on mouse hover and resumes when the mouse leaves
if (carouselContainer) {
  carouselContainer.addEventListener('mouseenter', stopAutoPlay)
  carouselContainer.addEventListener('mouseleave', startAutoPlay)
}

// Arranca el carrusel automático al cargar la página
// Starts automatic sliding once the page loads
startAutoPlay()
