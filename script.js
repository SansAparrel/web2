/* ===========================
   LOADING SCREEN
=========================== */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
    }, 600);

});

/* ===========================
   TYPING EFFECT
=========================== */

const typing = document.querySelector(".typing");

const words = [
    "Frontend Developer",
    "Web Designer",
    "UI / UX Enthusiast",
    "JavaScript Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex++);
        
        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();

/* ===========================
   HEADER SCROLL
=========================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("active");

    } else {

        header.classList.remove("active");

    }

});

/* ===========================
   BACK TO TOP
=========================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/* ===========================
   SCROLL REVEAL
=========================== */

const revealItems = document.querySelectorAll(
".about-card,.project-card,.skill,.contact form"
);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

revealItems.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(60px)";

    item.style.transition=".8s";

    observer.observe(item);

});

/* ===========================
   SKILL ANIMATION
=========================== */

const skillSection = document.querySelector(".skills");

const bars = document.querySelectorAll(".progress");

const skillObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

bars.forEach(bar=>{

const width = bar.classList.contains("html") ? "100%" :
              bar.classList.contains("css") ? "95%" :
              bar.classList.contains("js") ? "90%" :
              "85%";

bar.style.width = width;

});

}

});

},{
threshold:0.4
});

skillObserver.observe(skillSection);

/* ===========================
   MOBILE MENU
=========================== */

const menuBtn = document.querySelector(".menu-btn");

const nav = document.querySelector("nav");

menuBtn.addEventListener("click",()=>{

    nav.classList.toggle("show");

});

/* ===========================
   CLOSE MENU AFTER CLICK
=========================== */

document.querySelectorAll("nav a").forEach(link=>{

link.addEventListener("click",()=>{

nav.classList.remove("show");

});

});

/* ===========================
   SMOOTH ACTIVE LINK
=========================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/* ===========================
   FLOAT PROFILE
=========================== */

const profile=document.querySelector(".profile-card");

let angle=0;

setInterval(()=>{

angle+=0.01;

profile.style.transform=
`translateY(${Math.sin(angle)*8}px)`;

},20);

/* ===========================
   CONTACT FORM
=========================== */

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Terima kasih 😊\nPesan Anda berhasil dikirim!");

form.reset();

});

/* ===========================
   PARALLAX BACKGROUND
=========================== */

window.addEventListener("mousemove",(e)=>{

const bg1=document.querySelector(".bg1");
const bg2=document.querySelector(".bg2");

const x=e.clientX/window.innerWidth;
const y=e.clientY/window.innerHeight;

bg1.style.transform=
`translate(${x*40}px,${y*40}px)`;

bg2.style.transform=
`translate(${-x*40}px,${-y*40}px)`;

});

/* ===========================
   CONSOLE MESSAGE
=========================== */

console.log("%cPortfolio by Alfrea",
"color:#38bdf8;font-size:22px;font-weight:bold;");