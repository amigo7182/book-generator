document.addEventListener("DOMContentLoaded", function () {
    const questionItems = document.querySelectorAll(".question-item");
    const questionCard = document.querySelector(".question-card");
    const prevArrow = questionCard.querySelector(".prev-arrow");
    const nextArrow = questionCard.querySelector(".next-arrow");
    const progressFill = document.querySelector(".progress-fill");
    const progressText = document.querySelector(".progress-text");
    const saveBtn = document.querySelector(".save-btn");
  
    let currentQuestionIndex = 0;
    let completedQuestions = new Set(); // Track completed questions
  
    // Complete questions array with all questions
    const questions = [
        {
          number: 1,
          text: "Introduce yourself: what is your name, to whom and why did you decide to dedicate this book?",
        },
        {
          number: 2,
          text: "How old was your father when you were born? Tell us about your birthday.",
        },
        {
          number: 3,
          text: 'The word "father" is only 6 letters. But what do they mean to you?',
        },
        {
          number: 4,
          text: "What does a father's love mean to you?",
        },
        {
          number: 5,
          text: "How do you express your love and gratitude to your father in your daily life?",
        },
        {
          number: 6,
          text: "What do you think your father values most about you?",
        },
        {
          number: 7,
          text: "What do you value most about your father? What are you grateful to him for?",
        },
        {
          number: 8,
          text: "How does your father react to your success?",
        },
        {
          number: 9,
          text: "How does your father react to your failures?",
        },
        {
          number: 10,
          text: "How has your attitude towards your father changed over time? How is it different from what it was like as a child?",
        },
        {
          number: 11,
          text: "What kind of support did your father give you when you went through difficult periods?",
        },
        {
          number: 12,
          text: "Tell us about the moment you first realized how much your father does for you.",
        },
        {
          number: 13,
          text: "Tell us about a time when your father showed unusual tolerance or understanding towards you.",
        },
        {
          number: 14,
          text: "Tell us about a time when your father showed incredible strength or courage.",
        },
        {
          number: 15,
          text: "If you could change one thing in your relationship, what would it be?",
        },
        {
          number: 16,
          text: "What life lesson from your father do you consider the most valuable? What advice has had the greatest impact on your life?",
        },
        {
          number: 17,
          text: "What's the best relationship advice you've gotten from your dad?",
        },
        {
          number: 18,
          text: "What important lessons did your dad teach you about friendship?",
        },
        {
          number: 19,
          text: "How did your father influence your life goals?",
        },
        {
          number: 20,
          text: "Describe how your father inspired you to become the person you are today.",
        },
        {
          number: 21,
          text: "How does your father influence your choice of career or hobbies?",
        },
        {
          number: 22,
          text: "Complete the statement: I am proud of my father because...",
        },
        {
          number: 23,
          text: "Complete the statement: He can be proud of me because...",
        },
        {
          number: 24,
          text: "What is the most important thing he taught you?",
        },
        {
          number: 25,
          text: "Tell us about a time when your father did something special for you that remains in your memory.",
        },
        {
          number: 26,
          text: "What did you do to make a good impression on your dad or make him proud?",
        },
        {
          number: 27,
          text: "Tell us about a situation when your father really surprised you.",
        },
        {
          number: 28,
          text: "How often do you confess your love to your father?",
        },
        {
          number: 29,
          text: 'When was the last time you told him "I love you"?',
        },
        {
          number: 30,
          text: "What was the most tender name he called you? How does he address you in everyday life?",
        },
        {
          number: 31,
          text: "What is the earliest memory you can remember of your father?",
        },
        {
          number: 32,
          text: "Describe a childhood moment with your father that still makes you smile.",
        },
        {
          number: 33,
          text: "Is there a special way your father showed his love as a child?",
        },
        {
          number: 34,
          text: "What story did your father most often tell you before bed?",
        },
        {
          number: 35,
          text: "What childhood activity or game did your father enjoy playing with you?",
        },
        {
          number: 36,
          text: "What item from your childhood does your father still keep, and why is it precious to him?",
        },
        {
          number: 37,
          text: "Is there a childhood habit that dad still remembers with a smile?",
        },
        {
          number: 38,
          text: "What childhood success or achievement does your father still remember?",
        },
        {
          number: 39,
          text: "What family trips or adventures did you organize with your father as a child?",
        },
        {
          number: 40,
          text: "How did your father celebrate your first steps, first word, first day of school?",
        },
        {
          number: 41,
          text: "What passion or hobby did you develop thanks to your father as a child?",
        },
        {
          number: 42,
          text: "The lullaby he sang to you as a child.",
        },
        {
          number: 43,
          text: "A game you often played with him as children.",
        },
        {
          number: 44,
          text: "What childhood behavior or habit of yours irritated him the most?",
        },
        {
          number: 45,
          text: "The most severe punishment you received from your father. And for what?",
        },
        {
          number: 46,
          text: "Did you have common traditions with your father as a child?",
        },
        {
          number: 47,
          text: "What tradition would you like to introduce into your family now?",
        },
        {
          number: 48,
          text: "Tell us about the funniest or most unusual memory you shared with your father.",
        },
        {
          number: 49,
          text: "What was the most memorable gift from your father for you and why?",
        },
        {
          number: 50,
          text: "What's the best gift you ever gave your dad and how did he react to it?",
        },
        {
            number: 51,
            text: "The best birthday your father ever gave you.",
          },
          {
            number: 52,
            text: "If you could go back in time and spend one day with your dad, what day would it be and why?",
          },
          {
            number: 53,
            text: "What is the biggest life lesson you've learned from your father?",
          },
          {
            number: 54,
            text: "How does your father create a sense of home and security?",
          },
          {
            number: 55,
            text: "How did your father teach you to be responsible and independent?",
          },
          {
            number: 56,
            text: "Which of your father's habits do you admire the most?",
          },
          {
            number: 57,
            text: "What unique traditions does your father maintain in the family?",
          },
          {
            number: 58,
            text: "What does your father always say about family values?",
          },
          {
            number: 59,
            text: "How does your father instill in you a sense of belonging and identity?",
          },
          {
            number: 60,
            text: "What does your father do to bring joy and excitement into your life?",
          },
          {
            number: 61,
            text: "How does your father feel about pets? Does he have a favorite?",
          },
          {
            number: 62,
            text: "How does your father teach you to value family and friendships?",
          },
          {
            number: 63,
            text: "Is there a family gathering or tradition that your father values most?",
          },
          {
            number: 64,
            text: "What heirlooms or items has your father passed down to you?",
          },
          {
            number: 65,
            text: "How did your father help you with school or personal projects?",
          },
          {
            number: 66,
            text: "Was there a subject your father particularly loved or struggled with in school?",
          },
          {
            number: 67,
            text: "How did your father react to your achievements in school?",
          },
          {
            number: 68,
            text: "Tell us about a school event where your father was especially proud of you.",
          },
          {
            number: 69,
            text: "Describe a school incident where your father had to step in to support or discipline you.",
          },
          {
            number: 70,
            text: "How did your father support you in studying for exams or preparing for challenges?",
          },
          {
            number: 71,
            text: "Did your father celebrate your milestones like graduation in a special way?",
          },
          {
            number: 72,
            text: "Name 5 words that describe your father.",
          },
          {
            number: 73,
            text: "What have you learned about your father from other people's stories?",
          },
          {
            number: 74,
            text: "What story does he always like to tell about his past?",
          },
          {
            number: 75,
            text: "How would you describe your father to a stranger?",
          },
          {
            number: 76,
            text: "What qualities do you share with your father? In what ways are you alike?",
          },
          {
            number: 77,
            text: "In what ways are you different from your father?",
          },
          {
            number: 78,
            text: "Tell us about the most significant promise you made to your father.",
          },
          {
            number: 79,
            text: "Is there any question you've always wanted to ask your father?",
          },
          {
            number: 80,
            text: "Is there a secret that your father doesn't know about?",
          },
          {
            number: 81,
            text: "Have you ever hidden something from your father to protect him or yourself?",
          },
          {
            number: 82,
            text: "What is something you would like to apologize to your father for?",
          },
          {
            number: 83,
            text: "What advice from your father did you ignore, but later realized he was right?",
          },
          {
            number: 84,
            text: "Describe the last time you made your father truly happy.",
          },
          {
            number: 85,
            text: "Describe a time when your father was really disappointed in you.",
          },
          {
            number: 86,
            text: "What topics do you and your father often disagree about?",
          },
          {
            number: 87,
            text: "What's the best way to make peace with your father after a disagreement?",
          },
          {
            number: 88,
            text: "Is there something you and your father will never see eye to eye on?",
          },
          {
            number: 89,
            text: "What is the funniest excuse you ever gave your father?",
          },
          {
            number: 90,
            text: "Tell us about a time when you did something mischievous and didn’t get caught.",
          },
          {
            number: 91,
            text: "Describe a moment when you realized your father was right, but you were too stubborn to admit it.",
          },
          {
            number: 92,
            text: "Is there something your father always teases you about?",
          },
          {
            number: 93,
            text: "Are there things you always tease your father about?",
          },
          {
            number: 94,
            text: "Was there a time when your father supported you even when he didn’t fully agree?",
          },
          {
            number: 95,
            text: "Is there something your father gave you that holds special meaning?",
          },
          {
            number: 96,
            text: "Name some of your friends or acquaintances that your father liked.",
          },
          {
            number: 97,
            text: "Name some of your friends or acquaintances that your father did not like.",
          },
          {
            number: 98,
            text: "What does your father worry about most when it comes to you?",
          },
          {
            number: 99,
            text: "Are there any places your father enjoys visiting frequently?",
          },
          {
            number: 100,
            text: "What is your father's favorite pastime or hobby?",
          },
          {
            number: 101,
            text: "What is something new your father wants to learn or try?",
          },
          {
            number: 102,
            text: "What activity do you and your father enjoy doing together?",
          },
          {
            number: 103,
            text: "Do you have a photo with your father that is especially meaningful to you?",
          },
          {
            number: 104,
            text: "Is there a special item in your home that reminds you of your father?",
          },
          {
            number: 105,
            text: "What does your father consider his greatest achievement?",
          },
          {
            number: 106,
            text: "What can instantly cheer up your father when he's feeling down?",
          },
          {
            number: 107,
            text: "How does your father like to unwind and relax?",
          },
          {
            number: 108,
            text: "What is one reason you love your father today?",
          },
          {
            number: 109,
            text: "What are your father’s favorite flowers, if any?",
          },
          {
            number: 110,
            text: "What book/movie/song reminds you of your father?",
          },
          {
            number: 111,
            text: "If your father could have one wish granted, what do you think it would be?",
          },
          {
            number: 112,
            text: "Is there a place or country your father dreams of visiting?",
          },
          {
            number: 113,
            text: "How does your father feel about traveling? Where does he like to go?",
          },
          {
            number: 114,
            text: "Tell us about the last vacation you spent with your father.",
          },
          {
            number: 115,
            text: "Complete the statement: My father scares me the most when he...",
          },
          {
            number: 116,
            text: "Do you and your father have an unspoken rule or tradition?",
          },
          {
            number: 117,
            text: "What core principles or values does your father hold?",
          },
          {
            number: 118,
            text: "Rate your father's sense of style from 1 to 10.",
          },
          {
            number: 119,
            text: "Rate your father's financial skills from 1 to 10.",
          },
          {
            number: 120,
            text: "How does your father feel about technology and social media?",
          },
          {
            number: 121,
            text: "How does your father react to major social changes?",
          },
          {
            number: 122,
            text: "What song do you associate most with your father?",
          },
          {
            number: 123,
            text: "What type of music does your father enjoy?",
          },
          {
            number: 124,
            text: "What is your father's favorite movie or TV series?",
          },
          {
            number: 125,
            text: "What is your father exceptionally good at?",
          },
          {
            number: 126,
            text: "Does your father have a hidden talent?",
          },
          {
            number: 127,
            text: "What is your father's best recipe?",
          },
          {
            number: 128,
            text: "Is there a meal your father only makes on special occasions?",
          },
          {
            number: 129,
            text: "How does your father start his day?",
          },
          {
            number: 130,
            text: "Describe what a perfect day would look like for your father.",
          },
          {
            number: 131,
            text: "What does your father like to do in his free time?",
          },
          {
            number: 132,
            text: "Has your father ever spoken about his retirement plans?",
          },
          {
            number: 133,
            text: "What book would you recommend to your father?",
          },
          {
            number: 134,
            text: "What movie would you recommend to your father?",
          },
      
        {
          number: 135,
          text: "If your father had pursued a different career, what do you think it would have been?",
        },
        {
          number: 136,
          text: "Describe your ideal relationship with your father. What would it look like?",
        },
        {
          number: 137,
          text: "What do you think your father was like at your age?",
        },
        {
          number: 138,
          text: "How would you like to celebrate your father's next birthday?",
        },
        {
          number: 139,
          text: "If your father could spend a day doing anything he wanted, what would he do?",
        },
        {
          number: 140,
          text: "If you could give your father one meaningful gift, what would it be?",
        },
        {
          number: 141,
          text: "If your father worked in the film industry, what role would he play?",
        },
        {
          number: 142,
          text: "If your father became famous, what would he be famous for?",
        },
        {
          number: 143,
          text: "What superpower would you give your father if you could?",
        },
        {
          number: 144,
          text: "If you could describe your father’s perfect day, what would it look like?",
        },
        {
          number: 145,
          text: "If your father could change one thing about his life, what do you think it would be?",
        },
        {
          number: 146,
          text: "What's the most important thing your father ever taught you?",
        },
        {
          number: 147,
          text: "What day in your father’s life do you think was the most important?",
        },
        {
          number: 148,
          text: "Lastly, is there anything you would like to add about your father?",
        }
    ];
    
  
    // Load saved state when page initializes
    function loadSavedState() {
      // Load completed questions
      for (let i = 0; i < questions.length; i++) {
        const savedAnswer = localStorage.getItem(`question_${i}`);
        if (savedAnswer) {
          completedQuestions.add(i);
          questionItems[i].classList.add("completed");
        }
      }
      updateProgress();
    }
  
    function updateProgress() {
      const completedCount = completedQuestions.size;
      const totalQuestions = questions.length;
      const progressPercentage = (completedCount / totalQuestions) * 100;
  
      // Update progress bar fill
      progressFill.style.width = `${progressPercentage}%`;
  
      // Update progress text
      progressText.textContent = `${completedCount} pages completed`;
    }
  
    function updateQuestion(index) {
      currentQuestionIndex = index;
      const questionData = questions[index];
  
      // Update question content
      const header = questionCard.querySelector(".question-header");
      const text = questionCard.querySelector(".question-text");
      const textarea = questionCard.querySelector(".answer-input");
  
      header.textContent = `Question ${questionData.number}`;
      text.textContent = questionData.text;
  
      // Load saved answer if it exists
      const savedAnswer = localStorage.getItem(`question_${index}`);
      textarea.value = savedAnswer || "";
  
      // Update navigation arrows
      prevArrow.disabled = index === 0;
      nextArrow.disabled = index === questions.length - 1;
  
      // Update sidebar active state
      questionItems.forEach((q) => q.classList.remove("active"));
      questionItems[index].classList.add("active");
  
      // Scroll the active question into view in the sidebar
      questionItems[index].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
  
      // Update preview
      const previewQuestion = document.querySelector(".book-question");
      const previewAnswer = document.querySelector(".book-answer");
      const pageNumber = document.querySelector(".page-number");
  
      previewQuestion.textContent = questionData.text;
      previewAnswer.textContent = savedAnswer || "Your answer will appear here";
      pageNumber.textContent = questionData.number;
    }
  
    // Handle save button click
    saveBtn.addEventListener("click", () => {
      const textarea = questionCard.querySelector(".answer-input");
      const answer = textarea.value;
      const previewAnswer = document.querySelector(".book-answer");
  
      // Save answer to localStorage
      if (answer.trim() === "") {
        // If answer is empty, remove it from localStorage and completed questions
        localStorage.removeItem(`question_${currentQuestionIndex}`);
        completedQuestions.delete(currentQuestionIndex);
        questionItems[currentQuestionIndex].classList.remove("completed");
      } else {
        // If answer has content, save it and mark as completed
        localStorage.setItem(`question_${currentQuestionIndex}`, answer);
        completedQuestions.add(currentQuestionIndex);
        questionItems[currentQuestionIndex].classList.add("completed");
      }
  
      // Update preview text
      previewAnswer.textContent = answer || "Your answer will appear here";
  
      // Update progress
      updateProgress();
    });
  
    // Add click handlers to question items
    questionItems.forEach((item, index) => {
      item.addEventListener("click", () => {
        updateQuestion(index);
      });
    });
  
    // Add click handlers to navigation arrows
    prevArrow.addEventListener("click", () => {
      if (currentQuestionIndex > 0) {
        updateQuestion(currentQuestionIndex - 1);
      }
    });
  
    nextArrow.addEventListener("click", () => {
      if (currentQuestionIndex < questions.length - 1) {
        updateQuestion(currentQuestionIndex + 1);
      }
    });
  
    // Add this after the existing event listeners
    const answerInput = questionCard.querySelector(".answer-input");
    const previewAnswer = document.querySelector(".book-answer");
  
    // Add input event listener to update preview in real-time
    answerInput.addEventListener("input", (e) => {
      const answer = e.target.value;
      previewAnswer.textContent = answer || "Your answer will appear here";
    });
  
    // Initialize with saved state and first question
    loadSavedState();
    updateQuestion(0);
  
    const goToPhotosBtn = document.querySelector(".sidebar-btn:nth-child(1)");
    const questionsView = document.querySelector(".questions-view");
    const photosView = document.querySelector(".photos-view");
  
    // Add this function to calculate progress
    function getCompletedPagesCount() {
      const savedAnswers = [];
      for (let i = 0; i < questions.length; i++) {
        const answer = localStorage.getItem(`question_${i}`);
        if (answer) {
          savedAnswers.push(answer);
        }
      }
      return savedAnswers.length;
    }
  
    // Update progress bar when switching to photos view
    goToPhotosBtn.addEventListener("click", function () {
      document.querySelector(".questions-view").style.display = "none";
      document.querySelector(".photos-view").style.display = "flex";
  
      // Update progress in photos view
      const completedCount = getCompletedPagesCount();
      const photosProgressFill = photosView.querySelector(".progress-fill");
      const photosProgressText = photosView.querySelector(".progress-text");
  
      const progressPercentage = (completedCount / questions.length) * 100;
      photosProgressFill.style.width = `${progressPercentage}%`;
      photosProgressText.textContent = `${completedCount} pages completed`;
  
      // Add click handler for Change Cover button in photos view
      document.querySelectorAll(".sidebar-btn").forEach(btn => {
        if (btn.textContent.includes("Change Cover")) {
            btn.addEventListener("click", function() {
                console.log("Redirecting to cover.html...");
                window.location.href = "cover.html";
            });
        }
    });
    
    });
  
    // Handle going back to questions
    const goToQuestionsBtn = photosView.querySelector(
      ".sidebar-btn:nth-child(1)"
    );
    goToQuestionsBtn.addEventListener("click", function () {
      document.querySelector(".photos-view").style.display = "none";
      document.querySelector(".questions-view").style.display = "flex";
    });
  
    // Add this after initializing other buttons
    const changeCoverBtn = document.querySelector(".sidebar-btn:nth-child(2)");
    changeCoverBtn.addEventListener("click", function () {
      window.location.href = "cover.html";
    });
    document.querySelector(".save-btn").addEventListener("click", function() {
        let userInput = document.querySelector(".answer-input").value;
        document.querySelector(".book-answer").innerHTML = userInput.replace(/\n/g, "<br>"); // Convert new lines to HTML breaks
    });
    
    
    // Add this near your other button handlers
    const exitBtn = document.querySelector(".sidebar-btn:nth-child(4)");
    exitBtn.addEventListener("click", function () {
      window.location.href = "login.html";
    });
  });
  