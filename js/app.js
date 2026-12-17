
// 1. Mobile Navigation

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("site-nav");

menuButton.addEventListener("click", function() {

    navigation.classList.toggle("is-open");

});


// 2. Simple Contact Form Message

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        formStatus.textContent = "Thank you! Your message has been received.";

        contactForm.reset();

    });

}
