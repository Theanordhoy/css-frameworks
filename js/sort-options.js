const sortButton = document.getElementById("sortOptionsButton");
const sortOptions = document.getElementById("sortOptions");

sortButton.addEventListener("click", function () {
  sortOptions.classList.toggle("hidden");
});
