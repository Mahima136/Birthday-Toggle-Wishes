const toggle = document.getElementById("birthdayToggle");

const wish = document.getElementById("wish");

toggle.addEventListener("change", function () {
  if (toggle.checked) {
    wish.style.display = "block";
  } else {
    wish.style.display = "none";
  }
});
