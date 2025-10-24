let darkModeBtn = document.querySelector('.darkModeBtn')
let body = document.querySelector('body')
let heading = document.querySelector('section h2')

darkModeBtn.addEventListener('click', ()=>{
   body.classList.toggle('dark')


   if(body.classList.contains('dark')){
      heading.innerHTML = "Dark Mode"
   }else{
      heading.innerHTML = "Light Mode"
   }
})



let cursor = document.querySelector('.cursor')
let cursorSm = document.querySelector('.cursorSm')

window.addEventListener('mousemove', (e)=>{
   let top = e.clientY
   let left = e.clientX
   cursor.style.top = top+'px';
   cursor.style.left = left+'px';
   cursorSm.style.top = top+'px';
   cursorSm.style.left = left+'px';
})