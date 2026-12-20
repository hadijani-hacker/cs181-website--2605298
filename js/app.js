
 // ==========================================
 // 1. MOBILE NAVIGATION
 // ==========================================

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("site-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function() {
        const isOpen = navigation.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });
}


// ==========================================
// 2. CONTACT FORM - WHATSAPP INTEGRATION
// ==========================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get form details
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const inquiry = document.getElementById("inquiry").value;
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Check required fields
        if (!name || !email || !inquiry || !subject || !message) {
            formStatus.textContent = "Please fill in all fields.";
            formStatus.style.color = "red";
            return;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formStatus.textContent = "Please enter a valid email address.";
            formStatus.style.color = "red";
            return;
        }

        // WhatsApp number
        const phoneNumber = "923064000760";

        // Prepare WhatsApp message
        const whatsappMessage =
            `NEW CONTACT FORM MESSAGE - ART BAZZAR\n\n` +
            `Full Name: ${name}\n` +
            `Email: ${email}\n` +
            `Inquiry Type: ${inquiry}\n` +
            `Subject: ${subject}\n\n` +
            `Message:\n${message}`;

        // Create WhatsApp URL
        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

        formStatus.textContent =
            "Your message is ready in WhatsApp. Press Send to submit!";

        formStatus.style.color = "green";

        contactForm.reset();

    });

}
