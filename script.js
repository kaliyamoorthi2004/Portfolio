// Typing Effect
const roles = ["A Creative Web Developer", "A Front-End Enthusiast", "A Tech Explorer"];
let index = 0, charIndex = 0, isDeleting = false;

const roleElement = document.querySelector(".hero-content p");

function typeEffect() {
  const current = roles[index];
  const updatedText = isDeleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  roleElement.textContent = updatedText;

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000); // pause before deleting
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index = (index + 1) % roles.length;
    setTimeout(typeEffect, 300);
  } else {
    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Load tsParticles background
tsParticles.load("hero-bg", {
  background: { color: { value: "transparent" } },
  particles: {
    number: { value: 30 },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    move: { enable: true, speed: 1 }
  }
});
// When particles load, show hero content
tsParticles.load("hero-bg", {
  background: { color: { value: "transparent" } },
  particles: {
    number: { value: 30 },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    move: { enable: true, speed: 1 }
  }
}).then(() => {
  document.querySelector('.hero-content').style.opacity = '1';
});
