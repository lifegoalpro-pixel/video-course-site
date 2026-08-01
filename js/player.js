const courseData = {
    1: {
        title: "Complete Web Development Course",
        instructor: "John Doe",
        duration: "12 hours",
        students: "1,234",
        description: "Learn web development from scratch. This comprehensive course covers HTML, CSS, JavaScript, and more.",
        videoId: "dQw4w9WgXcQ",
        lessons: [
            { title: "Introduction to Web Dev", duration: "15:30", videoId: "dQw4w9WgXcQ", completed: true },
            { title: "HTML Basics", duration: "25:00", videoId: "UB1O30fR-EE", completed: true },
            { title: "CSS Fundamentals", duration: "30:15", videoId: "yfoY53QXEnI", completed: true },
            { title: "CSS Flexbox & Grid", duration: "35:45", videoId: "JJWFi6n0Sk0", completed: false },
            { title: "JavaScript Intro", duration: "28:20", videoId: "W6NZfCO5SIk", completed: false },
            { title: "JS Variables & Functions", duration: "32:10", videoId: "hdI2bqOjy3c", completed: false },
            { title: "DOM Manipulation", duration: "40:00", videoId: "0ik6XKsvEq4", completed: false },
            { title: "Fetch API & Async", duration: "35:30", videoId: "Oive66jrwBs", completed: false }
        ]
    },
    7: {
        title: "AI Course by Naveen Hooda",
        instructor: "Naveen Hooda",
        duration: "20 hours",
        students: "500+",
        description: "Complete AI Course - Video Editing, CapCut Mastery & AI Agent Program. Learn professional video editing, master CapCut, and build AI agents from scratch.",
        videoId: "dQw4w9WgXcQ",
        lessons: [
            { title: "Introduction to AI & Video Editing", duration: "20:00", videoId: "dQw4w9WgXcQ", completed: false },
            { title: "CapCut Interface Overview", duration: "25:00", videoId: "dQw4w9WgXcQ", completed: false },
            { title: "Basic Video Editing in CapCut", duration: "30:00", videoId: "dQw4w9WgXcQ", completed: false },
            { title: "Advanced Effects & Transitions", duration: "35:00", videoId: "dQw4w9WgXcQ", completed: false },
            { title: "AI Agent Program - Part 1", duration: "40:00", videoId: "dQw4w9WgXcQ", completed: false },
            { title: "AI Agent Program - Part 2", duration: "45:00", videoId: "dQw4w9WgXcQ", completed: false },
            { title: "Exporting & Publishing Videos", duration: "20:00", videoId: "dQw4w9WgXcQ", completed: false },
            { title: "Bonus: Advanced AI Techniques", duration: "50:00", videoId: "dQw4w9WgXcQ", completed: false }
        ]
    }
};

function getCourseId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id") || 1;
}

function loadCourseContent() {
    const courseId = getCourseId();
    const course = courseData[courseId] || courseData[1];

    document.title = course.title + " - LearnHub";
    document.getElementById("courseTitle").textContent = course.title;
    document.getElementById("instructor").textContent = course.instructor;
    document.getElementById("duration").textContent = course.duration;
    document.getElementById("students").textContent = course.students + " students";
    document.getElementById("courseDescription").textContent = course.description;
    document.getElementById("courseVideo").src = "https://www.youtube.com/embed/" + course.videoId;

    const lessonList = document.getElementById("lessonList");
    lessonList.innerHTML = "";

    course.lessons.forEach(function(lesson, index) {
        var item = document.createElement("div");
        item.className = "lesson-item" + (lesson.completed ? " completed" : "") + (index === 0 ? " active" : "");
        item.innerHTML =
            '<div class="lesson-number">' + (lesson.completed ? '<i class="fas fa-check"></i>' : (index + 1)) + '</div>' +
            '<div class="lesson-title">' + lesson.title + '</div>' +
            '<div class="lesson-duration">' + lesson.duration + '</div>';

        item.addEventListener("click", function() {
            document.querySelectorAll(".lesson-item").forEach(function(el) { el.classList.remove("active"); });
            item.classList.add("active");
            document.getElementById("courseVideo").src = "https://www.youtube.com/embed/" + lesson.videoId;
        });

        lessonList.appendChild(item);
    });

    var completed = course.lessons.filter(function(l) { return l.completed; }).length;
    var percent = Math.round((completed / course.lessons.length) * 100);
    document.getElementById("progressFill").style.width = percent + "%";
    document.getElementById("progressPercent").textContent = percent;
}

function initMobileMenu() {
    var menuBtn = document.querySelector(".mobile-menu-btn");
    var navLinks = document.querySelector(".nav-links");
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", function() {
            navLinks.classList.toggle("active");
        });
    }
}

document.addEventListener("DOMContentLoaded", function() {
    loadCourseContent();
    initMobileMenu();
});
