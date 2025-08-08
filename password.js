const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength-text");

// Check password strength
passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  strengthText.textContent = getStrength(password);
  strengthText.style.color = getStrengthColor(password);
});

function getStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength === 0) return "";
  if (strength <= 1) return "Weak ❌";
  if (strength === 2) return "Medium ⚠️";
  if (strength >= 3) return "Strong ✅";
}

function getStrengthColor(password) {
  const score = getStrength(password);
  if (score.includes("Weak")) return "red";
  if (score.includes("Medium")) return "orange";
  if (score.includes("Strong")) return "lightgreen";
  return "white";
}

// Generate random password
function generatePassword() {
  const length = 10;
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";

  for (let i = 0; i < length; i++) {
    const random = Math.floor(Math.random() * charset.length);
    password += charset[random];
  }

  passwordInput.value = password;
  passwordInput.dispatchEvent(new Event("input")); // trigger strength check
}

// Copy password to clipboard
function copyPassword() {
  passwordInput.select();
  document.execCommand("copy");
  alert("Password copied to clipboard!");
}

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  const strength = getStrength(password);

  strengthText.textContent = strength;
  strengthText.style.color = getStrengthColor(password);

  if (strength) {
    strengthText.classList.add("visible");
  } else {
    strengthText.classList.remove("visible");
  }
});
