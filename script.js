// <------ Navbar ------>
const nav = document.getElementById('nav');
window.addEventListener('scroll', function () {
    // Navbar scroll
    if(window.scrollY > 160) {
        nav.classList.add('sticky');
    } else {
        nav.classList.remove('sticky');
    } 
})

// <------ Navlink on Scroll ----->
const sections = document.querySelectorAll('section');
const navLink = document.querySelectorAll('nav div ul li a');
window.addEventListener('scroll', () => {
    sections.forEach((section) => {
        let top = window.scrollY;
        let offset = section.offsetTop - 150;
        let height = section.offsetHeight;
        let id = section.getAttribute('id');
        if (top >= offset && top < offset + height) {
            navLink.forEach(link => {
                link.classList.remove('active');
                document.querySelector('nav div ul li a[href*=' + id + ']').classList.add('active');
            })
        }
    })
})

// <------ Dropdown menu -----> 
const drpMenu = document.getElementById('dropdown__menu');
const drpBtn = document.getElementById('drp-btn');
const navLinks = document.getElementById('nav-links');
const overlay = document.getElementById('overlay');
drpBtn.addEventListener('click', () => {
    if(navLinks.style.display === 'block') {
        navLinks.style.display = 'none';
        overlay.style.backdropFilter = 'blur(0)';
        overlay.style.zIndex = '1';
        drpBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    } else {
        navLinks.style.display = 'block';
        drpBtn.innerHTML = '<i class="fas fa-times"></i>';
        overlay.style.backdropFilter = 'blur(5px)';
        overlay.style.zIndex = '5';
    }
    overlay.addEventListener('click', () => {
        if(navLinks.style.display === 'block') {
            navLinks.style.display = 'none';
            drpBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            overlay.style.zIndex = '1';
            overlay.style.backdropFilter = 'blur(0)';
        }
    })
})

// <----- Parallax section -----> 
const isMobile = window.matchMedia('(max-width: 760px)').matches;
if (!isMobile) {
    function updateParallax() {
        const scrollY = window.scrollY;
        sections.forEach(section => {
            const bg = section.querySelector('.parallax__bg');
            if(!bg) return;
            const speed = parseFloat(section.dataset.speed) || 0.4;
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top + scrollY;
            const isVisible = rect.bottom > 0 && rect.top < window.innerHeight;
            if(!isVisible) return;
            const sectionCenter = sectionTop + section.offsetHeight / 2;
            const viewportCenter = scrollY + window.innerHeight / 2;
            const offset = (sectionCenter - viewportCenter) * speed;
            bg.style.transform = `translateY(${offset}px)`;
        });
    }
    let ticking = false 
    window.addEventListener('scroll', () => {
        if(!ticking) {
            requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    },{passive: true});
    updateParallax();
}

// <----- Gallery (Intersection Observer) ----->
const statSection = document.getElementById('statistics');
const projects = document.getElementById('projects');
const clients = document.getElementById('clients');
const years = document.getElementById('years');
let timeProjects, timeClients, timeYears, p, c, y;
const observer = new IntersectionObserver ((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            p = 0;
            c = 0;
            y = 0;
            clearInterval(timeProjects);
            clearInterval(timeClients);
            clearInterval(timeYears);
            // Projects count
            timeProjects = setInterval(() => {
                p++;
                projects.innerHTML = `${p} +`;
                if (p >= 150) {
                    clearInterval(timeProjects);
                }
            }, 2500/150);
            // Clients count
            timeClients = setInterval(() => {
                c++;
                clients.innerHTML = `${c} +`;
                if (c >= 80) {
                    clearInterval(timeClients);
                }
            }, 2500/80);
            // Years count
            timeYears = setInterval(() => {
                y++;
                years.innerHTML = `${y} +`;
                if (y >= 12) {
                    clearInterval(timeYears);
                }
            }, 2500/12);
        } else {
            p = 0;
            c = 0;
            y = 0;
            projects.innerHTML = '0';
            clients.innerHTML = '0';
            years.innerHTML = '0';
        }
    })
})
observer.observe(statSection);
