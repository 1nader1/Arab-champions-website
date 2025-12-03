const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('nextBtn');
const slideNumberDisplay = document.querySelector('.slide-number');
let currentSlide = 0;
let isAnimating = false;

function updateNumber() {
    slideNumberDisplay.innerText = `0${currentSlide + 1} / 0${slides.length}`;
}

function init() {
    const firstSlide = slides[0];
    
    gsap.set('.title', { y: "100%" });
    gsap.set('.subtitle', { opacity: 0, y: 20 });
    gsap.set('.desc', { opacity: 0, y: 20 });
    gsap.set('.slide-img', { scale: 1.3 });


    const tl = gsap.timeline();

    if (firstSlide.querySelector('.slide-img')) {
        tl.to(firstSlide.querySelector('.slide-img'), { scale: 1, duration: 2, ease: "power2.out" });
    }
    
    tl.to(firstSlide.querySelector('.title'), { y: "0%", duration: 1, ease: "power3.out" }, "-=1.5")
      .to(firstSlide.querySelector('.subtitle'), { opacity: 1, y: 0, duration: 1 }, "-=0.8")
      .to(firstSlide.querySelector('.desc'), { opacity: 1, y: 0, duration: 1 }, "-=0.8");
}

init();

function nextSlide() {
    if (isAnimating) return;
    isAnimating = true;

    const outgoingSlide = slides[currentSlide];
    currentSlide = (currentSlide + 1) % slides.length;
    const incomingSlide = slides[currentSlide];

    updateNumber();

    const tlOut = gsap.timeline();
    
    tlOut.to(outgoingSlide.querySelector('.title'), { y: "-100%", duration: 0.8, ease: "power2.in" })
         .to(outgoingSlide.querySelector('.subtitle'), { opacity: 0, y: -20, duration: 0.5 }, "<")
         .to(outgoingSlide.querySelector('.desc'), { opacity: 0, y: -20, duration: 0.5 }, "<");
         
    if (outgoingSlide.querySelector('.slide-img')) {
        tlOut.to(outgoingSlide.querySelector('.slide-img'), { scale: 1.1, opacity: 0, duration: 1 }, "<");
    } else {

        tlOut.to(outgoingSlide, { opacity: 0, duration: 1 }, "<");
    }

    tlOut.set(outgoingSlide, { className: "slide" });

    const tlIn = gsap.timeline({
        onComplete: () => { isAnimating = false; }
    });

    incomingSlide.classList.add('active');

    if (incomingSlide.querySelector('.slide-img')) {
        gsap.set(incomingSlide.querySelector('.slide-img'), { scale: 1.3, opacity: 0 });
    } else {
        gsap.set(incomingSlide, { opacity: 0 });
    }
    
    gsap.set(incomingSlide.querySelector('.title'), { y: "100%" });
    gsap.set(incomingSlide.querySelector('.subtitle'), { opacity: 0, y: 20 });
    gsap.set(incomingSlide.querySelector('.desc'), { opacity: 0, y: 20 });


    if (incomingSlide.querySelector('.slide-img')) {
        tlIn.to(incomingSlide.querySelector('.slide-img'), { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" }, "-=0.5");
    } else {
        tlIn.to(incomingSlide, { opacity: 1, duration: 1 }, "-=0.5");
    }

    tlIn.to(incomingSlide.querySelector('.title'), { y: "0%", duration: 1.2, ease: "power3.out" }, "<0.2")
        .to(incomingSlide.querySelector('.subtitle'), { opacity: 1, y: 0, duration: 1 }, "<0.3")
        .to(incomingSlide.querySelector('.desc'), { opacity: 1, y: 0, duration: 1 }, "<0.1");
}

nextBtn.addEventListener('click', nextSlide);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') nextSlide();
});

function goToSlide(index) {

    if (isAnimating || currentSlide === index) return;
    isAnimating = true;

    const outgoingSlide = slides[currentSlide];
    const incomingSlide = slides[index];

    const direction = index > currentSlide ? 'down' : 'up'; 

    currentSlide = index;
    updateNumber();
    
    const tlOut = gsap.timeline();
    
    tlOut.to(outgoingSlide.querySelector('.title'), { y: direction === 'down' ? "-100%" : "100%", duration: 0.8, ease: "power2.in" })
         .to(outgoingSlide.querySelector('.subtitle'), { opacity: 0, y: -20, duration: 0.5 }, "<")
         .to(outgoingSlide.querySelector('.desc'), { opacity: 0, y: -20, duration: 0.5 }, "<");

    if (outgoingSlide.querySelector('.slide-img')) {
        tlOut.to(outgoingSlide.querySelector('.slide-img'), { scale: 1.1, opacity: 0, duration: 1 }, "<");
    } else {
        tlOut.to(outgoingSlide, { opacity: 0, duration: 1 }, "<");
    }
    
    tlOut.set(outgoingSlide, { className: "slide" }); 

    const tlIn = gsap.timeline({
        onComplete: () => { isAnimating = false; }
    });

    incomingSlide.classList.add('active');

    if (incomingSlide.querySelector('.slide-img')) {
        gsap.set(incomingSlide.querySelector('.slide-img'), { scale: 1.3, opacity: 0 });
    } else {
        gsap.set(incomingSlide, { opacity: 0 });
    }


    const titleStartY = direction === 'down' ? "100%" : "-100%";
    
    gsap.set(incomingSlide.querySelector('.title'), { y: titleStartY });
    gsap.set(incomingSlide.querySelector('.subtitle'), { opacity: 0, y: 20 });
    gsap.set(incomingSlide.querySelector('.desc'), { opacity: 0, y: 20 });

    if (incomingSlide.querySelector('.slide-img')) {
        tlIn.to(incomingSlide.querySelector('.slide-img'), { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" }, "-=0.5");
    } else {
        tlIn.to(incomingSlide, { opacity: 1, duration: 1 }, "-=0.5");
    }

    tlIn.to(incomingSlide.querySelector('.title'), { y: "0%", duration: 1.2, ease: "power3.out" }, "<0.2")
        .to(incomingSlide.querySelector('.subtitle'), { opacity: 1, y: 0, duration: 1 }, "<0.3")
        .to(incomingSlide.querySelector('.desc'), { opacity: 1, y: 0, duration: 1 }, "<0.1");
}