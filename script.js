const themeButton = document.getElementById("theme-btn");

themeButton.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){
    themeButton.textContent = "IRON MAN";
  }

  else{
    themeButton.textContent = "TONY STARK";
  }

});


const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 12;
    const rotateY = (x - centerX) / 12;

    card.style.transform =
    `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform =
    "rotateX(0) rotateY(0) scale(1)";

  });

});


/* SPACETIME EFFECT */

document.addEventListener("mousemove", (e) => {

  const x = e.clientX;
  const y = e.clientY;

  document.body.style.setProperty("--x", `${x}px`);
  document.body.style.setProperty("--y", `${y}px`);

  /* Background warp */

  const moveX =
  (x / window.innerWidth - 0.5) * 25;

  const moveY =
  (y / window.innerHeight - 0.5) * 25;

  document.body.style.backgroundPosition =
  `${50 + moveX}% ${50 + moveY}%`;

  /* Page tilt */

  const rotateY =
  (x / window.innerWidth - 0.5) * 4;

  const rotateX =
  -(y / window.innerHeight - 0.5) * 4;

  document.body.style.transform =
  `perspective(1200px)
   rotateX(${rotateX}deg)
   rotateY(${rotateY}deg)`;

});


/* RESET */

document.addEventListener("mouseleave", () => {

  document.body.style.transform =
  `perspective(1200px)
   rotateX(0deg)
   rotateY(0deg)`;

});

/* GOOGLE ANTI GRAVITY STYLE */

const gravityElements =
document.querySelectorAll(
".card, .hero-btn, nav a, .logo"
);

gravityElements.forEach((el) => {

  el.classList.add("gravity");

  el.addEventListener("click", () => {

    const randomX =
    (Math.random() - 0.5) * 600;

    const randomY =
    (Math.random() - 0.5) * 600;

    const rotate =
    (Math.random() - 0.5) * 720;

    el.style.transform =
    `translate(${randomX}px, ${randomY}px)
     rotate(${rotate}deg)
     scale(0.8)`;

    el.style.opacity = "0.3";

    setTimeout(() => {

      el.style.transform =
      "translate(0px,0px) rotate(0deg) scale(1)";

      el.style.opacity = "1";

    }, 1200);

  });

});