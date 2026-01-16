// Trivia CLI Game
// Student: Max Kiama
// Description: Simple command line trivia game built with JavaScript

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Personal welcome message
console.log("🎯 Welcome to Max Kiama's Trivia Game!");
console.log("Answer the questions by typing a number.");
console.log("You have 10 seconds for each question.\n");

// Questions array (array requirement)
const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Markup Language"
    ],
    answer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript"],
    answer: 2
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let timer;

// Function to start the game
function startGame() {
  askQuestion();
}

// Function to ask questions one by one
function askQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];

  console.log(`\nQuestion ${currentQuestion + 1}: ${q.question}`);

  q.options.forEach((option, index) => {
    console.log(`${index + 1}. ${option}`);
  });

  startTimer();

  rl.question("Your answer (number): ", (userInput) => {
    clearTimeout(timer);

    const userAnswer = parseInt(userInput);

    if (userAnswer === q.answer) {
      console.log("✅ Correct!");
      score++;
    } else {
      console.log("❌ Wrong answer.");
    }

    currentQuestion++;
    askQuestion();
  });
}

// Timer function (async requirement)
function startTimer() {
  timer = setTimeout(() => {
    console.log("\n⏰ Time is up!");
    currentQuestion++;
    askQuestion();
  }, 10000);
}

// Function to end the game
function endGame() {
  console.log("\n🎉 Game Over!");
  console.log(`Max Kiama, your final score is ${score}/${questions.length}`);
  console.log("Thanks for playing. Keep learning JavaScript 💻🔥");
  rl.close();
}

// Start the game ONCE
startGame();
