const slides = document.querySelectorAll('.slide')
let active = 0
document.querySelectorAll('.arrows button').forEach((button,i)=>{
  button.onclick=()=>{
    slides[active].hidden=true
    active=(active+(i?1:-1)+slides.length)%slides.length
    slides[active].hidden=false
  }
})
const form = document.querySelector('#buscador')
const tabs = document.querySelectorAll('.tabs button')
const cards = document.querySelectorAll('.card')
const reset = document.querySelector('#reset')
function filter() {
  const {op,zona,dorm} = Object.fromEntries(new FormData(form))
  let count=0
  cards.forEach(card=>{
    const data=card.dataset
    card.hidden=Boolean((op && op!==data.op)||(zona && zona!==data.zona)||Number(dorm)>Number(data.dorm))
    if(!card.hidden) count++
  })
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(op?tab.textContent===op:i===0)))
  document.querySelector('#empty').hidden=count>0
  reset.hidden=!op&&!zona&&dorm==='0'
}
form.onsubmit=e=>{
  e.preventDefault()
  filter()
  document.querySelector('#propiedades').scrollIntoView()
}
tabs.forEach((tab,i)=>tab.onclick=()=>{
  if(!i) form.reset()
  form.elements.op.value=i?tab.textContent:''
  filter()
})
reset.onclick=()=>{form.reset();filter()}
window.addEventListener('pageshow',filter)
document.querySelector('header details').addEventListener('click',e=>{
  if(e.target.closest('a')) e.currentTarget.open=false
})
