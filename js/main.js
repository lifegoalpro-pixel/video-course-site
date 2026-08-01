// Course Data
const courses = [
    {
        id: 1,
        title: "Complete Web Development",
        description: "Learn HTML, CSS, JavaScript from scratch",
        price: "₹999",
        image: "https://via.placeholder.com/400x250/6C63FF/ffffff?text=Web+Dev",
        lessons: 45,
        duration: "12 hours"
    },
    {
        id: 2,
        title: "Python for Beginners",
        description: "Master Python programming language",
        price: "₹799",
        image: "https://via.placeholder.com/400x250/4CAF50/ffffff?text=Python",
        lessons: 38,
        duration: "10 hours"
    },
    {
        id: 3,
        title: "Digital Marketing",
        description: "Complete digital marketing mastery",
        price: "₹1,299",
        image: "https://via.placeholder.com/400x250/FF6584/ffffff?text=Marketing",
        lessons: 52,
        duration: "15 hours"
    },
    {
        id: 4,
        title: "UI/UX Design",
        description: "Design beautiful user interfaces",
        price: "₹1,499",
        image: "https://via.placeholder.com/400x250/FF9800/ffffff?text=UI/UX",
        lessons: 40,
        duration: "11 hours"
    },
    {
        id: 5,
        title: "Data Science",
        description: "Become a data science expert",
        price: "₹1,999",
        image: "https://via.placeholder.com/400x250/9C27B0/ffffff?text=Data+Science",
        lessons: 60,
        duration: "18 hours"
    },
    {
        id: 6,
        title: "Mobile App Development",
        description: "Build iOS and Android apps",
        price: "₹1,599",
        image: "https://via.placeholder.com/400x250/00BCD4/ffffff?text=Mobile+Dev",
        lessons: 48,
        duration: "14 hours"
    }
];

// Load Courses
function loadCourses() {
    const grid = document.getElementById('courseGrid');
    if (!grid) return;

    courses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <img src="${course.image}" alt="${course.title}">
            <div class="course-card-content">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-card-footer">
                    <span class="course-price">${course.price}</span>
                    <a href="course.html?id=${course.id}" class="btn-small">Enroll Now</a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCourses();
    initMobileMenu();
    initSmoothScroll();
    init3DEffects();
    initFloatingShapes();
});

// 3D Mouse Tracking Effects
function init3DEffects() {
    const cards = document.querySelectorAll('.course-card');
    const hero = document.querySelector('.hero');
    const features = document.querySelectorAll('.feature');

    // Course Cards 3D Tilt
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });

    // Hero Section 3D Parallax
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 50;
            const y = (window.innerHeight / 2 - e.clientY) / 50;

            const heroContent = hero.querySelector('.hero-content');
            const heroImage = hero.querySelector('.hero-image');

            if (heroContent) {
                heroContent.style.transform = `translateX(${x}px) translateY(${y}px) translateZ(50px)`;
            }
            if (heroImage) {
                heroImage.style.transform = `translateX(${-x}px) translateY(${-y}px) translateZ(30px) rotateY(${-x/5}deg)`;
            }
        });
    }

    // Features 3D Hover
    features.forEach(feature => {
        feature.addEventListener('mousemove', (e) => {
            const rect = feature.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            feature.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        feature.addEventListener('mouseleave', () => {
            feature.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Floating 3D Shapes
function initFloatingShapes() {
    const shapesContainer = document.createElement('div');
    shapesContainer.className = 'floating-shapes';
    
    for (let i = 1; i <= 6; i++) {
        const shape = document.createElement('div');
        shape.className = `shape shape-${i}`;
        shapesContainer.appendChild(shape);
    }
    
    document.body.appendChild(shapesContainer);
}
