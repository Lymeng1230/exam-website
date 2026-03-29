const questions = [
  {
    question: "What is the capital of Cambodia?",
    answers: ["Phnom Penh", "Siem Reap", "Battambang", "Kampot"],
    correct: 0
  },
  {
    question: "What is 5 + 3?",
    answers: ["6", "7", "8", "9"],
    correct: 2
  },
  {
    question: "Where is Angkor Wat located?",
    answers: ["Phnom Penh", "Siem Reap", "Kampot", "Takeo"],
    correct: 1
  },
  {
    question: "What is the official language of Cambodia?",
    answers: ["English", "French", "Khmer", "Chinese"],
    correct: 2
  },
  {
    question: "What is the highest mountain in Cambodia?",
    answers: ["Phnom Aural", "Bokor Mountain", "Phnom Tbeng", "Phnom Krom"],
    correct: 0
  }
];

let current = 0;
let score = 0;
let selectedAnswers = new Array(questions.length).fill(null);

// TIMER 1 hour
let time = 3600;
setInterval(() => {
  time--;
  document.getElementById("timer").innerText =
    "Time: " + Math.floor(time/60) + ":" + (time%60);

  if (time <= 0) submitExam();
}, 1000);

// Load question
function load(){
  document.getElementById("question").innerText =
    (current + 1) + ". " + questions[current].question;

  const div = document.getElementById("answers");
  div.innerHTML = "";

  questions[current].answers.forEach((a,i)=>{
    const btn = document.createElement("button");
    btn.innerText = a;
    btn.className = "answer-btn";
    btn.style.color = "black";

    // highlight selected
    if(selectedAnswers[current] === i){
      btn.style.background = "#D4AF37";
      btn.style.color = "white";
    }

    btn.onclick = ()=>{
      selectedAnswers[current] = i;
      load();
    };

    div.appendChild(btn);
  });

  // Show/Hide buttons
  document.getElementById("backBtn").style.display =
    current === 0 ? "none" : "inline-block";

  document.getElementById("nextBtn").style.display =
    current === questions.length - 1 ? "none" : "inline-block";

  document.getElementById("submitBtn").style.display =
    current === questions.length - 1 ? "inline-block" : "none";
}

// Navigation
function next(){
  if(current < questions.length - 1){
    current++;
    load();
  }
}

function back(){
  if(current > 0){
    current--;
    load();
  }
}

// Submit
function submitExam(){
  score = 0;

  questions.forEach((q,i)=>{
    if(selectedAnswers[i] === q.correct){
      score++;
    }
  });

  fetch("/submit",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      student_id: localStorage.getItem("student_id"),
      name: localStorage.getItem("name"),
      gender: localStorage.getItem("gender"),
      school: localStorage.getItem("school"),
      score: score
    })
  });

  alert("Submitted! Your score: " + score);
  window.location = "index.html";
}

// Start
load();