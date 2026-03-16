document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    localStorage.setItem("username", username || "User");
    window.location.href = "dashboard.html";
});