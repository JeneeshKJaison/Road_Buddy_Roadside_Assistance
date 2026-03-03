function scrollToBook() {
    document.getElementById("book").scrollIntoView({
        behavior: "smooth"
    });
}

/* NAVBAR TRANSFORM ON SCROLL */
window.addEventListener("scroll", function() {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* DARK LIGHT TOGGLE */
document.getElementById("themeToggle").addEventListener("click", function() {
    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        this.textContent = "☀️";
    } else {
        this.textContent = "🌙";
    }
});