
// ======================================
// BIENVENIDA
// ======================================

const welcome = document.getElementById("welcome");
const enterButton = document.getElementById("enter");

if (welcome && enterButton) {
  enterButton.addEventListener("click", () => {
    welcome.classList.add("hidden");
    document.body.classList.add("entered");

    startParticles();
  });
}


// ======================================
// PARTÍCULAS FLOTANTES
// ======================================

function startParticles() {
  const container = document.getElementById("particles");

  if (!container) return;

  const symbols = ["🍓", "♡", "✦", "🩷", "✨"];

  function createParticle() {
    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "%";

    particle.style.fontSize =
      (12 + Math.random() * 17) + "px";

    particle.style.animationDuration =
      (8 + Math.random() * 8) + "s";

    container.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 17000);
  }

  createParticle();

  setInterval(createParticle, 850);
}


// ======================================
// ANIMACIÓN AL DESPLAZARSE
// ======================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  revealElements.forEach((element) => {
    element.classList.add("visible");
  });

}


// ======================================
// LOS TRES REINOS DE DANTE
// ======================================

const realms = document.querySelectorAll(".realm");
const realmDetail = document.getElementById("realmDetail");

const realmStories = {

  inferno: {
    title: "🔥 El Infierno",
    text: "El viaje comienza en un bosque oscuro. Dante se enfrenta a sus temores y atraviesa círculos donde descubre las consecuencias de las decisiones humanas. Es el primer paso de una transformación."
  },

  purgatorio: {
    title: "⛰️ El Purgatorio",
    text: "Después de las sombras llega la posibilidad de cambiar. En esta montaña, las almas avanzan poco a poco, aprendiendo, dejando atrás sus cargas y acercándose a una nueva esperanza."
  },

  paraiso: {
    title: "✨ El Paraíso",
    text: "Finalmente llega la luz. Guiado por Beatriz, Dante contempla un mundo de armonía, belleza y amor. El viaje termina con una de las ideas más hermosas de la obra: el amor como fuerza que mueve el universo."
  }

};

realms.forEach((realm) => {

  realm.addEventListener("click", () => {

    const selected = realm.dataset.realm;
    const story = realmStories[selected];

    if (!story || !realmDetail) return;

    realms.forEach((item) => {
      item.classList.remove("active");
    });

    realm.classList.add("active");

    realmDetail.innerHTML = `
      <span>${story.title}</span>
      <p>${story.text}</p>
    `;

  });

});


// ======================================
// CARTA INTERACTIVA
// ======================================

const envelope = document.getElementById("envelope");
const openLetterButton = document.getElementById("openLetter");
const secret = document.getElementById("secret");

let letterOpened = false;
let secretRevealed = false;

if (envelope && openLetterButton && secret) {

  openLetterButton.addEventListener("click", () => {

    if (!letterOpened) {

      envelope.classList.add("open");

      letterOpened = true;

      openLetterButton.textContent =
        "Hay algo más que quiero contarte ♡";

      setTimeout(() => {
        envelope.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 350);

      return;
    }

    if (!secretRevealed) {

      secret.classList.add("visible");

      secretRevealed = true;

      openLetterButton.textContent =
        "Gracias por llegar hasta aquí 🍓";

      setTimeout(() => {
        secret.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 350);

    }

  });

}
