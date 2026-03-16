// Basic interactivity for the dashboard (e.g., handling navigation active state)
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove("active"));
            // Add active class to the clicked link
            link.classList.add("active");
        });
    });

    // Display username from localStorage
    const userNameElement = document.getElementById("userName");
    const userProfile = JSON.parse(localStorage.getItem("user_profile"));
    const storedUsername = localStorage.getItem("username");

    if (userNameElement) {
        if (userProfile && userProfile.fullName) {
            // Extract first name for the greeting
            const firstName = userProfile.fullName.split(' ')[0];
            userNameElement.textContent = firstName;
        } else if (storedUsername) {
            // Capitalize 'user' if that's the fallback
            const displayName = storedUsername === 'user' ? 'User' : storedUsername;
            userNameElement.textContent = displayName;
        }
    }

    // Logout handling (simple redirect back to login for now)
    const signOutBtn = document.querySelector(".sign-out");
    if (signOutBtn) {
        signOutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("username"); // Clear session
            window.location.href = "login.html";
        });
    }

    // Theme Toggle
    const themeToggleBtn = document.getElementById("themeToggle");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark");
            if (document.body.classList.contains("dark")) {
                this.textContent = "☀️";
            } else {
                this.textContent = "🌙";
            }
        });
    }
});
