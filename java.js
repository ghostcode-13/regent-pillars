// ==============================
// HAMBURGER MENU
// ==============================
if (document.getElementById('hamburger')) {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    hamburger.addEventListener('click', function () {
        navLinks.classList.toggle('open');
        if (navLinks.classList.contains('open')) {
            menuIcon.style.display = 'none';
            closeIcon.style.display = 'block';
        } else {
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        }
    });
}

// ==============================
// CITIES SLIDER
// ==============================
if (document.getElementById('cities-track')) {
    const citiesTrack = document.getElementById('cities-track');
    const cityPrevBtn = document.getElementById('cities-prev');
    const cityNextBtn = document.getElementById('cities-next');

    let cityCardWidth;

    window.addEventListener('load', function () {
        const cityCard = document.querySelector('.city-card');
        if (cityCard) {
            cityCardWidth = cityCard.offsetWidth + 20;
        }
    });

    let cityIndex = 0;
    const maxCityIndex = document.querySelectorAll('.city-card').length - 4;

    function moveCities() {
        citiesTrack.style.transform = `translateX(-${cityIndex * cityCardWidth}px)`;
    }

    cityNextBtn.addEventListener('click', function () {
        cityIndex = cityIndex < maxCityIndex ? cityIndex + 1 : 0;
        moveCities();
        clearInterval(cityTimer);
    });

    cityPrevBtn.addEventListener('click', function () {
        cityIndex = cityIndex > 0 ? cityIndex - 1 : maxCityIndex;
        moveCities();
        clearInterval(cityTimer);
    });

    let cityTimer = setInterval(function () {
        cityIndex = cityIndex < maxCityIndex ? cityIndex + 1 : 0;
        moveCities();
    }, 5000);
}

// ==============================
// TESTIMONIALS SLIDER
// ==============================
if (document.querySelector('.testimonial-slide')) {
    let slides = document.querySelectorAll(".testimonial-slide");
    let dots = document.querySelectorAll(".testimonial-dots .dot");
    let currentSlide = 0;

    function showTestimonial(index) {
        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });
        dots.forEach(function (dot) {
            dot.classList.remove("active");
        });
        slides[index].classList.add("active");
        dots[index].classList.add("active");
    }

    function nextTestimonial() {
        currentSlide++;
        if (currentSlide === slides.length) {
            currentSlide = 0;
        }
        showTestimonial(currentSlide);
    }

    let testimonialTimer = setInterval(nextTestimonial, 5000);

    dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            currentSlide = index;
            showTestimonial(currentSlide);
            clearInterval(testimonialTimer);
            testimonialTimer = setInterval(nextTestimonial, 5000);
        });
    });
}

// ==============================
// PAGE LOADER
// ==============================
window.addEventListener('load', function () {
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(function () {
            loader.classList.add('loaded');
            setTimeout(function () {
                loader.style.display = 'none';
            }, 800);
        }, 1500);
    }
});

// ==============================
// SCROLL REVEAL
// ==============================
const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target); // reveal once, never remove
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
    revealObserver.observe(el);
});

// ==============================
// CONTACT FORM
// ===============================
if (document.getElementById('contactForm')) {
    const form = document.getElementById('contactForm');
    const btn = form.querySelector('.contact-submit-btn');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        btn.textContent = 'Sending...';
        btn.disabled = true;

        const data = new FormData(form);

        fetch('https://formspree.io/f/xvzlndze', {
            method: 'POST',
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(function (response) {
            if (response.ok) {
                btn.textContent = '✓ Message Sent!';
                btn.style.background = '#2d7a4f';
                form.reset();
                setTimeout(function () {
                    btn.textContent = 'Send Message';
                    btn.style.background = '';
                    btn.disabled = false;
                }, 4000);
            } else {
                btn.textContent = 'Failed — Try Again';
                btn.style.background = '#c0392b';
                btn.disabled = false;
            }
        })
        .catch(function () {
            btn.textContent = 'Failed — Try Again';
            btn.style.background = '#c0392b';
            btn.disabled = false;
        });
    });
}
