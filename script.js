// Welcome alert - only on page reload, not on navigation
function welcome() {
    // Check if this is a page reload
    if (performance.navigation.type === 1) {
        setTimeout(() => {
            alert("🎓 Welcome to SIES Nerul - Department of Information Technology! Explore our programs and facilities.");
        }, 500);
    }
}


function checkFirstVisit() {
    // Check if this is the first visit in this session
    if (!sessionStorage.getItem('hasVisited')) {
        setTimeout(() => {
            alert("🎓 Welcome to SIES Nerul - Department of Information Technology! Explore our programs and facilities.");
        }, 500);
        sessionStorage.setItem('hasVisited', 'true');
    }
}

// Call the function
checkFirstVisit();

// Display current date and time
function showTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Kolkata'
    };
    document.getElementById("time").innerHTML = "📅 " + now.toLocaleDateString('en-IN', options);
}

// Form validation
function validateForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var formMessage = document.getElementById("form-message");
    
    if (name === "" || email === "" || message === "") {
        formMessage.innerHTML = "❌ Please fill in all required fields";
        formMessage.style.color = "#ff4444";
        formMessage.style.background = "#ffe5e5";
        formMessage.style.padding = "12px";
        formMessage.style.borderRadius = "10px";
        return false;
    }
    
    if (!isValidEmail(email)) {
        formMessage.innerHTML = "❌ Please enter a valid email address";
        formMessage.style.color = "#ff4444";
        formMessage.style.background = "#ffe5e5";
        formMessage.style.padding = "12px";
        formMessage.style.borderRadius = "10px";
        return false;
    }
    
    formMessage.innerHTML = "✅ Thank you for contacting SIES Nerul! Our team will get back to you within 24 hours.";
    formMessage.style.color = "#4CAF50";
    formMessage.style.background = "#e8f5e9";
    formMessage.style.padding = "12px";
    formMessage.style.borderRadius = "10px";
    
    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    if (document.getElementById("phone")) {
        document.getElementById("phone").value = "";
    }
    document.getElementById("message").value = "";
    if (document.getElementById("subject")) {
        document.getElementById("subject").selectedIndex = 0;
    }
    
    return false;
}

// Email validation helper
function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add active class to current page in navigation
document.addEventListener('DOMContentLoaded', function() {
    var currentPage = window.location.pathname.split('/').pop();
    var navLinks = document.querySelectorAll('#mainNav a');
    
    navLinks.forEach(function(link) {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});

// Hamburger menu functionality
function toggleMenu() {
    var nav = document.getElementById("mainNav");
    var hamburger = document.getElementById("hamburgerBtn").querySelector("i");
    
    if (nav.style.display === "flex") {
        nav.style.display = "none";
        hamburger.className = "fas fa-bars";
    } else {
        nav.style.display = "flex";
        hamburger.className = "fas fa-times";
    }
}

// Handle window resize for menu
window.addEventListener('resize', function() {
    var nav = document.getElementById("mainNav");
    var hamburger = document.getElementById("hamburgerBtn").querySelector("i");
    
    if (window.innerWidth > 768) {
        nav.style.display = "flex";
        hamburger.className = "fas fa-bars";
    } else {
        nav.style.display = "none";
    }
});