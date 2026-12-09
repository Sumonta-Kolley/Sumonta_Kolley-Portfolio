/* init */
renderP();renderC();bindCards();icon();setNode();sz();
document.querySelectorAll('.ph img').forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add('ok')});
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
 gsap.utils.toArray('.rv').forEach(el=>gsap.from(el,{opacity:0,y:36,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
}
