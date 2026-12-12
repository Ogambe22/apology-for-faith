const response = document.getElementById("response");

document.getElementById("yesBtn").addEventListener("click", () => {
    response.textContent = "Thank you for hearing me, Faith. ❤️";
});

document.getElementById("noBtn").addEventListener("click", () => {
    response.textContent = "I understand. Thank you for being honest with me. 💛";
});
