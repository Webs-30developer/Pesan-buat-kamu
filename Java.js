const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

messageInput.addEventListener("input", () => {
  if (messageInput.value.length >= 3) {
    sendBtn.style.display = "inline-block";
  } else {
    sendBtn.style.display = "none";
  }
});

sendBtn.addEventListener("click", () => {
  sendBtn.innerText = "💖 Terkirim!";
  sendBtn.style.background = "#ff69b4";
});