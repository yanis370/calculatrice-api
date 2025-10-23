function addition(a, b) {
  return a + b;
}

function soustraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    return "Division par zéro n'est pas permise.";
  } else {
    return a / b;
  }
}
function puissance(a, b) {
  return a ** b;
}

module.exports = {
  addition,
  soustraction,
  multiplication,
  puissance,
  division
};