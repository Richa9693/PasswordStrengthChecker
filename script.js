const password = document.getElementById("password");
const strengthText = document.getElementById("strengthText");

const lower = document.getElementById("lower");
const upper = document.getElementById("upper");
const number = document.getElementById("number");
const special = document.getElementById("special");
const lengthRule = document.getElementById("length");

password.addEventListener("input", checkStrength);

function checkStrength() {
    const value = password.value;
    let strength = 0;

    if (/[a-z]/.test(value)) {
        lower.classList.add("valid");
        strength++;
    } else lower.classList.remove("valid");

    if (/[A-Z]/.test(value)) {
        upper.classList.add("valid");
        strength++;
    } else upper.classList.remove("valid");

    if (/[0-9]/.test(value)) {
        number.classList.add("valid");
        strength++;
    } else number.classList.remove("valid");

    if (/[^A-Za-z0-9]/.test(value)) {
        special.classList.add("valid");
        strength++;
    } else special.classList.remove("valid");

    if (value.length >= 8) {
        lengthRule.classList.add("valid");
        strength++;
    } else lengthRule.classList.remove("valid");

    if (strength <= 2) {
        strengthText.textContent = "Weak Password ❌";
        strengthText.style.color = "red";
    } else if (strength <= 4) {
        strengthText.textContent = "Medium Password ⚠️";
        strengthText.style.color = "orange";
    } else {
        strengthText.textContent = "Strong Password ✅";
        strengthText.style.color = "#22c55e";
    }
}

function generatePassword() {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let pass = "";

    for (let i = 0; i < 12; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)];
    }

    document.getElementById("generatedPassword").value = pass;
}
