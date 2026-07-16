// ==========================================
// NovaBank Demo Login
// ==========================================

// Demo Credentials
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "NovaBank@2026";

const form = document.getElementById("loginForm");
const passwordInput = document.querySelector('input[type="password"]');
const togglePassword = document.querySelector(".toggle-password");

// Show / Hide Password
togglePassword.addEventListener("click", () => {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");
    }

});

// Login
form.addEventListener("submit", function(e){

    e.preventDefault();

    const username = form.querySelector('input[type="text"]').value.trim();
    const password = passwordInput.value;

    if(username === DEMO_USERNAME && password === DEMO_PASSWORD){

        localStorage.setItem("loggedIn","true");
        localStorage.setItem("username",username);

        const btn = document.querySelector(".login-btn");
        btn.innerHTML = "Logging in...";
        btn.disabled = true;

        setTimeout(()=>{
            window.location.href = "dashboard.html";
        },1200);

    }else{

        alert("Invalid Username or Password");

    }

});