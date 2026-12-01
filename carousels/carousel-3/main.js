const fruits = [
  { name: "Pear", logo: "var(--pear-logo)" },
  { name: "Apple", logo: "var(--apple-logo)" },
  { name: "Exotic", logo: "var(--exotic-logo)" },
];

const container = document.querySelector(".section-container");
const sections = document.querySelectorAll(".section");
const labels = document.querySelector(".cane-labels");
const title = document.querySelector(".h1");
const logo = document.querySelector(".logo");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");

const step = 100 / sections.length;
const ease = "power3.inOut";

let current = 0;
let isAnimating = false;

const setButtons = () => {
  prevButton.style.display = current === 0 ? "none" : "block";
  nextButton.style.display = current === sections.length - 1 ? "none" : "block";
};

const goTo = (index) => {
  if (isAnimating || index < 0 || index > sections.length - 1) return;

  isAnimating = true;
  current = index;

  const fruit = fruits[current];
  const incoming = sections[current].querySelectorAll(".fruit-image");

  gsap
    .timeline({ defaults: { duration: 0.8, ease } })
    // released with the track rather than the timeline, so the trailing image
    // stagger does not hold the next click back
    .to(
      container,
      { xPercent: -step * current, onComplete: () => (isAnimating = false) },
      0,
    )
    .to(labels, { xPercent: -step * current }, 0)
    .to(title, { opacity: 0, y: 60, duration: 0.3, ease: "power2.in" }, 0)
    .set(title, { textContent: fruit.name })
    .set(logo, { color: fruit.logo, onComplete: setButtons })
    .fromTo(
      title,
      { opacity: 0, y: -60 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
    )
    .fromTo(
      incoming,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.07 },
      "<",
    );
};

prevButton.addEventListener("click", () => goTo(current - 1));
nextButton.addEventListener("click", () => goTo(current + 1));

setButtons();
