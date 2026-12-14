const btnConvert = document.getElementById("btn");
const inputNumber = document.getElementById("number");
const lengthP = document.getElementById("pMeter");
const volumeP = document.getElementById("pLiter");
const massP = document.getElementById("pKilo");

const meter = 1;
const liter = 1;
const kilogram = 1;
const feet = 3.281;
const gallon = 3.78541;
const pound = 2.204;

const isMetric = true;

btnConvert.addEventListener("click", function () {
  let inputValue = inputNumber.value;
  let a = converterToImperial(inputValue, "meter");
  let b = converterToMetric(inputValue, "feet");
  let c = converterToImperial(inputValue, "liter");
  let d = converterToMetric(inputValue, "gallon");
  let e = converterToImperial(inputValue, "kilogram");
  let f = converterToMetric(inputValue, "pound");

  lengthP.textContent = `${inputValue} meters = ${a} feet | ${inputValue} feet = ${b} meters`;
  volumeP.textContent = `${inputValue} liters = ${c} gallons | ${inputValue} gallons = ${d} liters`;
  massP.textContent = `${inputValue} kilos = ${e} pounds | ${inputValue} pounds = ${f} kilos`;
});

function converterToImperial(value, unit) {
  if (unit === "meter") {
    return parseFloat(value * feet).toFixed(3);
  } else if (unit === "liter") {
    return parseFloat(value / gallon).toFixed(3);
  } else if (unit === "kilogram") {
    return parseFloat(value * pound).toFixed(3);
  }
}

function converterToMetric(value, unit) {
  if (unit === "feet") {
    return value * 0.3048;
  } else if (unit === "gallon") {
    return value * 3.78541;
  } else if (unit === "pound") {
    return value * 0.4535924;
  }
}
