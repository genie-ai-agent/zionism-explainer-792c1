// dateline
const d = new Date();
const el = document.getElementById('today');
if(el){
  el.textContent = d.toLocaleDateString(undefined,{weekday:'long', month:'long', day:'numeric', year:'numeric'});
}

// gentle reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
      io.unobserve(e.target);
    }
  });
},{threshold:0.08, rootMargin:'0px 0px -40px 0px'});

document.querySelectorAll('.chapter').forEach(c=>{
  c.style.opacity = 0;
  c.style.transform = 'translateY(14px)';
  c.style.transition = 'opacity .7s ease, transform .7s ease';
  io.observe(c);
});
