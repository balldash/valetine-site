// Change this 👇
const crushName = "Kitten Paws 🐾";

const text = `Hey ${crushName}... I have something to ask you 🫶🏽`;
const typingElement = document.getElementById("typing");
const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const response = document.getElementById("response");

let index = 0;

// Typing animation
function typeText() {
  if (index < text.length) {
    typingElement.textContent += text.charAt(index);
    index++;
    setTimeout(typeText, 50);
  } else {
    question.classList.remove("hidden");
    buttons.classList.remove("hidden");
  }
}
typeText();

// Buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click", () => {
  response.textContent = "I knew you'd say yes 😌💖";
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});
