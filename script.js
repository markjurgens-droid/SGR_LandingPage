const loginForm = document.querySelector(".login-form");
const formMessage = document.querySelector(".form-message");
const providerButtons = document.querySelectorAll(".provider-button");
const passwordInput = document.querySelector('input[name="password"]');
const passwordToggle = document.querySelector(".password-toggle");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Login experience coming soon.";
});

providerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.textContent.trim().replace("Continue with ", "");
    console.log(`${provider} login placeholder clicked`);
    formMessage.textContent = `${provider} login coming soon.`;
  });
});

passwordToggle.addEventListener("click", () => {
  const showingPassword = passwordInput.type === "text";
  passwordInput.type = showingPassword ? "password" : "text";
  passwordToggle.setAttribute("aria-label", showingPassword ? "Show password" : "Hide password");
});
