const googleButton = document.querySelector(".google-button");
const loginMessage = document.querySelector(".login-message");
const backgroundVideo = document.querySelector(".bg-video");
const videoSource = backgroundVideo.querySelector("source");

googleButton.addEventListener("click", () => {
  console.log("Google login placeholder clicked");
  loginMessage.textContent = "Google login coming soon.";
});

backgroundVideo.addEventListener("canplay", () => {
  document.body.classList.add("video-ready");
});

backgroundVideo.addEventListener("error", () => {
  document.body.classList.add("video-failed");
});

videoSource.addEventListener("error", () => {
  document.body.classList.add("video-failed");
});
