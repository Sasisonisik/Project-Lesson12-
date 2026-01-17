const open = document.querySelector(".open");
const close = document.querySelector(".close");
const bckdr = document.querySelector(".bckdr");
const model = document.querySelector(".model");

open.addEventListener("click", function () {
  bckdr.classList.remove("hidden");
  setTimeout(function () {
    bckdr.classList.add("visual");
    model.classList.add("modvi");
  }, 10);
});

close.addEventListener("click", function () {
  bckdr.classList.remove("visual");
  model.classList.remove("modvi");
  setTimeout(function () {
    bckdr.classList.add("hidden");
  }, 1000);
});
