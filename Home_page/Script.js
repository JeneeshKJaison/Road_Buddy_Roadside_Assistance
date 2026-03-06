function scrollToBook() {
    document.getElementById("book").scrollIntoView({
        behavior: "smooth"
    });
}

/* NAVBAR TRANSFORM ON SCROLL */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function() {
    let current = window.scrollY;

    if (current > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* DARK LIGHT TOGGLE */
document.getElementById("themeToggle").addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        this.textContent = "☀️";
    } else {
        this.textContent = "🌙";
    }
});

/* COUNTER ANIMATION */
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    let targetStr = counter.getAttribute("data-target");
    let target = parseFloat(targetStr);
    let suffix = counter.getAttribute("data-suffix") || "";
    let isFloat = targetStr.includes(".");
    
    // Set initial value to 0
    let current = 0;

    let update = () => {
        let increment = target / 50;

        current += increment;

        if (current < target) {
            counter.innerText = (isFloat ? current.toFixed(1) : Math.ceil(current)) + suffix;
            setTimeout(update, 30);
        } else {
            counter.innerText = targetStr + suffix;
            counter.classList.add("pop");
        }
    };

    update();
});