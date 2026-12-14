// URL сторінки на GitHub: https://github.com/ChonkaMaksym/ip_labs/blob/main/lab10/index.html
'use strict';

const output = document.querySelector('#console-output');
const hint = document.querySelector('#console-hint');

function begin(title) {
  console.group('ЛР №10 · ' + title);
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
  result.textContent = value;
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

function askPositiveInteger(message, max = 1000) {
  const raw = prompt(message);
  if (raw === null) return null;
  const value = Number(raw.trim());
  if (!Number.isInteger(value) || value < 1 || value > max) {
    alert('Введіть ціле число від 1 до ' + max + '.');
    return null;
  }
  return value;
}

function askFiniteNumber(message) {
  const raw = prompt(message);
  if (raw === null) return null;
  const value = Number(raw.trim());
  if (raw.trim() === '' || !Number.isFinite(value)) {
    alert('Введіть коректне скінченне число.');
    return null;
  }
  return value;
}

function runMatrix() {
  begin('Завдання 1. Шахова матриця');
  const n = askPositiveInteger('Введіть розмір матриці n (1–100):', 100);
  if (n === null) {
    print('Результат', 'Введення скасовано або некоректне.', true);
    finish();
    return;
  }

  const matrix = [];
  for (let row = 0; row < n; row++) {
    const values = [];
    for (let column = 0; column < n; column++) {
      values.push((row + column) % 2 === 0 ? 1 : 0);
    }
    matrix.push(values.join(' '));
  }

  const result = matrix.join('\n');
  console.log('Матриця ' + n + ' × ' + n + ':\n' + result);
  printBlock('Матриця ' + n + ' × ' + n, result);
  finish();
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return String(value);
  return String(Number(value.toPrecision(12)));
}

function runProgression() {
  begin('Завдання 2. Геометрична прогресія');
  const a = askFiniteNumber('Введіть перший елемент a:');
  if (a === null) {
    print('Результат', 'Введення скасовано або некоректне.', true);
    finish();
    return;
  }

  const r = askFiniteNumber('Введіть співвідношення r:');
  if (r === null) {
    print('Результат', 'Введення скасовано або некоректне.', true);
    finish();
    return;
  }

  const n = askPositiveInteger('Введіть кількість членів n (1–1000):');
  if (n === null) {
    print('Результат', 'Введення скасовано або некоректне.', true);
    finish();
    return;
  }

  let term = a;
  let sum = 0;
  const terms = [];
  for (let i = 0; i < n; i++) {
    terms.push(formatNumber(term));
    sum += term;
    term *= r;
  }

  console.log('Члени ряду:', terms.join(', '));
  console.log('Сума ряду:', formatNumber(sum));
  printBlock('Числовий ряд', terms.join(' + '));
  print('Сума ряду', formatNumber(sum));
  finish();
}

function runCalculator() {
  begin('Завдання 3. Калькулятор');
  let calculations = 0;

  while (true) {
    const rawOperation = prompt('Введіть операцію (+, -, *, /, %) або end для виходу:');
    if (rawOperation === null) {
      print('Результат', 'Калькулятор завершено.');
      break;
    }

    const operation = rawOperation.trim().toLowerCase();
    if (operation === 'end') {
      print('Результат', 'Введено end. Калькулятор завершено.');
      console.log('Калькулятор завершено. Кількість обчислень:', calculations);
      break;
    }

    if (!['+', '-', '*', '/', '%'].includes(operation)) {
      const message = 'Невідома операція: ' + operation;
      alert(message + '. Спробуйте ще раз.');
      print('Помилка', message, true);
      continue;
    }

    const first = askFiniteNumber('Введіть перше число:');
    if (first === null) {
      print('Результат', 'Введення скасовано. Калькулятор завершено.');
      break;
    }

    const second = askFiniteNumber('Введіть друге число:');
    if (second === null) {
      print('Результат', 'Введення скасовано. Калькулятор завершено.');
      break;
    }

    let result;
    switch (operation) {
      case '+':
        result = first + second;
        break;
      case '-':
        result = first - second;
        break;
      case '*':
        result = first * second;
        break;
      case '/':
        if (second === 0) {
          alert('Ділити на нуль не можна. Спробуйте ще раз.');
          print('Помилка', 'Ділення на нуль.', true);
          continue;
        }
        result = first / second;
        break;
      case '%':
        if (second === 0) {
          alert('Ділити на нуль не можна. Спробуйте ще раз.');
          print('Помилка', 'Остача від ділення на нуль не визначена.', true);
          continue;
        }
        result = first % second;
        break;
    }

    calculations++;
    const equation = formatNumber(first) + ' ' + operation + ' ' + formatNumber(second) + ' = ' + formatNumber(result);
    console.log(equation);
    print('Обчислення ' + calculations, equation);
    alert(equation);
  }

  finish();
}

const actions = {
  matrix: runMatrix,
  progression: runProgression,
  calculator: runCalculator
};

document.querySelectorAll('[data-run]').forEach((button) => {
  button.addEventListener('click', () => actions[button.dataset.run]());
});

document.querySelector('#clear-output').addEventListener('click', () => {
  output.replaceChildren();
  hint.hidden = false;
  console.clear();
});

window.runLab10 = actions;
