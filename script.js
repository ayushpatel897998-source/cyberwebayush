// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if(loader){
            loader.style.opacity = "0";
            loader.style.transition = "0.8s";
            setTimeout(() => {
                loader.style.display = "none";
            }, 800);
        }
    }, 2000);
});


// ===============================
// TYPING EFFECT
// ===============================

const words = [
    "AYUSH PATEL",
    "WEB DEVELOPER",
    "CYBERPUNK CODER",
    "FRONTEND DEVELOPER",
    "TECH CREATOR"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();


// ===============================
// MATRIX RAIN
// ===============================

const canvas = document.getElementById("matrix");

if(canvas){

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";

const letters = chars.split("");

const fontSize = 16;
const columns = canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){
    drops[i] = 1;
}

function drawMatrix(){

    ctx.fillStyle = "rgba(5,8,22,0.08)";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "#00ffff";
    ctx.font = fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){

        const text =
        letters[
        Math.floor(
        Math.random() * letters.length
        )];

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if(
            drops[i] * fontSize >
            canvas.height &&
            Math.random() > 0.975
        ){
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

}


// ===============================
// VISITOR COUNTER
// ===============================

const visitorElement =
document.getElementById("visitorCount");

if(visitorElement){

let count =
localStorage.getItem("visitorCount");

if(!count){
    count = 1;
}else{
    count = parseInt(count) + 1;
}

localStorage.setItem(
"visitorCount",
count
);

visitorElement.textContent = count;

}


// ===============================
// SCROLL REVEAL
// ===============================

const sections =
document.querySelectorAll("section");

const observer =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform =
"translateY(0px)";

}

});

},{
threshold:0.1
});

sections.forEach(section=>{

section.style.opacity = "0";
section.style.transform =
"translateY(80px)";
section.style.transition =
"all 1s ease";

observer.observe(section);

});


// ===============================
// CURSOR GLOW EFFECT
// ===============================

document.addEventListener(
"mousemove",
(e)=>{

const glow =
document.createElement("div");

glow.classList.add("glow");

glow.style.left =
e.pageX + "px";

glow.style.top =
e.pageY + "px";

document.body.appendChild(glow);

setTimeout(()=>{

glow.remove();

},500);

}
);


// ===============================
// PROJECT CARD EFFECT
// ===============================

const cards =
document.querySelectorAll(".project");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform =
"translateY(-10px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"translateY(0px) scale(1)";

});

});


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(
"%cWelcome To AYUSH Cyberpunk Portfolio 🚀",
"color:#00ffff;font-size:20px;font-weight:bold;"
);