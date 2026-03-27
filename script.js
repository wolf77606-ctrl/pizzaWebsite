// script.js

// ======== Smooth Scroll للأقسام ========
const sections = {
    home: document.getElementById('home'),
    about: document.getElementById('about'),
    pop: document.getElementById('pop'),
    contact: document.getElementById('contact')
};

sections.home.addEventListener('click', () => {
    document.querySelector('.home').scrollIntoView({behavior: 'smooth'});
});

sections.about.addEventListener('click', () => {
    document.querySelector('.about').scrollIntoView({behavior: 'smooth'});
});

sections.pop.addEventListener('click', () => {
    document.querySelector('.popular').scrollIntoView({behavior: 'smooth'});
});

sections.contact.addEventListener('click', () => {
    document.querySelector('.contact').scrollIntoView({behavior: 'smooth'});
});


const btn = document.querySelector(".home .order-btn");
const butn = document.querySelector(".home .learn-btn");
const bn = document.querySelector(".about #btn");

btn.addEventListener("click", () => {
    document.querySelector(".popular").scrollIntoView({
        behavior:"smooth"
    })
});

butn.addEventListener("click", () => {
    document.querySelector(".about").scrollIntoView({
        behavior:"smooth"
    })
});

bn.addEventListener("click", () => {
    document.querySelector(".popular").scrollIntoView({
        behavior:"smooth"
    })
});


// ======== Animate floating effect (اختياري) ========
const floatElements = document.querySelectorAll('.home-img img, .about-img img, .menu img');

floatElements.forEach(el => {
    el.style.transition = "transform 0.6s ease-in-out";
    el.addEventListener('mouseover', () => el.style.transform = 'translateY(-10px) scale(1.05)');
    el.addEventListener('mouseout', () => el.style.transform = 'translateY(0) scale(1)');
});

//========== scroll Animation ===============

//const observer = new IntersectionObserver(entries => {
 // entries.forEach(entry => {
   // if(entry.isIntersecting){
     // entry.target.classList.add('show');
    //}
  //});
//});

//const animatedSections = document.querySelectorAll('.about, .view, .popular, .contact');

//animatedSections.forEach(section => {
  //section.classList.add('hidden');
 // observer.observe(section);
//});


//dark & light mode

let bs = document.getElementById("mode")

bs.onclick = function(){

document.body.classList.toggle("dark-mode");
bs.textContent = "☀";

}
