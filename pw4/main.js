// URL сторінки GitHub Pages: https://chonkamaksym.github.io/ip_labs/pw4/
'use strict';

const output = document.querySelector('#console-output');
const hint = document.querySelector('#console-hint');
let nextEntityId = 1;

function Entity(type) {
  this.type = type;
  this.id = nextEntityId++;
}

Entity.prototype.getSummary = function () {
  return this.type + ' №' + this.id;
};

function Product(name, price, category) {
  Entity.call(this, 'Товар');
  if (!name || !category || !Number.isFinite(price) || price < 0) {
    throw new Error('Для товару потрібні назва, категорія та невід’ємна ціна.');
  }
  this.name = name;
  this.price = price;
  this.category = category;
}

Product.prototype = Object.create(Entity.prototype);
Product.prototype.constructor = Product;

Product.prototype.getDetails = function () {
  return this.name + ' (' + this.category + ') — ' + formatPrice(this.price);
};

function Order() {
  Entity.call(this, 'Замовлення');
  this.products = [];
}

Order.prototype = Object.create(Entity.prototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product) {
  if (!(product instanceof Product)) {
    throw new TypeError('До замовлення можна додати лише об’єкт Product.');
  }
  this.products.push(product);
  return this;
};

Order.prototype.getTotal = function () {
  return this.products.reduce((sum, product) => sum + product.price, 0);
};

Object.defineProperty(Order.prototype, 'total', {
  get: function () {
    return this.getTotal();
  }
});

Order.prototype.getDetails = function () {
  const names = this.products.length
    ? this.products.map((product) => product.name).join(', ')
    : 'товарів немає';
  return names + ' — разом ' + formatPrice(this.total);
};

function Customer(name) {
  Entity.call(this, 'Покупець');
  if (!name) {
    throw new Error('Потрібно вказати ім’я покупця.');
  }
  this.name = name;
  this.orders = [];
}

Customer.prototype = Object.create(Entity.prototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
  if (!(order instanceof Order)) {
    throw new TypeError('Покупцю можна додати лише об’єкт Order.');
  }
  this.orders.push(order);
  return this;
};

Customer.prototype.viewOrders = function () {
  if (this.orders.length === 0) {
    return 'У покупця ' + this.name + ' поки немає замовлень.';
  }
  return this.orders.map((order, index) =>
    (index + 1) + ') ' + order.getDetails()
  ).join('\n');
};

function formatPrice(value) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 2
  }).format(value);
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

function runDemo() {
  console.group('Практична робота №4 · Онлайн-магазин');
  output.replaceChildren();
  hint.hidden = true;

  const laptop = new Product('Ноутбук', 25999, 'Електроніка');
  const mouse = new Product('Миша', 899, 'Аксесуари');
  const book = new Product('JavaScript: довідник', 550, 'Книги');

  const firstOrder = new Order();
  firstOrder.addProduct(laptop).addProduct(mouse);

  const secondOrder = new Order();
  secondOrder.addProduct(book);

  const customer = new Customer('Максим');
  customer.addOrder(firstOrder).addOrder(secondOrder);

  console.log('Товари:', laptop.getDetails(), mouse.getDetails(), book.getDetails());
  console.log('Сума першого замовлення:', formatPrice(firstOrder.total));
  console.log('Замовлення покупця:\n' + customer.viewOrders());
  console.log('Спільний успадкований метод:', laptop.getSummary(), firstOrder.getSummary(), customer.getSummary());

  printBlock('Товари', [
    laptop.getDetails(),
    mouse.getDetails(),
    book.getDetails()
  ].join('\n'));
  printBlock('Перше замовлення', firstOrder.getDetails());
  printBlock('Сума першого замовлення', formatPrice(firstOrder.total));
  printBlock('Замовлення покупця ' + customer.name, customer.viewOrders());
  printBlock('Спільний метод Entity.prototype.getSummary()', [
    laptop.getSummary(),
    firstOrder.getSummary(),
    customer.getSummary()
  ].join('\n'));

  console.groupEnd();
}

document.querySelector('#run-demo').addEventListener('click', runDemo);

document.querySelector('#clear-output').addEventListener('click', () => {
  output.replaceChildren();
  hint.hidden = false;
  console.clear();
});

window.onlineStore = { Entity, Product, Order, Customer };
window.runPractical4Demo = runDemo;