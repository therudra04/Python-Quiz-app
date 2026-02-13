const questions = [
    {
        question:
            "Which of the following is a valid way to comment a single line in Python?",
        answers: [
            { text: "// This is a comment", correct: "false" },
            { text: "# This is a comment", correct: "true" },
            { text: "< !-- This is a comment -->", correct: "false" },
            { text: "/* This is a comment */", correct: "false" },
        ],
    },
    {
        question:
            "What is the result of the following expression in Python: 5 + 2 * 3 ?",
        answers: [
            { text: "21", correct: "false" },
            { text: "17", correct: "false" },
            { text: "11", correct: "true" },
            { text: "1", correct: "false" },
        ],
    },
    {
        question:
            "What will be the output of the following code snippet?\na = 5\nb = 2\nprint(a // b)",
        answers: [
            { text: "2", correct: "true" },
            { text: "2.5", correct: "false" },
            { text: "2.0", correct: "false" },
            { text: "3", correct: "false" },
        ],
    },
    {
        question:
            "Which of the following is the correct type conversion for converting a floating-point number to an integer in Python?",
        answers: [
            { text: "int(float_num)", correct: "true" },
            { text: "integer(float_num)", correct: "false" },
            { text: "float_to_int(float_num)", correct: "false" },
            { text: "convert_int(float_num)", correct: "false" },
        ],
    },
    {
        question: "What is returned by math.ceil(3.4)?",
        answers: [
            { text: "3", correct: "false" },
            { text: "4.0", correct: "false" },
            { text: "3.0", correct: "false" },
            { text: "4", correct: "true" },
        ],
    },
    {
        question:
            "Which of the following is the truncation division operator in Python?",
        answers: [
            { text: "|", correct: "false" },
            { text: "//", correct: "true" },
            { text: "/", correct: "false" },
            { text: "%", correct: "false" },
        ],
    },
    {
        question:
            "Which one of the following is not a keyword in Python language?",
        answers: [
            { text: "pass", correct: "false" },
            { text: "eval", correct: "true" },
            { text: "assert", correct: "false" },
            { text: "nonlocal", correct: "false" },
        ],
    },
    {
        question: "To add a new element to a list we use which Python command?",
        answers: [
            { text: "li.addEnd(5)", correct: "false" },
            { text: "li.addLast(5)", correct: "false" },
            { text: "li.append(5)", correct: "true" },
            { text: "li.add(5)", correct: "false" },
        ],
    },
    {
        question:
            "On assigning a value to a variable inside a function, it automatically becomes a global variable.",
        answers: [
            { text: "True", correct: "false" },
            { text: "False", correct: "true" },
        ],
    },
    {
        question: "Which of the following is not a type of inheritance?",
        answers: [
            { text: "Double-level", correct: "true" },
            { text: "Multi-level", correct: "false" },
            { text: "Single-level", correct: "false" },
            { text: "Multiple", correct: "false" },
        ],
    },
];

const questionElement = document.querySelector("#questions");
const answerButtons = document.querySelector(".answers");
const nextButton = document.querySelector(".next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next →";
    showQuestion();
}

function showQuestion() {
    resetState()
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    }
    else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block"
}

function handleNextButton(){
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }
    else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    }
    else {
        startQuiz();
    }
})

startQuiz()
