// Initialize EmailJS
emailjs.init("Pi8SFJQwkIG0-KB-T");

// DOM Elements
const form = document.getElementById("appointmentForm");
const submitBtn = document.getElementById("submitBtn");
const successMessage = document.getElementById("form-success");

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Mobile Menu Interface Logic
function toggleMenu() {
    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        document.body.style.overflow = 'hidden'; // Prevent background layout scroll
    } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        document.body.style.overflow = 'auto';
    }
}

mobileMenuBtn.addEventListener('click', toggleMenu);
closeMenuBtn.addEventListener('click', toggleMenu);
mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));

// Form Dispatch Logic using EmailJS
form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Cache the original button parameters
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "Sending Request...";
    submitBtn.disabled = true;
    submitBtn.classList.add("opacity-70");

    const templateParams = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        test: document.getElementById("test").value,
        notes: document.getElementById("notes").value,
    };

    emailjs.send(
        "service_06fv8jb",
        "template_pdeaugi",
        templateParams
    )
    .then(function () {
        // Handle UI success updates
        form.reset();
        successMessage.classList.remove("hidden");
        
        // Clear message element view frame state after 6 seconds
        setTimeout(() => {
            successMessage.classList.add("hidden");
        }, 6000);
    })
    .catch(function (error) {
        console.error("EmailJS Error context profile:", error);
        alert("Failed to send appointment request. Please check connection and retry.");
    })
    .finally(function() {
        // Re-enable interactive capabilities
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove("opacity-70");
    });
});