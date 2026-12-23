const menu = document.querySelector<HTMLDetailsElement>('header details')
if (menu) {
  document.addEventListener('click', e => {
    const destino = e.target as Element
    if (!menu.contains(destino) || destino.closest('nav a')) menu.open = false
  })
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !menu.open) return
    menu.open = false
    menu.querySelector('summary')?.focus()
  })
}
