const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strengthText");
const strengthBar = document.getElementById("strengthBar");
const tipsList = document.getElementById("tips");
const toggleBtn = document.getElementById("togglePassword");

passwordInput.addEventListener("input", function () {
  const password = passwordInput.value;
  let score = 0;
  tipsList.innerHTML = "";

  if (password.length === 0) {
    strengthText.textContent = "";
    strengthBar.style.width = "0%";
    return;
  }

  if (password.length >= 8) score++;
  else addTip("Use at least 8 characters");

  if (/[A-Z]/.test(password)) score++;
  else addTip("Add an uppercase letter");

  if (/[a-z]/.test(password)) score++;
  else addTip("Add a lowercase letter");

  if (/[0-9]/.test(password)) score++;
  else addTip("Add a number");

  if (/[^A-Za-z0-9]/.test(password)) score++;
  else addTip("Add a special character");

  updateStrengthUI(score);
});

toggleBtn.addEventListener("click", function () {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.textContent = isHidden ? "🙈" : "👁️";
});

function updateStrengthUI(score) {
  if (score <= 2) {
    strengthText.textContent = "Too weak";
    strengthText.style.color = "#ef4444";
    strengthBar.style.width = "25%";
    strengthBar.style.backgroundColor = "#ef4444";
  } else if (score === 3) {
    strengthText.textContent = "Getting better";
    strengthText.style.color = "#f59e0b";
    strengthBar.style.width = "50%";
    strengthBar.style.backgroundColor = "#f59e0b";
  } else if (score === 4) {
    strengthText.textContent = "Strong";
    strengthText.style.color = "#22c55e";
    strengthBar.style.width = "75%";
    strengthBar.style.backgroundColor = "#22c55e";
  } else {
    strengthText.textContent = "Very strong";
    strengthText.style.color = "#16a34a";
    strengthBar.style.width = "100%";
    strengthBar.style.backgroundColor = "#16a34a";
  }
}

function addTip(message) {
  const li = document.createElement("li");
  li.textContent = message;
  tipsList.appendChild(li);
}
