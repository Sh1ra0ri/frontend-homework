const arr1 = [1, 5, 4, 10, 0, 3];

for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
    if (arr1[i] === 10) {
        break;
    }
}

const arr2 = [1, 5, 4, 10, 0, 3];
console.log(arr2.indexOf(4));

const arr3 = [1, 3, 5, 10, 20];
console.log(arr3.join(' '));

const arr4 = [];

for (let i = 0; i < 3; i++) {
    arr4[i] = [];

    for (let j = 0; j < 3; j++) {
        arr4[i].push(1);
    }
}

console.log(arr4);

const arr5 = [1, 1, 1];
arr5.push(2, 2, 2);
console.log(arr5);

const arr6 = [9, 8, 7, 'a', 6, 5];
arr6.sort((a, b) => a - b);
const result6 = arr6.filter(item => item !== 'a');
console.log(result6);

const arr7 = [9, 8, 7, 6, 5];
const number = Number(prompt('Угадайте число'));

if (arr7.includes(number)) {
    alert('Угадал');
} else {
    alert('Не угадал');
}

const str8 = 'abcdef';
console.log(str8.split('').reverse().join(''));

const arr9 = [[1, 2, 3], [4, 5, 6]];
console.log([...arr9[0], ...arr9[1]]);

const arr10 = [2, 5, 7, 3, 8];

for (let i = 0; i < arr10.length - 1; i++) {
    console.log(arr10[i] + arr10[i + 1]);
}

function getSquares(arr) {
    return arr.map(item => item ** 2);
}

console.log(getSquares([1, 2, 3, 4, 5]));

function getLengths(arr) {
    return arr.map(item => item.length);
}

console.log(getLengths(['Привет', 'Мир', 'JavaScript']));

function getNegativeNumbers(arr) {
    return arr.filter(item => item < 0);
}

console.log(getNegativeNumbers([1, -2, 3, -4, 5, -6]));

const arr14 = [];

for (let i = 0; i < 10; i++) {
    arr14.push(Math.floor(Math.random() * 11));
}

const evenNumbers = arr14.filter(item => item % 2 === 0);

console.log(arr14);
console.log(evenNumbers);

const arr15 = [];

for (let i = 0; i < 6; i++) {
    arr15.push(Math.floor(Math.random() * 10) + 1);
}

const average = arr15.reduce((sum, item) => sum + item, 0) / arr15.length;

console.log(arr15);
console.log(average);