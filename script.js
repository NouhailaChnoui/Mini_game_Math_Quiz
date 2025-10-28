const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextButton = document.getElementById('next');

let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionIndex = 0;

const generateQuestions = (num) => {
    const questions = [];
    for (let i = 0; i < num; i++) {
        const num1 = Math.floor(Math.random() * 20) + 1;
        const num2 = Math.floor(Math.random() * 20) + 1;
        const correctAnswer = num1 + num2;
        const options = [
            correctAnswer,
            correctAnswer + Math.floor(Math.random() * 3) + 1,
            correctAnswer - Math.floor(Math.random() * 3) - 1,
            correctAnswer + Math.floor(Math.random() * 5) + 2,
        ];
        options.sort(() => Math.random() - 0.5);  // Shuffle options
        questions.push({
            question: `What is ${num1} + ${num2}?`,
            options: options,
            answer: options.indexOf(correctAnswer)
        });
    }
    return questions;
};

const questions = generateQuestions(100);

function startGame() {
    score = 0;
    questionIndex = 0;
    nextButton.classList.add('hidden');
    getNewQuestion();
}

function getNewQuestion() {
    if (questionIndex >= questions.length) {
        alert(`Quiz complete! Your score: ${score}`);
        return;
    }

    currentQuestion = questions[questionIndex++];
    questionEl.innerText = currentQuestion.question;

    optionsEl.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option');
        button.addEventListener('click', () => selectOption(index));
        optionsEl.appendChild(button);
    });

    acceptingAnswers = true;
}

function selectOption(selectedIndex) {
    if (!acceptingAnswers) return;

    acceptingAnswers = false;
    const correct = selectedIndex === currentQuestion.answer;

    if (correct) {
        score++;
    }

    getNewQuestion();
}

nextButton.addEventListener('click', () => {
    nextButton.classList.add('hidden');
    getNewQuestion();
});

startGame();
