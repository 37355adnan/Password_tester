function checkPassword() {
    const password = document.getElementById("password").value;
    const strengthBar = document.getElementById("strength-bar");
    const strengthText = document.getElementById("strength-text");
    const suggestions = document.getElementById("suggestions");

    let score = 0;
    let feedback = [];

    // Length checks
    if (password.length >= 8) score += 2;
    if (password.length >= 12) score += 3;
    else feedback.push("Use at least 12 characters.");

    // Character type checks
    if (/[A-Z]/.test(password)) score += 2;
    else feedback.push("Add uppercase letters.");
    if (/[a-z]/.test(password)) score += 2;
    else feedback.push("Add lowercase letters.");
    if (/\d/.test(password)) score += 2;
    else feedback.push("Add numbers.");
    if (/[^A-Za-z0-9]/.test(password)) score += 3;
    else feedback.push("Add special characters (!, @, #, $, etc.).");

    // Common patterns check
    if (/(.)\1{2,}/.test(password)) feedback.push("Avoid repeated characters.");
    if (/(123|abc|password|qwerty|admin)/i.test(password))
        feedback.push("Avoid common words or sequences.");

    // Determine strength
    let strength = "";
    let color = "";
    let width = 0;

    if (score < 6) {
        strength = "Weak 🟥";
        color = "red";
        width = "25%";
    } else if (score < 11) {
        strength = "Medium 🟧";
        color = "orange";
        width = "50%";
    } else if (score < 16) {
        strength = "Strong 🟩";
        color = "green";
        width = "75%";
    } else {
        strength = "Very Strong 🟩💪";
        color = "darkgreen";
        width = "100%";
    }

    // Update UI
    strengthBar.style.width = width;
    strengthBar.style.background = color;
    strengthText.textContent = `Strength: ${strength}`;
    
    // Suggestions
    suggestions.innerHTML = "";
    feedback.forEach(msg => {
        const li = document.createElement("li");
        li.textContent = msg;
        suggestions.appendChild(li);
    });
}

// Show / Hide Password
function togglePassword() {
    const passwordInput = document.getElementById("password");
    const toggleBtn = document.getElementById("togglePassword");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "👁️";
    }
}

// Generate Strong Password
function generatePassword() {
    const length = 14;
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+";
    let password = "";
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const input = document.getElementById("password");
    input.value = password;
    checkPassword(); // instantly analyze it
}

