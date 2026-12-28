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

const tabButtons=document.querySelectorAll('[data-tab]');
const panels=document.querySelectorAll('[data-panel]');
tabButtons.forEach(button=>button.addEventListener('click',()=>{
  tabButtons.forEach(item=>{item.classList.remove('active');item.setAttribute('aria-selected','false')});
  panels.forEach(panel=>panel.classList.remove('active'));
  button.classList.add('active');button.setAttribute('aria-selected','true');
  document.querySelector(`[data-panel="${button.dataset.tab}"]`).classList.add('active');
}));

const roles=['Software Engineer','Mobile Developer','Security Builder'];
const roleElement=document.querySelector('#typed-role');
let roleIndex=0,characterIndex=roles[0].length,deleting=true;
setInterval(()=>{
  if(deleting){
    characterIndex--;
    if(characterIndex<=0){deleting=false;roleIndex=(roleIndex+1)%roles.length}
  }else{
    characterIndex++;
    if(characterIndex>=roles[roleIndex].length)deleting=true;
  }
  roleElement.textContent=roles[roleIndex].slice(0,Math.max(characterIndex,1));
},deleting?90:120);

const form=document.querySelector('[data-form]');
form.addEventListener('submit',event=>{
  event.preventDefault();
  const fullname=form.elements.fullname.value.trim();
  const email=form.elements.email.value.trim();
  const phone=form.elements.phone.value.trim();
  const subject=form.elements.subject.value.trim();
  const message=form.elements.message.value.trim();
  const body=`Name: ${fullname}\nEmail: ${email}${phone?`\nPhone: ${phone}`:''}\n\n${message}`;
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
