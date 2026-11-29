
function showMessage() {
    alert("Welcome to MULATU'S CYBER SECURITY!");
}

function checkPassword() {
    const password = document.getElementById("passwordInput").value;
    const result = document.getElementById("passwordResult");

    if (password.length === 0) {
        result.textContent = "Please enter a sample password.";
        return;
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        result.textContent = "Weak Password - Improve your password.";
    } else if (score <= 3) {
        result.textContent = "Medium Password - Add more security.";
    } else {
        result.textContent = "Strong Password - Good job!";
    }
}
