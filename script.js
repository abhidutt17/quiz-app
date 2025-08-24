const questions = [
    {
      question: "What is the capital of France?",
      options: ["Paris", "London", "Berlin", "Madrid"],
      correct: 0
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correct: 1
    },
    {
      question: "Who wrote the play 'Romeo and Juliet'?",
      options: ["William Shakespeare", "Charles Dickens", "Leo Tolstoy", "Mark Twain"],
      correct: 0
    },
    {
      question: "What is the largest mammal in the world?",
      options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
      correct: 1
    },
    {
      question: "Which gas do plants absorb during photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      correct: 2
    },
    {
      question: "In which year did India gain independence?",
      options: ["1942", "1947", "1950", "1952"],
      correct: 1
    },
    {
      question: "What is the chemical symbol for water?",
      options: ["H2", "H2O", "O2", "HO2"],
      correct: 1
    },
    {
      question: "Who is known as the father of computers?",
      options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"],
      correct: 1
    },
    {
      question: "Which continent is the Sahara Desert located in?",
      options: ["Asia", "Africa", "Australia", "South America"],
      correct: 1
    },
    {
      question: "What is the square root of 64?",
      options: ["6", "7", "8", "9"],
      correct: 2
    }
  ];
  
  const questionText = document.getElementById("question-text");
  const optionsList = document.getElementById("options-list");
  const questionNumber = document.getElementById("question-number");
  const scoreBoard = document.getElementById("score");
  const nextButton = document.getElementById("next-btn");
  const prevButton = document.getElementById("previous-btn");
  const submitButton = document.getElementById("submit");
  const quizContainer = document.getElementById("quiz-container");
  
  let currentQuestionIndex = 0;
  let score = 0;
  let selectedOption = null;
  let answered = false;
  
  function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
  }
  
  function loadQuestion() {
    resetState();
    let q = questions[currentQuestionIndex];
    questionText.innerText = q.question;
  
    q.options.forEach((option, index) => {
      let li = document.createElement("li");
      li.innerText = option;
      li.classList.add("option");
      li.addEventListener("click", () => selectOption(index, li));
      optionsList.appendChild(li);
    });
  
    questionNumber.innerText = `Question: ${currentQuestionIndex + 1}/${questions.length}`;
    scoreBoard.innerText = `Score: ${score}`;
  }
  
  function resetState() {
    optionsList.innerHTML = "";
    selectedOption = null;
    answered = false;
    submitButton.disabled = false;
  }
  
  function selectOption(index, li) {
    if (answered) return; // prevent re-selecting
    selectedOption = index;
  
    // highlight selection
    document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
    li.classList.add("selected");
  }
  
  function submitAnswer() {
    if (selectedOption === null || answered) return;
  
    answered = true;
    let correctIndex = questions[currentQuestionIndex].correct;
    let optionElements = document.querySelectorAll(".option");
  
    optionElements.forEach((opt, i) => {
      opt.classList.add(i === correctIndex ? "correct" : "wrong");
      opt.style.pointerEvents = "none"; // lock clicks
    });
  
    if (selectedOption === correctIndex) {
      score++;
      scoreBoard.innerText = `Score: ${score}`;
    }
  
    submitButton.disabled = true;
  }
  
  function showScore() {
    // Hide the quiz content and show score display
    document.getElementById("quiz-content").style.display = "none";
    document.getElementById("btn-container").style.display = "none";
    
    // Create score display
    const scoreDisplay = document.createElement("div");
    scoreDisplay.id = "score-display";
    scoreDisplay.innerHTML = `
      <h2>Quiz Over!</h2>
      <p>Your Score: ${score} / ${questions.length}</p>
      <button id="play-again-btn">Play Again</button>
    `;
    quizContainer.appendChild(scoreDisplay);

    // Add event listener for the play again button
    document.getElementById("play-again-btn").addEventListener("click", function() {
      // Remove score display
      scoreDisplay.remove();
      // Show quiz content again
      document.getElementById("quiz-content").style.display = "block";
      document.getElementById("btn-container").style.display = "flex";
      // Restart the quiz
      startQuiz();
    });
  }
  
  nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex++;
      loadQuestion();
    } else {
      showScore();
    }
  });
  
  prevButton.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      loadQuestion();
    }
  });
  
  submitButton.addEventListener("click", submitAnswer);
  
  // first load
  startQuiz();