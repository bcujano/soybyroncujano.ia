// El scroll vertical (normal) desplaza el riel en horizontal. Las flechas y el enfoque con teclado también.
const pista = document.querySelector('.pista'), riel = document.querySelector('.riel'), vista = document.querySelector('.vista')
const paneles = [...riel.children], puntos = [...document.querySelectorAll('.puntos a')]
function mover() {
  const max = pista.offsetHeight - vista.offsetHeight
  const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
  riel.style.transform = `translate3d(${-p * (riel.scrollWidth - vista.clientWidth)}px,0,0)`
  const k = Math.round(p * (paneles.length - 1))
  puntos.forEach((d, i) => d.classList.toggle('on', i === k))
}
addEventListener('scroll', mover, { passive: true })
addEventListener('resize', mover)
riel.addEventListener('focusin', (e) => {
  vista.scrollLeft = 0
  const i = paneles.indexOf(e.target.closest('.panel'))
  if (e.target.matches(':focus-visible')) scrollTo(0, (pista.offsetHeight - vista.offsetHeight) * i / (paneles.length - 1))
})
mover()
