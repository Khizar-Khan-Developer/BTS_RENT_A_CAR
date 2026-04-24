/* =====================================================
NAVBAR FUNCTIONS
===================================================== */
function goHome(){
window.scrollTo({
top:0,
behavior:"smooth"
});
}

function scrollToSection(id){
let el = document.getElementById(id);
if(el){
el.scrollIntoView({
behavior:"smooth"
});
}
}

function toggleMenu(){
let nav = document.getElementById("navLinks");
if(nav){
nav.classList.toggle("active");
}
}

/* =====================================================
HERO SLIDER
===================================================== */

let slides = document.querySelectorAll(".hero-slider .slide");
let index = 0;

function heroSlider(){

if(slides.length === 0) return;

slides.forEach(slide=>{
slide.classList.remove("active");
});

index++;

if(index >= slides.length){
index = 0;
}

slides[index].classList.add("active");

}

setInterval(heroSlider,4000);

/* =====================================================
CAR CARD → BOOK BUTTON
===================================================== */

let bookButtons = document.querySelectorAll(".book-btn");
let carSelect = document.getElementById("carSelect");

bookButtons.forEach(button=>{

button.addEventListener("click",function(){

let card = this.closest(".card");
if(!card || !carSelect) return;

let carName = card.getAttribute("data-car");

/* scroll to booking */
scrollToSection("booking");

/* auto select car */
for(let option of carSelect.options){
if(option.value === carName){
option.selected = true;
}
}

});

});

/* =====================================================
WHATSAPP BOOKING
===================================================== */

let form = document.getElementById("bookingForm");

if(form){
form.addEventListener("submit",function(e){

e.preventDefault();

let name = document.getElementById("name")?.value || "";
let phone = document.getElementById("phone")?.value || "";
let car = document.getElementById("carSelect")?.value || "";
let quantity = document.getElementById("quantity")?.value || "1";

let pickupLoc = document.getElementById("pickupLocation")?.value || "";
let dropLoc = document.getElementById("dropLocation")?.value || "";

let date = document.getElementById("pickupDate")?.value || "";
let hours = document.getElementById("hours")?.value || "N/A";

let msg = document.getElementById("message")?.value || "";

/* WhatsApp Message */
let text =
`🚗 BTS Transport Booking

Name: ${name}
Phone: ${phone}

Vehicle: ${car}
Quantity: ${quantity}

Date: ${date}
Duration: ${hours} Hours

Pickup: ${pickupLoc}
Drop: ${dropLoc}

Message: ${msg}`;

/* WhatsApp URL */
let url = "https://wa.me/923323424403?text=" + encodeURIComponent(text);

/* Open WhatsApp */
window.open(url, "_blank");

});
}

/* =====================================================
LOADER
===================================================== */

window.addEventListener("load",function(){
let loader = document.getElementById("loader");
if(loader){
loader.style.display="none";
}
});

/* =====================================================
AUTO CLOSE MOBILE MENU
===================================================== */

let navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link=>{
link.addEventListener("click",function(){
let nav = document.getElementById("navLinks");
if(nav){
nav.classList.remove("active");
}
});
});

/* =====================================================
ACTIVE NAV LINK ON SCROLL
===================================================== */

let sections = document.querySelectorAll("section");
let navLinksScroll = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", ()=>{

let current = "";

sections.forEach(section=>{
const sectionTop = section.offsetTop - 120;

if(pageYOffset >= sectionTop){
current = section.getAttribute("id");
}
});

navLinksScroll.forEach(link=>{
link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){
link.classList.add("active");
}
});

});

/* =====================================================
GSAP ANIMATIONS
===================================================== */

if(typeof gsap !== "undefined"){

gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-content", {
y: 80,
opacity: 0,
duration: 1.2
});

gsap.from(".booking-section", {
scrollTrigger: ".booking-section",
y: 100,
opacity: 0,
duration: 1.2
});

}

/* =====================================================
NAVBAR SCROLL EFFECT
===================================================== */

window.addEventListener("scroll",function(){

let navbar = document.querySelector(".navbar");

if(!navbar) return;

if(window.scrollY > 50){
navbar.style.background = "rgba(0,0,0,0.9)";
navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
}else{
navbar.style.background = "rgba(0,0,0,0.65)";
navbar.style.boxShadow = "none";
}

});

/* =====================================================
THEME TOGGLE
===================================================== */

function toggleTheme(){

let body = document.body;
let btn = document.querySelector(".theme-btn");

if(!btn) return;

body.classList.toggle("dark");

if(body.classList.contains("dark")){
btn.innerText = "☀️";
localStorage.setItem("theme","dark");
}else{
btn.innerText = "🌙";
localStorage.setItem("theme","light");
}

}

/* =====================================================
LOAD SAVED THEME
===================================================== */

window.addEventListener("load",()=>{

let savedTheme = localStorage.getItem("theme");
let btn = document.querySelector(".theme-btn");

if(!btn) return;

if(savedTheme === "dark"){
document.body.classList.add("dark");
btn.innerText = "☀️";
}else{
btn.innerText = "🌙";
}

});

/* =====================================================
ABOUT SECTION ANIMATION
===================================================== */

let about = document.getElementById("about");

window.addEventListener("scroll", () => {

if(!about) return;

let position = about.getBoundingClientRect().top;
let screen = window.innerHeight / 1.3;

if(position < screen){
about.classList.add("show");
}

});
