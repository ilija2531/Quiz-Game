const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-button");
const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");
const progressBar = document.getElementById("progress");

const quizQuestions = [

    {
        question: "What nationality is Lewis Hamiton from?",
        answers: [
            { text: "German", correct: false},
            { text: "British", correct: true},
            { text: "French", correct: false},
            { text: "Spanish", correct: false},
        ],
    },

    {
        question: "What planet do humans live on?",
        answers: [
            { text: "Jupiter", correct: false},
            { text: "Mars", correct: false},
            { text: "Earth", correct: true},
            { text: "Mercury", correct: false},
        ],
    },

    {
        question: "What is the capital of Jamaica?",
        answers: [
            { text: "Castries", correct: false},
            { text: "Santo Domingo", correct: false},
            { text: "Porto Novo", correct: false},
            { text: "Kingston", correct: true},
        ],
    },

    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false},
            { text: "Indian Ocean", correct: false},
            { text: "Arctic Ocean", correct: false},
            { text: "Pacific Ocean", correct: true},
        ],
    },

    {
        question: "Who is the president of Russia?",
        answers: [
            { text: "Vladimir Putin", correct: true},
            { text: "Dmitry Medvedev", correct: false},
            { text: "Boris Yeltsin", correct: false},
            { text: "Mikhail Gorbachev", correct: false},
        ],
    },

    {
        question: "What sport does Neil Robertson play?",
        answers: [
            { text: "Football", correct: false},
            { text: "Cricket", correct: false},
            { text: "Snooker", correct: true},
            { text: "Tennis", correct: false},
        ],
    },

    {
        question: "In what city are the Niagara Falls located?",
        answers: [
            { text: "Toronto", correct: false},
            { text: "Niagara Falls", correct: true},
            { text: "Montreal", correct: false},
            { text: "Vancouver", correct: false},
        ],
    },

    {
        question: "What programming language is mostly used for data science?",
        answers: [
            { text: "Python", correct: true},
            { text: "Java", correct: false},
            { text: "JavaScript", correct: false},
            { text: "C++", correct: false},
        ],
    },

    {
        question: "What was the name of the first crew that climbed on the moon?",
        answers: [
            { text: "Apollo 11", correct: true},
            { text: "Apollo 12", correct: false},
            { text: "Apollo 13", correct: false},
            { text: "Apollo 14", correct: false},
        ],
    },

    {
        question: "Where was Albert Einstein born?",
        answers: [
            { text: "Ulm, Germany", correct: true},
            { text: "Berlin, Germany", correct: false},
            { text: "Zurich, Switzerland", correct: false},
            { text: "Vienna, Austria", correct: false},
        ],
    },

    {
        question: "Who is the current Ski Jumping World Cup champion?",
        answers: [
            { text: "Kamil Stoch", correct: false},
            { text: "Daniel Tschofenig", correct: true},
            { text: "Stefan Kraft", correct: false},
            { text: "Ryoyu Kobayashi", correct: false},
        ],
    },

    {
        question: "What was Felix Baumgartner famous for?",
        answers: [
            { text: "Skydiving from the stratosphere", correct: true},
            { text: "Climbing Mount Everest", correct: false},
            { text: "Swimming across the English Channel", correct: false},
            { text: "Base jumping from skyscrapers", correct: false},
        ],
    },

    {
        question: "Who is the reigning Formula 1 World Champion?",
        answers: [
            { text: "Lewis Hamilton", correct: false},
            { text: "Max Verstappen", correct: true},
            { text: "Sebastian Vettel", correct: false},
            { text: "Fernando Alonso", correct: false},
        ],
    },

]


let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = 10;
maxScoreSpan.textContent = 10;




function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz () {
    shuffleArray(quizQuestions);

    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion();
}




function showQuestion () {
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / 10) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")

        button.dataset.correct = answer.correct

        button.addEventListener("click", selectAnswer)

        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if (answersDisabled) return

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }

    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(()=> {
        currentQuestionIndex++;

        if(currentQuestionIndex < 10) {
            showQuestion();
        } else{
            showResults();
        }
    }, 1000)
}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    
    startQuiz();
}