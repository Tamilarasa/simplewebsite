var menuButton = document.getElementById("menuBtn");
var menuLinks = document.getElementById("navLinks");

if (menuButton) {
  menuButton.onclick = function () {
    menuLinks.classList.toggle("open");
  };
}

var applyForm = document.getElementById("applyForm");

if (applyForm) {
  applyForm.onsubmit = function (event) {
    event.preventDefault();

    var message = document.getElementById("applyMsg");
    message.innerText = "Thanks for applying. Our team will get back to you soon.";

    applyForm.reset();
  };
}

var contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.onsubmit = function (event) {
    event.preventDefault();

    var message = document.getElementById("contactMsg");
    message.innerText = "Thanks. Your message has been sent.";

    contactForm.reset();
  };
}

// Scroll reveal

var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(function (el) {
  revealObserver.observe(el);
});