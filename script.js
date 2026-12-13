"use strict";

const field = id => document.getElementById(id);
console.log("Лабораторная работа № 7. Введение в JavaScript");

function show(id, text) {
  field(id).textContent = text;
  console.log(text);
}

function calculate() {
  const a = field("first").valueAsNumber;
  const b = field("second").valueAsNumber;
  const str = field("word").value;

  show("letters", "Верхний регистр\n" + str.toUpperCase() +
    "\n\nНижний регистр\n" + str.toLowerCase());

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    for (const id of ["math", "rectangle", "teams"]) {
      field(id).textContent = "Введите оба числа.";
    }
    return;
  }

  console.log("a =", a, "b =", b);
  const sum = a + b;
  const error = "Деление на ноль невозможно";
  show("math", [
    "a + b = " + sum,
    "a − b = " + (a - b),
    "a × b = " + (a * b),
    "a / b = " + (b === 0 ? error : a / b),
    "a % b = " + (b === 0 ? error : a % b),
    "a ** b = " + (a ** b),
    "a² = " + (a ** 2),
    "b² = " + (b ** 2)
  ].join("\n"));

  // Задание 1. Площадь и периметр.
  show("rectangle", a > 0 && b > 0
    ? "Площадь — " + (a * b) + ", периметр — " + (2 * sum) + "."
    : "Длины сторон должны быть положительными.");

  // Задание 2. Целая часть частного и остаток.
  show("teams", Number.isSafeInteger(a) && Number.isSafeInteger(b) && a >= 0 && b > 0
    ? "Полных команд — " + Math.floor(a / b) + ", осталось человек — " + (a % b) + "."
    : "Нужны целые числа, a ≥ 0 и b > 0.");
}

field("values").addEventListener("input", calculate);
field("values").addEventListener("submit", event => event.preventDefault());
calculate();
