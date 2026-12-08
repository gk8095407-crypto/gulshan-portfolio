
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


/* CLOSE MENU AFTER CLICK */

const navigationItems = document.querySelectorAll(
    ".nav-links a"
);

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* =========================
   PROFILE PHOTO CHECK
========================= */

const profilePhoto = document.getElementById("profilePhoto");

profilePhoto.addEventListener("error", function () {

    console.error(
        "Profile photo not found. Check images/gulshan.png"
    );

});


profilePhoto.addEventListener("load", function () {

    console.log("Profile photo loaded successfully!");

});


/* =========================
   CURRENT YEAR
========================= */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* =========================
   CONTACT INTERACTION
========================= */

const contactLinks = document.querySelectorAll(
    ".contact-card a"
);

const contactMessage = document.getElementById(
    "contactMessage"
);

contactLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        contactMessage.textContent =
            "Thank you for connecting with me!";

    });

});


/* =========================
   RESUME BUTTON
========================= */

const resumeButton = document.querySelector(
    'a[download]'
);

resumeButton.addEventListener("click", function () {

    console.log("Resume download requested!");

});


/* =========================
   WEBSITE LOADED
========================= */

console.log(
    "Welcome to Gulshan's Data Analyst Portfolio!"
);

console.log("Portfolio loaded successfully!");
