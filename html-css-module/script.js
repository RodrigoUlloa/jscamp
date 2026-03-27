// otras formas de añadir eventos click a un elemento
// recuperar solo el primer boton que encuentre
// const boton = document.querySelector('.button-apply-job')
// console.log(boton) // null si no lo encuentra

// if (boton !== null) {
//   boton.addEventListener('click', function() {
//     boton.textContent = '¡Aplicado!'
//     boton.classList.add('is-applied')
//     boton.disabled = true
//   })
// }

//const botones = document.querySelectorAll('.button-apply-job')
// devuelve un NodeList (array-like) con todos los botones que encuentre
// o una lista vacia [] si no encuentra ninguno

// botones.forEach(boton => {
//   boton.addEventListener('click', function() {
//     boton.textContent = '¡Aplicado!'
//     boton.classList.add('is-applied')
//     boton.disabled = true
//   })
// })

// ejemplos evnetos
// const searchInput = document.querySelector('#empleos-search-input')

// searchInput.addEventListener('input', function() {
//   console.log(searchValue)
// })

// searchInput.addEventListener('blur', function() {
//   console.log('Se dispara cuando el cmapo pierde el foco')
// })

// const searchForm = document.querySelector('#empleos-search-form')

// searchForm.addEventListener('submit', function(event) {
//   event.preventDefault()
//   se ejecuta todo el codigo que coloque aqui
//   console.log('submit')
// })

// document.addEventListener('keydown', function(event){
//   console.log("Teclado presionado", event.key)
//   console.log("¿Está pulsada la tecla shift", event.shiftKey)
//   console.log("¿Está pulsada la tecla ctrl", event.ctrlKey)
//   console.log("¿Está pulsada la tecla alt", event.altKey)
// })


const jobsListingSection = document.querySelector('.jobs-listings')

jobsListingSection.addEventListener('click', function(event) {
  const element = event.target

  if (element.classList.contains('button-apply-job')) {
    element.textContent = '¡Aplicado!'
    element.classList.add('is-applied')
    element.disabled = true
  }
})

const filter = document.querySelector('#filter-location')
const mensaje = document.querySelector('#filter-selected-value')
const jobs = document.querySelectorAll('.job-listing-card')

filter.addEventListener('change', function() {
  const selectedValue = filter.value

  if(selectedValue){
    mensaje.textContent = `Has filtrado por ${selectedValue}`
  } else {
    mensaje.textContent = ''
  }

  jobs.forEach(job => {
    const modalidad = job.getAttribute('data-modalidad')
    const isShow = selectedValue === '' || selectedValue === modalidad
    job.classList.toggle('is-hidden', !isShow)
  })
})

