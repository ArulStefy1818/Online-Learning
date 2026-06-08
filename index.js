const header=
document.querySelector("header");


window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.classList.add("scroll");

}

else{

header.classList.remove("scroll");

}

});

const hamburger =
document.querySelector(".hamburger");

const mobileMenu =
document.querySelector(".mobile-menu");

const closeBtn =
document.querySelector(".close");

hamburger.onclick=()=>{

mobileMenu.classList.add("show");

}

closeBtn.onclick=()=>{

mobileMenu.classList.remove("show");

}



const videos=
document.querySelectorAll(".bg-video");

let current=0;

setInterval(()=>{

videos[current].classList.remove("active");

current++;

if(current>=videos.length){

current=0;

}

videos[current].classList.add("active");

},7000);



AOS.init({

duration:1000,

once:true

});

AOS.init({
    duration: 1200,
    once: true,
    offset: 120,
    easing: "ease-in-out"
});