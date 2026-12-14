// URL сторінки GitHub Pages: https://chonkamaksym.github.io/ip_labs/lab11/
'use strict';

const output = document.querySelector('#console-output');
const hint = document.querySelector('#console-hint');

function findMax(a, b) {
  return a > b ? a : b;
}

const subtract = function (a, b) {
  return a - b;
};

const sqrt = (n) => Math.sqrt(n);

function geometricProgression(n, a, r) {
  if (n === 0) return 0;
  return a + geometricProgression(n - 1, a * r, r);
}

function createDivider(divisor) {
  return function (number) {
    return number / divisor;
  };
}

function processSet(set, callback) {
  set.forEach((element) => {
    callback(element);
  });
}

function begin(title) {
  console.group('ЛР №11 · ' + title);
  const heading = document.createElement('h3');
  heading.textContent = title;
  output.append(heading);
  hint.hidden = true;
}

function print(label, value, isError = false) {
  const row = document.createElement('p');
  row.className = 'output-row' + (isError ? ' error' : '');
  const key = document.createElement('span');
  key.className = 'output-key';
  key.textContent = label;
  const result = document.createElement('code');
  result.textContent = String(value);
  row.append(key, result);
  output.append(row);
}

function printBlock(label, value) {
  const row = document.createElement('div');
  row.className = 'output-row';
  const key = document.createElement('p');
  key.className = 'output-key';
  key.textContent = label;
  const result = document.createElement('pre');
  result.textContent = value;
  row.append(key, result);
  output.append(row);
}

function finish() {
  console.groupEnd();
}

function readNumber(message) {
  const raw = prompt(message);
  if (raw === null) return null;
  const value = Number(raw.trim());
  if (raw.trim() === '' || !Number.isFinite(value)) {
    alert('Введіть коректне скінченне число.');
    return null;
  }
  return value;
}

function readPositiveInteger(message, max = 500) {
  const raw = prompt(message);
  if (raw === null) return null;
  const value = Number(raw.trim());
  if (!Number.isInteger(value) || value < 1 || value > max) {
    alert('Введіть ціле число від 1 до ' + max + '.');
    return null;
  }
  return value;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return String(value);
  return String(Number(value.toPrecision(12)));
}

function cancelled() {
  print('Результат', 'Введення скасовано або некоректне.', true);
  finish();
}

function runFindMax() {
  begin('Завдання 1. Максимум із двох чисел');
  const a = readNumber('Введіть перше число a:');
  if (a === null) return cancelled();
  const b = readNumber('Введіть друге число b:');
  if (b === null) return cancelled();

  const result = findMax(a, b);
  console.log('findMax(' + a + ', ' + b + ') = ' + result);
  print('Максимальне число', formatNumber(result));
  finish();
}

function runSubtract() {
  begin('Завдання 2. Функціональний вираз subtract');
  const a = readNumber('Введіть число a:');
  if (a === null) return cancelled();
  const b = readNumber('Введіть число b:');
  if (b === null) return cancelled();

  const result = subtract(a, b);
  console.log('subtract(' + a + ', ' + b + ') = ' + result);
  print('Результат віднімання', formatNumber(result));
  finish();
}

function runSqrt() {
  begin('Завдання 3. Квадратний корінь');
  const n = readNumber('Введіть невід’ємне число n:');
  if (n === null) return cancelled();
  if (n < 0) {
    alert('Квадратний корінь із від’ємного числа не обчислюється у множині дійсних чисел.');
    print('Помилка', 'Число n має бути невід’ємним.', true);
    finish();
    return;
  }

  const result = sqrt(n);
  console.log('sqrt(' + n + ') = ' + result);
  print('Квадратний корінь', formatNumber(result));
  finish();
}

function runProgression() {
  begin('Завдання 4. Рекурсивна геометрична прогресія');
  const n = readPositiveInteger('Введіть кількість членів n (1–500):');
  if (n === null) return cancelled();
  const a = readNumber('Введіть перший член a:');
  if (a === null) return cancelled();
  const r = readNumber('Введіть знаменник прогресії r:');
  if (r === null) return cancelled();

  const result = geometricProgression(n, a, r);
  console.log('geometricProgression(' + n + ', ' + a + ', ' + r + ') = ' + result);
  print('Сума перших ' + n + ' членів', formatNumber(result));
  finish();
}

function runDivider() {
  begin('Завдання 5. Замикання createDivider');
  const divisor = readNumber('Введіть дільник:');
  if (divisor === null) return cancelled();
  if (divisor === 0) {
    alert('Дільник не може дорівнювати нулю.');
    print('Помилка', 'Ділення на нуль не визначене.', true);
    finish();
    return;
  }

  const divide = createDivider(divisor);
  const number = readNumber('Введіть число для ділення:');
  if (number === null) return cancelled();
  const result = divide(number);
  console.log('createDivider(' + divisor + ')(' + number + ') = ' + result);
  print('Результат ділення', formatNumber(result));
  finish();
}

function runProcessSet() {
  begin('Завдання 6*. Колбек для множини Set');
  const values = new Set([1, 2, 3, 4]);
  const doubled = [];
  processSet(values, (element) => {
    doubled.push(element * 2);
  });

  console.log('Початкова множина:', [...values]);
  console.log('Результат колбека:', doubled);
  printBlock('Початкова множина Set', [...values].join(', '));
  printBlock('Подвоєні значення після колбека', doubled.join(', '));
  finish();
}

const actions = {
  findMax: runFindMax,
  subtract: runSubtract,
  sqrt: runSqrt,
  progression: runProgression,
  divider: runDivider,
  processSet: runProcessSet
};

document.querySelectorAll('[data-run]').forEach((button) => {
  button.addEventListener('click', () => actions[button.dataset.run]());
});

document.querySelector('#clear-output').addEventListener('click', () => {
  output.replaceChildren();
  hint.hidden = false;
  console.clear();
});

window.lab11Functions = { findMax, subtract, sqrt, geometricProgression, createDivider, processSet };
window.runLab11 = actions;
