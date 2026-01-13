function myMenuFunction(){
    var menuBtn = document.getElementById("mynavmenu");
    if(menuBtn.className === "nav-menu"){
        menuBtn.className += "nav-menu";
    } else{
        menuBtn.className = "nav-menu";
    }
}
window.onscroll = function() {headershadow()};
function headershadow(){
    const navHeader =document.getElementById("header");
    if(document.body.scrollTop>50 || document.documentElement.scrollTop > 50){
        navHeader.style.boxShadow ="0 1px 6px rgba(0, 0, 0.1)";
        navHeader.style.height ="70px";
        navHeader.style.lineHeight ="70px";
    } else{
        navHeader.style.boxShadow = "none";
        navHeader.style.height = "90px";
        navHeader.style.lineHeight = "90px";
    }
}
var typingEffect = new Typed(".typedText",{
    strings : ["Designer","Developer","Programmer"],
    loop : true,
    typeSpeed : 100,
    backSpeed : 80,
    backDelay : 2000
})
const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: true
})
sr.reveal('.featured-text-card',{})
sr.reveal('.featured-name',{delay:100})
sr.reveal('.featured-text-info',{delay:200})
sr.reveal('.freatured-text-btn',{delay:200})
sr.reveal('.social_icons',{delay:200})
sr.reveal('.featured-image',{delay:200})

sr.reveal('.project-box',{interval:200})
sr.reveal('.top-header',{})
 
const srLeft = ScrollReveal({
    origin: 'left',
    distance: '80px',
    duration: 2000,
    reset: true
})

srLeft.reveal('.about-info',{delay:100})
srLeft.reveal('.contact-info',{delay:100})

const srRight = ScrollReveal({
    origin: 'right',
    distance: '80px',
    duration: 2000,
    reset: true
})
srRight.reveal('.skills-box',{delay:100})
srRight.reveal('.form-control',{delay:100})

const sections = document.querySelectorAll('section[id]')
function ScrollActive() {
    const scrollY = window.scrollY;
    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
        sectionTop = current.offsetTop - 50,
        sectionId = current.getAttribute('id');
        const selector = '.nav-menu a[href*="' + sectionId + '"]';
        const link = document.querySelector(selector);
        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            link?.classList.add('active-link')
        } else {
            link?.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll',ScrollActive)

let items = document.querySelectorAll('.slider .list .item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let thumbnails = document.querySelectorAll('.thumbnail .item');


let countItem = items.length;
let itemActive = 0;

next.onclick = function(){
    itemActive = itemActive + 1;
    if(itemActive >= countItem){
        itemActive = 0;
    }
    showSlider();
}

prev.onclick = function(){
    itemActive = itemActive - 1;
    if(itemActive < 0){
        itemActive = countItem - 1;
    }
    showSlider();
}
let refreshInterval = setInterval(() => {
    next.click();
}, 5000)
function showSlider(){
    let itemActiveOld = document.querySelector('.slider .list .item.active');
    let thumbnailActiveOld = document.querySelector('.thumbnail .item.active');
    itemActiveOld.classList.remove('active');
    thumbnailActiveOld.classList.remove('active');

    items[itemActive].classList.add('active');
    thumbnails[itemActive].classList.add('active');

    clearInterval(refreshInterval);
    refreshInterval = setInterval(() => {
        next.click();
    }, 5000)
}

thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        itemActive = index;
        showSlider();
    })
})