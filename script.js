// DOM Elements
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("loginMessage");

const loginSection = document.getElementById("loginSection");
const profileSection = document.getElementById("profileSection");
const profileImage = document.getElementById("profileImage");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const logoutBtn = document.getElementById("logoutBtn");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent page reload

    // Clear previous messages
    loginMessage.textContent = "";

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Optional: Basic validation
    if (!username || !password) {
        loginMessage.textContent = "Please enter username and password";
        return;
    }

    try {
        // Send POST request to DummyJSON
        const response = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Success: store token and show profile
            localStorage.setItem("token", data.token);

            profileImage.src = data.image;
            profileName.textContent = `${data.firstName} ${data.lastName}`;
            profileEmail.textContent = data.email;

            loginSection.style.display = "none";
            profileSection.style.display = "block";

        } else {
            // Failure: show error message
            loginMessage.textContent = data.message || "Login failed";
        }

    } catch (error) {
        loginMessage.textContent = "Network error. Please try again.";
        console.error(error);
    }
});

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    loginSection.style.display = "block";
    profileSection.style.display = "none";
    loginForm.reset();
    loginMessage.textContent = "";
});

window.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    if (token) {
        // We’ll assume token is valid for this demo
        // In a real app, you’d verify token with backend
        loginSection.style.display = "none";
        profileSection.style.display = "block";
    }
});

// fetch('https://dummyjson.com/users')
// .then(res => res.json())
// .then(console.log);