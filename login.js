document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const errorMessage = document.getElementById("error-message");

  if (!loginForm || !usernameInput || !passwordInput) {
    console.error("One or more form elements not found!");
    return;
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
      errorMessage.textContent = "Please fill in all fields!";
      return;
    }

    try {
      const response = await fetch(`${CONFIG.API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', `Bearer ${data.token}`)
        if (data.user.relationship === "mother") {
          window.location.href = "mother.html";
        } else if (data.user.relationship === "father") {
          window.location.href = "father_questions.html";
        } else if (data.user.relationship === "brother") {
          window.location.href = "brother_questions.html";
        } else {
          window.location.href = "dashboard.html"; // Default redirect
        }
      } else {
        errorMessage.textContent = "Invalid username or password!";
      }
    } catch (error) {
      console.error("Error:", error);
      errorMessage.textContent = "Login failed. Please try again.";
    }
  });
});
