let theLightIsOn = false;

//Den är extra function inte nödvändigt bara test js
function getName() {
  const input = document.getElementById("username");
  return input.value.trim() || "Finger"; // fallback om inget namn skrivs
}


function sayHello() {
  const name = getName();
  const status = theLightIsOn ? "Ljuset är släckt" : "Du kan tända ljuset!";
  alert("Hello " + name + "! " + status);
}

function turnOnTheLight() {
  theLightIsOn = true;
  updateVisual();
  alert("Ljuset är tänt");
}

function turnOffTheLight() {
  theLightIsOn = false;
  updateVisual();
  alert("Ljuset är släckt");
}

function toggleTheLight() {
  theLightIsOn = !theLightIsOn;
  updateVisual();
  alert(theLightIsOn ? "Ljuset är tänt" : "Ljuset är släckt");
}

function showLightStatus() {
  alert(theLightIsOn ? "Ljuset är tänt" : "Ljuset är släckt");
}

function updateVisual() {
  document.body.style.backgroundColor = theLightIsOn ? "#ffeb3b" : "#222";
  document.body.style.color = theLightIsOn ? "#000" : "#fff";
}
