
const questions = [
    {
        question: "Which language is used to structure web pages?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "define", "int", "string"],
        answer: "var"
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        answer: "Netscape"
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["pop()", "shift()", "push()", "unshift()"],
        answer: "push()"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which symbol is used for strict equality in JavaScript?",
        options: ["=", "==", "===", "!="],
        answer: "==="
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>"
    },
    {
        question: "Which method converts JSON text into a JavaScript object?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: "JSON.parse()"
    },
    {
        question: "Which keyword is used to define a function in JavaScript?",
        options: ["method", "func", "function", "define"],
        answer: "function"
    }
];

const questionNumber = document.getElementById("questionNumber");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartBtn = document.getElementById("restartBtn");

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// Display Question
function displayQuestion() {
    answered = false;

    const currentQuestion = questions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    progressBar.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    questionText.textContent = currentQuestion.question;

    optionsContainer.innerHTML = "";
    feedback.textContent = "";
    feedback.style.color = "";

    nextBtn.disabled = true;

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");

        button.classList.add("option-btn");
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsContainer.appendChild(button);
    });

    nextBtn.textContent =
        currentQuestionIndex === questions.length - 1
            ? "Finish Quiz"
            : "Next Question";
}

// Select Answer
function selectAnswer(selectedButton, selectedAnswer) {
    if (answered) return;

    answered = true;

    const currentQuestion = questions[currentQuestionIndex];
    const optionButtons =
        optionsContainer.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === currentQuestion.answer) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer === currentQuestion.answer) {
        score++;

        feedback.textContent = "Correct! Great job!";
        feedback.style.color = "#28a765";
    } else {
        selectedButton.classList.add("wrong");

        feedback.textContent =
            `Incorrect! Correct answer: ${currentQuestion.answer}`;

        feedback.style.color = "#d13c3c";
    }

    scoreDisplay.textContent = `Score: ${score}`;
    nextBtn.disabled = false;
}

// Next Question
function nextQuestion() {
    if (!answered) return;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

// Show Final Result
function showResult() {
    quizCard.style.display = "none";
    resultCard.style.display = "block";

    progressBar.style.width = "100%";

    finalScore.textContent =
        `${score} / ${questions.length}`;

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent =
            "Perfect score! Outstanding performance!";
    } else if (percentage >= 70) {
        resultMessage.textContent =
            "Excellent work! You have great knowledge!";
    } else if (percentage >= 40) {
        resultMessage.textContent =
            "Good effort! Keep learning and improving!";
    } else {
        resultMessage.textContent =
            "Keep practicing! You will improve!";
    }
}

// Restart Quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answered = false;

    resultCard.style.display = "none";
    quizCard.style.display = "block";

    displayQuestion();
}

// Event Listeners
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Initialize Quiz
displayQuestion();
