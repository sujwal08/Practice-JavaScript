const box = document.getElementById("myBox");

function addRed() {
  box.classList.add("red");
}
function removeRed() {
  box.classList.remove("red");
}
function toggleRound() {
  box.classList.toggle("round");
}
function toggleShadow() {
  box.classList.toggle("shadow");
}
function checkClass() {
  if (box.classList.contains("red")) {
    alert("Box has red class");
  } else {
    alert("Box doen't have red class");
  }
}
