console.log('js'.toUpperCase());

function filterStrings(arr, str) {
    return arr.filter(item => item.toLowerCase().startsWith(str.toLowerCase()));
}

console.log(filterStrings(['JavaScript', 'Java', 'Python', 'JSON'], 'ja'));

console.log(Math.floor(32.58884));
console.log(Math.ceil(32.58884));
console.log(Math.round(32.58884));

console.log(Math.min(52, 53, 49, 77, 21, 32));
console.log(Math.max(52, 53, 49, 77, 21, 32));

function randomNumber() {
    console.log(Math.floor(Math.random() * 10) + 1);
}

randomNumber();

function randomArray(num) {
    const arr = [];
    for (let i = 0; i < num / 2; i++) {
        arr.push(Math.floor(Math.random() * (num + 1)));
    }
    return arr;
}

console.log(randomArray(10));

function randomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomInRange(1, 10));

console.log(new Date());

const currentDate = new Date();
currentDate.setDate(currentDate.getDate() + 73);
console.log(currentDate);

function formatDate(date) {
    const days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

    return `Дата: ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} — это ${days[date.getDay()]}. Время: ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
}

console.log(formatDate(new Date()));
