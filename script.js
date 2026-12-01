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

// Связь игры с сайтом: кнопка «Играть!» в карточке «Простая викторина»
const quizButton = document.querySelector('[data-game="quiz"]');

quizButton.addEventListener("click", function (event) {
  event.preventDefault();
  startQuiz();
});
