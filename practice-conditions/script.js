"use strict";
{
  const input = prompt("Завдання 1. Введіть ціле число:");
  if (input === null) {
    console.log("Введення скасовано");
  } else if (input.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const num = Number(input);
    if (Number.isNaN(num) || !Number.isInteger(num)) {
      console.log("Потрібно ввести ціле число");
    } else if (num % 2 === 0) {
      console.log(`Число ${num} парне`);
    } else {
      console.log(`Число ${num} непарне`);
    }
  }
}
{
  const input = prompt("Завдання 2. Введіть число:");
  if (input === null) {
    console.log("Введення скасовано");
  } else if (input.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const num = Number(input);
    if (Number.isNaN(num)) {
      console.log("Потрібно ввести число");
    } else if (num > 0) {
      console.log(`Число ${num} додатне`);
    } else if (num < 0) {
      console.log(`Число ${num} від'ємне`);
    } else {
      console.log("Це нуль");
    }
  }
}
{
  const in1 = prompt("Завдання 3. Введіть перше число:");
  const in2 = prompt("Завдання 3. Введіть друге число:");
  if (in1 === null || in2 === null) {
    console.log("Введення скасовано");
  } else if (in1.trim() === "" || in2.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const a = Number(in1);
    const b = Number(in2);
    if (Number.isNaN(a) || Number.isNaN(b)) {
      console.log("Потрібно ввести коректні числа");
    } else if (a > b) {
      console.log(`Більше число: ${a}`);
    } else if (b > a) {
      console.log(`Більше число: ${b}`);
    } else {
      console.log("Числа рівні");
    }
  }
}
{
  const input = prompt("Завдання 4. Введіть оцінку (1–12):");
  if (input === null) {
    console.log("Введення скасовано");
  } else if (input.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const grade = Number(input);
    if (Number.isNaN(grade) || !Number.isInteger(grade) || grade < 1 || grade > 12) {
      console.log("Оцінка має бути цілим числом від 1 до 12");
    } else if (grade <= 3) {
      console.log("Початковий рівень");
    } else if (grade <= 6) {
      console.log("Середній рівень");
    } else if (grade <= 9) {
      console.log("Достатній рівень");
    } else {
      console.log("Високий рівень");
    }
  }
}
{
  const input = prompt("Завдання 5. Введіть номер місяця (1–12):");
  if (input === null) {
    console.log("Введення скасовано");
  } else if (input.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const month = Number(input);
    if (Number.isNaN(month) || !Number.isInteger(month) || month < 1 || month > 12) {
      console.log("Такого місяця немає");
    } else if (month === 12 || month === 1 || month === 2) {
      console.log("Зима");
    } else if (month >= 3 && month <= 5) {
      console.log("Весна");
    } else if (month >= 6 && month <= 8) {
      console.log("Літо");
    } else {
      console.log("Осінь");
    }
  }
}
{
  const input = prompt("Завдання 6. Введіть температуру повітря (°C):");
  if (input === null) {
    console.log("Введення скасовано");
  } else if (input.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const t = Number(input);
    if (Number.isNaN(t)) {
      console.log("Потрібно ввести число");
    } else if (t < -10) {
      console.log("Дуже холодно, краще залишитися вдома");
    } else if (t <= 0) {
      console.log("Зимова куртка, шапка й рукавиці");
    } else if (t <= 10) {
      console.log("Демісезонна куртка");
    } else if (t <= 20) {
      console.log("Светр або вітровка");
    } else {
      console.log("Футболка");
    }
  }
}
{
  const input = prompt("Завдання 7. Введіть рік:");
  if (input === null) {
    console.log("Введення скасовано");
  } else if (input.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const year = Number(input);
    if (Number.isNaN(year) || !Number.isInteger(year) || year <= 0) {
      console.log("Введіть коректний рік");
    } else {
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      console.log(isLeap ? `${year} — високосний рік` : `${year} — звичайний рік`);
    }
  }
}
{
  const input = prompt("Завдання 8. Введіть ваш вік:");
  if (input === null) {
    console.log("Введення скасовано");
  } else if (input.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const age = Number(input);
    if (Number.isNaN(age) || age < 0) {
      console.log("Введіть коректний вік");
    } else {
      const isWeekend = confirm("Сьогодні вихідний день?");
      const isStudent = confirm("Ви студент?");
      const basePrice = isWeekend ? 200 : 150;
      if (age < 6) {
        console.log("Ціна квитка: 0 грн (безкоштовно)");
      } else {
        let discount = 0;
        if ((age >= 6 && age <= 17) || age >= 60) {
          discount = 0.30;
        } else if (isStudent) {
          discount = 0.20;
        }
        const finalPrice = basePrice * (1 - discount);
        console.log(`Ціна квитка: ${finalPrice} грн`);
      }
    }
  }
}
{
  const CORRECT_LOGIN = "student";
  const CORRECT_PASS = "js2026";
  const loginInput = prompt("Завдання 9. Введіть логін:");
  if (loginInput === null) {
    console.log("Вхід скасовано");
  } else if (loginInput.trim() === "") {
    console.log("Логін не може бути порожнім");
  } else if (loginInput.trim().toLowerCase() !== CORRECT_LOGIN) {
    console.log("Користувача не знайдено");
  } else {
    const passInput = prompt("Введіть пароль:");
    if (passInput === null) {
      console.log("Вхід скасовано");
    } else if (passInput === CORRECT_PASS) {
      console.log(`Вітаємо, ${CORRECT_LOGIN}!`);
    } else {
      console.log("Неправильний пароль");
    }
  }
}
{
  const inA = prompt("Завдання 10. Сторона a:");
  const inB = prompt("Завдання 10. Сторона b:");
  const inC = prompt("Завдання 10. Сторона c:");
  if (inA === null || inB === null || inC === null) {
    console.log("Введення скасовано");
  } else if (inA.trim() === "" || inB.trim() === "" || inC.trim() === "") {
    console.log("Ви нічого не ввели");
  } else {
    const a = Number(inA);
    const b = Number(inB);
    const c = Number(inC);
    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      console.log("Сторони мають бути додатними числами");
    } else if (a + b <= c || a + c <= b || b + c <= a) {
      console.log("Трикутник з такими сторонами не існує");
    } else {
      let type = "";
      if (a === b && b === c) {
        type = "Рівносторонній трикутник";
      } else if (a === b || a === c || b === c) {
        type = "Рівнобедрений трикутник";
      } else {
        type = "Різносторонній трикутник";
      }
      const isRight = (a * a + b * b === c * c) || (a * a + c * c === b * b) || (b * b + c * c === a * a);
      console.log(isRight ? `${type}, прямокутний` : type);
    }
  }
}
{
  const inCount = prompt("Завдання 11. Кількість товарів:
