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
    },
    {
        id: 6,
        title: "Mobile App Development",
        description: "Build iOS and Android apps",
        price: "₹1,599",
        image: "https://via.placeholder.com/400x250/00BCD4/ffffff?text=Mobile+Dev",
        lessons: 48,
        duration: "14 hours"
    },
    {
        id: 7,
        title: "AI Course by Naveen Hooda",
        description: "Master Video Editing, CapCut & AI Agent Program",
        price: "₹1,999",
        image: "https://via.placeholder.com/400x250/FF0000/ffffff?text=AI+Course+Naveen",
        lessons: 50,
        duration: "20 hours"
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
});
