// ========================================
// INITIALIZE SCROLL ANIMATIONS (AOS)
// ========================================
// AOS library makes elements animate when you scroll to them
AOS.init({
    duration: 1200, // Animation lasts 1.2 seconds
    once: true      // Animation happens only once per element
});

// ========================================
// PAGE NAVIGATION WITH FADE EFFECT
// ========================================
// Function to smoothly navigate to another page with a fade-out effect
function openPage(url) {
    // Add a CSS class to fade out the page
    document.body.classList.add('fade-out');

    // Wait 0.5 seconds before actually changing the page
    setTimeout(function () {
        window.location.href = url;
    }, 500);
}

// ========================================
// FADE-IN EFFECT WHEN PAGE LOADS
// ========================================
// When the page finishes loading, fade it in smoothly
window.addEventListener('load', function () {
    document.body.classList.add('fade-in');
});

// ========================================
// DEBUGGING
// ========================================
// Check in the browser console that the JS file is working
console.log("JS linked and working!");

// ========================================
// SMOOTH SCROLLING FOR INTERNAL LINKS
// ========================================
// Select all links that start with '#'
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Stop the default instant jump

        // Scroll smoothly to the section the link points to
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});