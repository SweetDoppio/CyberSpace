document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.getElementById('base-header-container') as HTMLElement; //type-casting as formELemet
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scroll-state');
    } else {
      navbar.classList.remove('scroll-state');
    }
  })});


setTimeout(() =>{
  const flashMessage = document.querySelector<HTMLElement>('.warning_message_container');
  if (flashMessage){
    flashMessage.style.display = 'none'};
}, 4000)