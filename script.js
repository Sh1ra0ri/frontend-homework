// Массив вопросов и правильных ответов
const quiz = [
  {
    question: "Какой цвет небо?",
    options: ["1. Красный", "2. Синий", "3. Зеленый"],
    correctAnswer: 2 // номер правильного ответа
  },
  {
    question: "Сколько дней в неделе?",
    options: ["1. Шесть", "2. Семь", "3. Восемь"],
    correctAnswer: 2
  },
  {
    question: "Сколько у человека пальцев на одной руке?",
    options: ["1. Четыре", "2. Пять", "3. Шесть"],
    correctAnswer: 2
  }
];

function startQuiz() {
  let correctCount = 0;

  for (let i = 0; i < quiz.length; i++) {
    const answer = prompt(
      quiz[i].question + "\n" + quiz[i].options[0] + "\n" + quiz[i].options[1] + "\n" + quiz[i].options[2]
    );

    if (Number(answer) === quiz[i].correctAnswer) {
      correctCount++;
    }
  }

  alert("Правильных ответов: " + correctCount);
}

// Игра «Угадай число»
function startGuessNumber() {
  const secretNumber = Math.floor(Math.random() * 100) + 1;
  let guess;

  while (guess !== secretNumber) {
    const answer = prompt("Угадайте число от 1 до 100");

    // Нажали «Отмена» — игра прекращается
    if (answer === null) {
      return;
    }

    guess = Number(answer);

    if (guess > secretNumber) {
      alert("Загаданное число меньше");
    } else if (guess < secretNumber) {
      alert("Загаданное число больше");
    }
  }

  alert("Вы угадали! Загаданное число: " + secretNumber);
}

// Игра «Простая арифметика»
function startArithmetic() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const operation = Math.floor(Math.random() * 4);
  let task;
  let correctAnswer;

  if (operation === 0) {
    task = a + " + " + b;
    correctAnswer = a + b;
  } else if (operation === 1) {
    task = a + " - " + b;
    correctAnswer = a - b;
  } else if (operation === 2) {
    task = a + " * " + b;
    correctAnswer = a * b;
  } else {
    // Делим произведение на b, чтобы ответ был целым числом
    task = a * b + " / " + b;
    correctAnswer = a;
  }

  const answer = prompt("Решите пример: " + task);

  if (Number(answer) === correctAnswer) {
    alert("Верно!");
  } else {
    alert("Ошибка. Правильный ответ: " + correctAnswer);
  }
}

// Игра «Переверни текст»
function startReverseText() {
  const text = prompt("Введите текст, который нужно перевернуть");

  if (text === null) {
    return;
  }

  const reversedText = text.split("").reverse().join("");
  alert("Перевернутый текст: " + reversedText);
}

// Игра «Камень, ножницы, бумага»
function startRockPaperScissors() {
  const choices = ["камень", "ножницы", "бумага"];
  const answer = prompt("Ваш выбор: камень, ножницы или бумага?");

  // Нажали «Отмена» — игра прекращается
  if (answer === null) {
    return;
  }

  const userChoice = answer.toLowerCase();

  if (userChoice !== "камень" && userChoice !== "ножницы" && userChoice !== "бумага") {
    alert("Нужно ввести: камень, ножницы или бумага");
    return;
  }

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  let result;

  if (userChoice === computerChoice) {
    result = "Ничья";
  } else if (
    (userChoice === "камень" && computerChoice === "ножницы") ||
    (userChoice === "ножницы" && computerChoice === "бумага") ||
    (userChoice === "бумага" && computerChoice === "камень")
  ) {
    result = "Победа!";
  } else {
    result = "Поражение";
  }

  alert("Ваш выбор: " + userChoice + "\nВыбор компьютера: " + computerChoice + "\n" + result);
}

// Связь игр с сайтом: кнопки «Играть!» в карточках блока «Мини-игры»
const guessButton = document.querySelector('[data-game="guess"]');
const arithmeticButton = document.querySelector('[data-game="arithmetic"]');
const reverseButton = document.querySelector('[data-game="reverse"]');
const rockPaperScissorsButton = document.querySelector('[data-game="rock-paper-scissors"]');
const quizButton = document.querySelector('[data-game="quiz"]');

guessButton.addEventListener("click", function (event) {
  event.preventDefault();
  startGuessNumber();
});

arithmeticButton.addEventListener("click", function (event) {
  event.preventDefault();
  startArithmetic();
});

reverseButton.addEventListener("click", function (event) {
  event.preventDefault();
  startReverseText();
});

rockPaperScissorsButton.addEventListener("click", function (event) {
  event.preventDefault();
  startRockPaperScissors();
});

quizButton.addEventListener("click", function (event) {
  event.preventDefault();
  startQuiz();
});
