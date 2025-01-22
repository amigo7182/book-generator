// Questionnaire Logic
const questions = {
    mother: [
      "What is your mother's name?",
      "What are some cherished memories with your mother?",
      "What are her most unique qualities?",
      "How has she influenced your life?",
      "Describe a time she supported you.",
      "What do you want to express to her through this book?",
    ],
    father: [
      "What is your father's name?",
      "What are some cherished memories with your father?",
      "What are his most unique qualities?",
      "How has he influenced your life?",
      "Describe a time he supported you.",
      "What do you want to express to him through this book?",
    ],
    // Add more relationships...
  };
  
  let currentQuestionIndex = 0;
  let currentRelationship = "";
  const answers = {};
  
  document.getElementById("relationship").addEventListener("change", (e) => {
    currentRelationship = e.target.value;
    currentQuestionIndex = 0;
    showNextQuestion();
  });
  
  document.getElementById("next-question").addEventListener("click", () => {
    saveAnswer();
    currentQuestionIndex++;
    showNextQuestion();
  });
  
  function showNextQuestion() {
    const container = document.getElementById("questions-container");
    if (currentRelationship && currentQuestionIndex < questions[currentRelationship].length) {
      container.innerHTML = `<p>${questions[currentRelationship][currentQuestionIndex]}</p>
        <textarea id="answer-input"></textarea>`;
    } else {
      container.innerHTML = "<p>All questions answered!</p>";
    }
  }
  
  function saveAnswer() {
    const input = document.getElementById("answer-input");
    if (input) {
      const question = questions[currentRelationship][currentQuestionIndex];
      answers[question] = input.value;
    }
  }
  
  // Photo Upload
  document.getElementById("photo-input").addEventListener("change", (e) => {
    const files = Array.from(e.target.files);
    const preview = document.getElementById("photo-preview");
    preview.innerHTML = ""; // Clear previous previews
  
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = document.createElement("img");
        img.src = reader.result;
        preview.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  });
  
  // Submit Book
  document.getElementById("submit-book").addEventListener("click", () => {
    const bookContent = document.getElementById("book-content");
    bookContent.innerHTML = "<h3>Your Book:</h3>" + JSON.stringify(answers, null, 2);
  });
  