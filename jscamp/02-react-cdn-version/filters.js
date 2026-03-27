const filter = document.querySelector('#filter-location')
const mensaje = document.querySelector('#filter-selected-value')

filter.addEventListener('change', function() {
  const jobs = document.querySelectorAll('.job-listing-card')
  const selectedValue = filter.value

  if(selectedValue){
    mensaje.textContent = `Has filtrado por ${selectedValue}`
  } else {
    mensaje.textContent = ''
  }

  jobs.forEach(job => {
    const modalidad = job.getAttribute('data-modalidad')
    const isShow = selectedValue === '' || selectedValue === modalidad
    job.classList.toggle('is-hidden', isShow === false)
  })
})