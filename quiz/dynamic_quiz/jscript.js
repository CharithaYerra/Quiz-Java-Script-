const quizData = [
  {
    question: "What does HTML stand for?",
    a: "Hypertext Markup Language",
    b: "Hypertext Markdown Language",
    c: "Hyperloop Machine Language",
    d: "Helicopters Terminals Motorboats Lamborginis",
    correct: "a",
  },
  {
    question: "What year was JavaScript launched?",
    a: "1996",
    b: "1995",
    c: "1994",
    d: "none of the above",
    correct: "b",
  },
  {
    question: "Which of the following are closures in JavaScript?",
    a: "Variables",
    b: "Functions",
    c: "Objects",
    d: "All the above",
    correct: "d",
  },
  {
    question: "Which of the following is a NoSQL database?",
    a: "Node",
    b: "Vue",
    c: "React",
    d: "Cassandra",
    correct: "d",
  }
];

const quiz = document.getElementById("quiz");
const answerElements = document.querySelectorAll(".answer");
const questionElement = document.getElementById("question");
const op1 = document.getElementById("text1");
const op2 = document.getElementById("text2");
const op3 = document.getElementById("text3");
const op4 = document.getElementById("text4");
const Button = document.getElementById("button");

let currentQuestion = 0;
let score = 0;

loadQuiz();
loadButton();

function loadQuiz() {
  deselectAnswers();
  
  const currentQuiz = quizData[currentQuestion];
  questionElement.innerText = currentQuiz.question;
  op1.innerText = currentQuiz.a;
  op2.innerText = currentQuiz.b;
  op3.innerText = currentQuiz.c;
  op4.innerText = currentQuiz.d;
}

function loadButton(){
    if(currentQuestion<quizData.length-1){
        Button.innerText="Next";
    }
    else {

        Button.innerText="Submit";

    }
}

function deselectAnswers() {
  for(el of answerElements)
    { el.checked = false};
}

function getSelected() {
  let answer;
 for(el of  answerElements) {
    if (el.checked) {
      answer = el.id;
    }
  }
  return answer;
}

Button.addEventListener("click", () => {
  const answer = getSelected();
  if (answer) {
    if (answer === quizData[currentQuestion].correct) {
      score++;
    }
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuiz();
loadButton();


    } else {
      quiz.innerHTML = `
        <h2>You answered ${score} out of ${quizData.length} correctly</h2>
        <button onclick="location.reload()">Restart</button>
      `;
    }
  } 
  else {
    alert("Please select an answer!");
  }
});
