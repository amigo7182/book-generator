// Questions to display
const questions = {
    mother: [
    "What is your mother's name?",
    "What are some cherished memories with your mother?",
    "What are her most unique qualities?",
    "How has she influenced your life?",
    "Describe a time she supported you.",
    "What do you want to express to her through this book?",
    "What were her biggest challenges as a mother?",
    "What is her proudest achievement?",
    "What traditions or habits has she passed down to you?",
    "What’s her favorite hobby or pastime?",
    "How does she show her love for her family?",
    "What do you want to express to her through this book?",
    ],
    father: [
      "What are some cherished memories with your father?",
      "What are his most unique qualities?",
      "How has he influenced your life?",
      "Describe a time he supported you.",
      "What do you want to express to him through this book?",
    ],
    girlfriend: [
      "What is you girflriend's name?",
      "What is a trip or destination you both dream of visiting?",
      "What is a moment when she made you feel truly understood?",
      "What is a story about her that you love to share with others?",
      "What is a hobby or skill she excels at?",
      "What is one way she shows her love for you?",
      "What is a time she surprised you in a special way?",
    ],
    // Add more relationships here...
  };
  
  let selectedRelationship = ""; // Holds the selected relationship
  let currentQuestionIndex = 0; 
  let answers = {};
  let generatedPages = [];
  let currentPage = 0;
  
  // DOM Elements
  const relationshipForm = document.getElementById("relationship-form");
  const relationshipSelect = document.getElementById("relationship-select");
  const startButton = document.getElementById("start-questionnaire");
  
  const questionsForm = document.getElementById("questions-form");
  const questionTitle = document.getElementById("question-title");
  const answerInput = document.getElementById("answer-input");
  const prevButton = document.getElementById("prev-button");
  const nextButton = document.getElementById("next-button");
  const progressBar = document.querySelector(".progress");
  const progressText = document.querySelector(".progress-text");
  
  const bookContainer = document.getElementById("book-container");
  const pageContent = document.getElementById("page-content");
  const editor = document.getElementById("editor");
  const prevPage = document.getElementById("prev-page");
  const nextPage = document.getElementById("next-page");
  const editToggle = document.getElementById("edit-toggle");
  
  // Start questionnaire after selecting relationship
  startButton.addEventListener("click", () => {
    selectedRelationship = relationshipSelect.value;
  
    if (!selectedRelationship) {
      alert("Please select a relationship to proceed.");
      return;
    }
  
    // Initialize answers and load the first question
    answers = {};
    loadQuestion(0);
  
    // Hide relationship form and show questionnaire
    relationshipForm.style.display = "none";
    questionsForm.style.display = "block";
  });
  
  // Load the current question
  function loadQuestion(index) {
    if (index < 0 || index >= questions[selectedRelationship].length) return;
  
    // Save the current answer
    const currentAnswer = answerInput.value.trim();
    answers[currentQuestionIndex] = currentAnswer;
  
    // Load the new question
    currentQuestionIndex = index;
    questionTitle.textContent = questions[selectedRelationship][currentQuestionIndex];
    answerInput.value = answers[currentQuestionIndex] || "";
  
    // Update progress bar
    const progressPercentage = ((currentQuestionIndex + 1) / questions[selectedRelationship].length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    progressText.textContent = `${currentQuestionIndex + 1} / ${questions[selectedRelationship].length}`;
  
    // Update navigation button states
    prevButton.disabled = currentQuestionIndex === 0;
    nextButton.textContent =
      currentQuestionIndex === questions[selectedRelationship].length - 1 ? "Finish" : "Next";
    nextButton.classList.toggle("finish", currentQuestionIndex === questions[selectedRelationship].length - 1);
  }
  
  // Handle "Next" button click
  nextButton.addEventListener("click", () => {
    if (currentQuestionIndex === questions[selectedRelationship].length - 1) {
      // Save the last answer
      answers[currentQuestionIndex] = answerInput.value.trim();
  
      // Generate book
      generateBook();
    } else {
      loadQuestion(currentQuestionIndex + 1);
    }
  });
  
  // Handle "Previous" button click
  prevButton.addEventListener("click", () => {
    loadQuestion(currentQuestionIndex - 1);
  });
  
  // Generate the book
  async function generateBook() {
    const prompt = `
      Let's imagine you are the best writer in the world and are tasked with writing a book about ${selectedRelationship}.
      The book should be highly descriptive, include multiple chapters, and aim for at least 80,000 words. Provide in-depth narratives, engaging dialogues, and vivid imagery.
      Write a book in a style such that it is addressed from me to my ${selectedRelationship}. 
      Start each chapter from a new line and make a chapter name as a header.
      Write a detailed, heartfelt 150-200 page book based on the following questions and answers:
      ${Object.entries(answers)
        .map(
          ([index, answer]) =>
            `Q: ${questions[selectedRelationship][index]}\nA: ${answer}\n`
        )
        .join("\n")}
    `;
  
    try {
      const response = await fetch("http://45.55.252.62/api/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });
  
      if (!response.ok) throw new Error("Failed to fetch response");
  
      const data = await response.json();
  
      if (data.choices && data.choices.length > 0) {
        const fullText = data.choices[0].message.content.trim();
        generatedPages = splitIntoPages(fullText, 2000); // ~2000 characters per page
        displayPage(0);
  
        questionsForm.style.display = "none";
        bookContainer.style.display = "block";
      } else {
        alert("No response from AI. Try again.");
      }
    } catch (error) {
      console.error("Error generating book:", error);
      alert("Failed to generate book. Please try again.");
    }
  }
  
  // Split the generated book into pages
  function splitIntoPages(text, pageSize) {
    const pages = [];
    const words = text.split(" ");
    let currentPageText = "";
  
    words.forEach((word) => {
      if (currentPageText.length + word.length + 1 > pageSize) {
        pages.push(currentPageText.trim());
        currentPageText = "";
      }
      currentPageText += `${word} `;
    });
  
    if (currentPageText.trim()) {
      pages.push(currentPageText.trim());
    }
  
    return pages;
  }
  
  // Display a specific page
  function displayPage(index) {
    if (index < 0 || index >= generatedPages.length) return;
  
    currentPage = index;
  
    pageContent.textContent = generatedPages[currentPage];
  
    // Update button states
    prevPage.disabled = currentPage === 0;
    nextPage.disabled = currentPage === generatedPages.length - 1;
  
    // Hide editor initially
    editor.style.display = "none";
    pageContent.style.display = "block";
  }
  
  // Handle page navigation
  prevPage.addEventListener("click", () => displayPage(currentPage - 1));
  nextPage.addEventListener("click", () => displayPage(currentPage + 1));
  
  // Handle editing
  editToggle.addEventListener("click", () => {
    if (editor.style.display === "none") {
      // Enter edit mode
      editor.value = generatedPages[currentPage];
      editor.style.display = "block";
      pageContent.style.display = "none";
      editToggle.textContent = "Save Changes";
    } else {
      // Save changes and exit edit mode
      generatedPages[currentPage] = editor.value;
      displayPage(currentPage);
      editToggle.textContent = "Edit Page";
    }
  });
  