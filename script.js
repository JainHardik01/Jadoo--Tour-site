let currentIndex = 0;
const items = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector(".button-prev");
const nextBtn = document.querySelector(".button-next");
const totalItems = items.length;
let interval;

// Initialize the carousel
showItem(currentIndex);

function showItem(index) {
    items[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');
    currentIndex = index;
    items[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
    resetInterval();
}

function showNextItem() {
    const nextIndex = (currentIndex + 1) % totalItems;
    showItem(nextIndex);
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showItem(index);
    });
});

prevBtn.addEventListener('click', () => {
    const prevIndex = (currentIndex - 1 + totalItems) % totalItems;
    showItem(prevIndex);
});

nextBtn.addEventListener('click', () => {
    const nextIndex = (currentIndex + 1) % totalItems;
    showItem(nextIndex);
});

function resetInterval() {
    clearInterval(interval);
    interval = setInterval(showNextItem, 5000);
}


// add scrolled effect of navbar
window.addEventListener("scroll", function () {
    let scrollTop = window.scrollY; // Get scroll position
    let scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    let scrollPercentage = scrollTop / scrollHeight; // Convert to 0-1 range 
    let opacity = 0.1 + scrollPercentage * 2;
    let blurEffect = 10 - scrollPercentage * 10; // From 10px blur to 0px

    document.querySelector("header").style.background = `rgba(255, 255, 255, ${opacity})`;
    document.querySelector("header").style.backdropFilter = `blur(${blurEffect}px)`;

    let header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.padding = "1.25rem 0px"; 
    } else {
        header.style.padding = "";
        document.querySelector("header").style.backdropFilter = `blur(0px)`;
    }

});


document.querySelector(".hamberger").addEventListener('click', () => {
    const menu = document.querySelector("nav ul");
    menu.classList.toggle("open")    
})

