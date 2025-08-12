// GSAP entrance + simple interactivity
document.addEventListener('DOMContentLoaded', function(){
  // header logo animation
  gsap.from('.brand img', {duration:1, y:-20, opacity:0, ease:'power3.out'});
  gsap.from('.h-title', {duration:1.2, x:-30, opacity:0, delay:0.2, ease:'power4.out'});
  gsap.from('.h-lead', {duration:1, x:-10, opacity:0, delay:0.4});
  gsap.from('.card', {duration:1, y:20, opacity:0, stagger:0.12, delay:0.6});
  // smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });
});