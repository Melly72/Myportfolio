'use strict';
const header=document.querySelector('.site-header');
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
const navLinks=[...document.querySelectorAll('.main-nav a')];

window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>20));
menuToggle.addEventListener('click',()=>{
  const isOpen=menuToggle.classList.toggle('open');
  nav.classList.toggle('open',isOpen);
  document.body.classList.toggle('menu-open',isOpen);
  menuToggle.setAttribute('aria-expanded',String(isOpen));
});
navLinks.forEach(link=>link.addEventListener('click',()=>{
  menuToggle.classList.remove('open');nav.classList.remove('open');
  document.body.classList.remove('menu-open');menuToggle.setAttribute('aria-expanded','false');
}));

const sections=[...document.querySelectorAll('main section[id]')];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`));
  });
},{rootMargin:'-40% 0px -55%',threshold:0});
sections.forEach(section=>observer.observe(section));

const revealItems=document.querySelectorAll('.section-heading,.expertise-card,.principle-card,.feature-card,.project-card,.journey-column,.interest-card,.achievement-card,.contact-card,.contact-form');
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('has-scroll-reveal');
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -32px 0px'});

  revealItems.forEach((item,index)=>{
    item.classList.add('scroll-reveal');
    item.style.setProperty('--reveal-delay',`${(index%4)*65}ms`);
    revealObserver.observe(item);
  });
}

const roleElement=document.querySelector('#typed-role');
if(roleElement&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const roles=['Software Engineer','Full-Stack Developer','Cybersecurity Enthusiast'];
  let roleIndex=0;
  let characterIndex=roles[0].length;
  let deleting=true;

  const animateRole=()=>{
    const role=roles[roleIndex];
    characterIndex+=deleting?-1:1;
    roleElement.textContent=role.slice(0,characterIndex);

    let delay=deleting?45:85;
    if(deleting&&characterIndex===0){
      deleting=false;
      roleIndex=(roleIndex+1)%roles.length;
      delay=250;
    }else if(!deleting&&characterIndex===role.length){
      deleting=true;
      delay=1400;
    }

    window.setTimeout(animateRole,delay);
  };

  window.setTimeout(animateRole,1400);
}

const form=document.querySelector('[data-form]');
form.addEventListener('submit',event=>{
  event.preventDefault();
  const fullname=form.elements.fullname.value.trim();
  const email=form.elements.email.value.trim();
  const subject=form.elements.subject.value.trim();
  const message=form.elements.message.value.trim();
  const body=`Name: ${fullname}\nEmail: ${email}\n\n${message}`;
  const method=event.submitter?.dataset.contactMethod;
  const status=document.querySelector('[data-form-status]');

  if(method==='whatsapp'){
    const whatsappUrl=`https://wa.me/254110298810?text=${encodeURIComponent(`${subject?`${subject}\n\n`:''}${body}`)}`;
    window.open(whatsappUrl,'_blank','noopener,noreferrer');
    status.textContent='WhatsApp opened with your message. Review it and tap Send to deliver.';
    return;
  }

  const emailSubject=subject||`Portfolio inquiry from ${fullname}`;
  window.location.href=`mailto:manumelly72@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
  status.textContent='Your email application is opening with the message ready to send.';
});
