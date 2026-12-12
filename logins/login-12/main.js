const card = document.querySelector(".card");

document.querySelectorAll(".switch-btn").forEach((button) => {
  button.addEventListener("click", () => card.classList.toggle("login"));
});
