const nav = document.querySelector('nav')
if (nav) {
  const menu = document.querySelector('.toggle')
  function setMenu(open) {
    menu.setAttribute('aria-expanded', open)
    nav.classList.toggle('open', open)
  }
  menu.onclick = () => setMenu(!nav.classList.contains('open'))
  document.addEventListener('click', e => {
    if (!e.target.closest('.toggle')) setMenu(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false)
  })
  const links = [...nav.children]
  function highlight() {
    const active = [...links].reverse().find(link => document.querySelector(link.hash).getBoundingClientRect().top <= 110)
    const atContact = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    links.forEach(link => {
      if (link === active && !atContact) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }
  highlight()
  window.addEventListener('scroll', highlight, {passive:true})
  const cards = document.querySelectorAll('.card')
  const filters = document.querySelectorAll('.filters button')
  filters.forEach(filter => {
    filter.onclick = () => {
      filters.forEach(btn => btn.setAttribute('aria-pressed', btn === filter))
      cards.forEach(card => {
        card.hidden = filter !== filters[0] && filter.textContent !== card.dataset.category
      })
    }
  })
  cards.forEach(card => {
    const dialog = document.getElementById(card.getAttribute('aria-controls'))
    card.onclick = () => dialog.showModal()
    dialog.onclick = e => {
      if (e.target.closest('button,a') || (e.target === dialog && !dialog.matches(':hover'))) dialog.close()
    }
  })
}
