document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "user" && password === "1234") {
        localStorage.setItem("username", username);
        window.location.href = "dashboard.html";
    }
    else {
        alert("Invalid Username or Password");
    }
});