const googleButton = document.querySelector(".google-button");
const loginMessage = document.querySelector(".login-message");
const backgroundVideo = document.querySelector(".bg-video");

googleButton.addEventListener("click", () => {
  console.log("Google login placeholder clicked");
  loginMessage.textContent = "Google login coming soon.";
});

backgroundVideo.addEventListener("error", () => {
  document.body.classList.add("video-failed");
});

backgroundVideo.querySelector("source").addEventListener("error", () => {
  document.body.classList.add("video-failed");
});
