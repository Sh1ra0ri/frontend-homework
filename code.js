function minNumber(a, b) {
    return a < b ? a : b;
}

function checkNumber(n) {
    return n % 2 === 0 ? 'Число четное' : 'Число нечетное';
}

function showSquare(n) {
    console.log(n ** 2);
}

function getSquare(n) {
    return n ** 2;
}

function correctAge() {
    let age = Number(prompt('Сколько вам лет?'));

    if (age < 0) {
        return 'Вы ввели неправильное значение';
    } else if (age >= 0 && age <= 12) {
        return 'Привет, друг!';
    } else if (age >= 13) {
        return 'Добро пожаловать!';
    }
}

alert(correctAge());

function multiply(a, b) {
    a = Number(a);
    b = Number(b);

    if (isNaN(a) || isNaN(b)) {
        return 'Одно или оба значения не являются числом';
    }

    return a * b;
}

function cubeNumber() {
    let n = prompt('Введите число');

    if (n === null || n.trim() === '' || isNaN(Number(n))) {
        return 'Переданный параметр не является числом';
    }

    n = Number(n);

    return `${n} в кубе равняется ${n ** 3}`;
}

for (let i = 0; i <= 10; i++) {
    console.log(cubeNumber());
}

const circle1 = {
    radius: 5,

    getArea() {
        return Math.PI * this.radius ** 2;
    },

    getPerimeter() {
        return 2 * Math.PI * this.radius;
    }
};

const circle2 = {
    radius: 10,

    getArea() {
        return Math.PI * this.radius ** 2;
    },

    getPerimeter() {
        return 2 * Math.PI * this.radius;
    }
};