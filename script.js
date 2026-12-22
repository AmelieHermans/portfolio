document.body.classList.remove('no-js');
document.querySelectorAll('.project-row').forEach(row => {
  const button = row.querySelector('.project-button');
  button.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = button.href;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    event.preventDefault();
    if (row.classList.contains('ticket-tearing')) return;
    row.classList.add('ticket-tearing');
    button.classList.add('tearing');
    setTimeout(() => { location.href = destination; }, 750);
  });
});
const clamp=x=>Math.max(0,Math.min(1,x));let ticking=false;function update(){const opening=document.querySelector('.opening');const timeline=document.querySelector('.timeline');const openingTravel=opening.offsetHeight-innerHeight;const op=openingTravel>0?clamp(-opening.getBoundingClientRect().top/openingTravel):0;const tl=clamp((innerHeight*.72-timeline.getBoundingClientRect().top)/timeline.offsetHeight);opening.style.setProperty('--open',op);timeline.style.setProperty('--progress',tl);ticking=false}addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});addEventListener('resize',update);update();
function updateTickets(){document.querySelectorAll('.project-row').forEach(row=>{const box=row.getBoundingClientRect();const distance=Math.max(0,box.top-innerHeight*.65,innerHeight*.15-box.bottom);row.style.setProperty('--ticket-offset',clamp(distance/(innerHeight*.35)))});}
addEventListener('scroll',updateTickets,{passive:true});addEventListener('resize',updateTickets);updateTickets();


function measureTickets(){document.querySelectorAll('.project-row').forEach(row=>{const b=row.querySelector('.project-button');row.style.setProperty('--ticket-height',row.offsetHeight+'px');row.style.setProperty('--stub-width',b.offsetWidth+'px');row.style.setProperty('--ticket-width',row.offsetWidth+'px');row.style.setProperty('--measured-stub-height',b.offsetHeight+'px')})}addEventListener('resize',measureTickets);measureTickets();




const timelineSection=document.querySelector('#parcours');const timeline=timelineSection.querySelector('.timeline');const timelineItems=[...timeline.querySelectorAll('.timeline-item')];const parcoursSwitch=timelineSection.querySelector('.parcours-switch');function showParcours(choice){timelineItems.forEach((item,index)=>item.hidden=choice==='education'?![0,4].includes(index):[0,4].includes(index));parcoursSwitch.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.parcours===choice)));update()}parcoursSwitch.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>showParcours(button.dataset.parcours)));showParcours('education');


const experienceDetails=[...document.querySelectorAll('#parcours details')];experienceDetails.forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)experienceDetails.forEach(other=>{if(other!==detail)other.open=false})}));

const menuToggle=document.querySelector('.menu-toggle');const mainNav=document.querySelector('#main-nav');function setMenu(open){menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Sluit menu':'Open menu');mainNav.classList.toggle('is-open',open)}menuToggle.addEventListener('click',()=>setMenu(menuToggle.getAttribute('aria-expanded')!=='true'));mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){setMenu(false);menuToggle.focus()}});matchMedia('(width >= 48rem)').addEventListener('change',event=>{if(event.matches)setMenu(false)});
