document.addEventListener("DOMContentLoaded", function () {
  var token = localStorage.getItem('token');
  if (!token){
    window.location.href = "login.html";
  }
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
        text: "How old was your mother when you were born? Tell us about your birthday.",
      },
      {
        number: 3,
        text: 'The word "mother" is only 6 letters. But what do they mean to you?',
      },
      {
        number: 4,
        text: "What does mother's love mean to you?",
      },
      {
        number: 5,
        text: "How do you express your love and gratitude to your mother in your daily life?",
      },
      {
        number: 6,
        text: "What do you think your mother values most about you?",
      },
      {
        number: 7,
        text: "What do you value most about your mother? What are you grateful to her for?",
      },
      {
        number: 8,
        text: "How does your mother react to your success?",
      },
      {
        number: 9,
        text: "How does your mother react to your failures?",
      },
      {
        number: 10,
        text: "How has your attitude towards your mother changed over time? How is it different from what it was like as a child?",
      },
      {
        number: 11,
        text: "What kind of support did your mother give you when you went through difficult periods?",
      },
      {
        number: 12,
        text: "Tell us about the moment you first realized how much your mother does for you.",
      },
      {
        number: 13,
        text: "Tell us about a time when your mother showed unusual tolerance or understanding towards you.",
      },
      {
        number: 14,
        text: "Tell us about a time when your mother showed incredible strength or courage.",
      },
      {
        number: 15,
        text: "If you could change one thing in your relationship, what would it be?",
      },
      {
        number: 16,
        text: "What life lesson from your mother do you consider the most valuable? What advice has had the greatest impact on your life?",
      },
      {
        number: 17,
        text: "What's the best relationship advice you've gotten from your mom?",
      },
      {
        number: 18,
        text: "What important lessons did your mom teach you about friendship?",
      },
      {
        number: 19,
        text: "How did your mother influence your life goals?",
      },
      {
        number: 20,
        text: "Describe how your mother inspired you to become the person you are today.",
      },
      {
        number: 21,
        text: "How does your mother influence your choice of career or hobbies?",
      },
      {
        number: 22,
        text: "Complete the statement: I am proud of my mother because...",
      },
      {
        number: 23,
        text: "Complete the statement: She can be proud of me because...",
      },
      {
        number: 24,
        text: "What is the most important thing she taught you?",
      },
      {
        number: 25,
        text: "Tell us about a time when your mother did something special for you that remains in your memory.",
      },
      {
        number: 26,
        text: "What did you do to make a good impression on your mom or make her proud?",
      },
      {
        number: 27,
        text: "Tell us about a situation when your mother really surprised you.",
      },
      {
        number: 28,
        text: "How often do you confess your love to your mother?",
      },
      {
        number: 29,
        text: 'When was the last time you told her "I love you"?',
      },
      {
        number: 30,
        text: "What was the most tender name she called you? How does she address you in everyday life?",
      },
      {
        number: 31,
        text: "What is the earliest memory you can remember of your mother?",
      },
      {
        number: 32,
        text: "Describe a childhood moment with your mother that still makes you smile.",
      },
      {
        number: 33,
        text: "Is there a special way your mother showed her love as a child?",
      },
      {
        number: 34,
        text: "What story did your mother most often tell you before bed?",
      },
      {
        number: 35,
        text: "What children's masquerade costume did your mother help you make that you especially remember?",
      },
      {
        number: 36,
        text: "What item from your childhood does your mother still keep, and why is it precious to her?",
      },
      {
        number: 37,
        text: "Is there a childhood habit that mom still remembers with a smile?",
      },
      {
        number: 38,
        text: "What childhood success or achievement does your mother still remember?",
      },
      {
        number: 39,
        text: "What family trips or trips did you organize with your mother as a child?",
      },
      {
        number: 40,
        text: "How your mother celebrated your first steps, first word, first day of school?",
      },
      {
        number: 41,
        text: "What passion or hobby did you develop thanks to your mother as a child?",
      },
      {
        number: 42,
        text: "The lullaby she sang to you as a child.",
      },
      {
        number: 43,
        text: "A game you often played with her as children.",
      },
      {
        number: 44,
        text: "What childhood behavior or habit of yours irritated her the most?",
      },
      {
        number: 45,
        text: "The most severe punishment you received from your mother. And for what?",
      },
      {
        number: 46,
        text: "Did you have common traditions with your mother as a child?",
      },
      {
        number: 47,
        text: "What tradition would you like to introduce into your family now?",
      },
      {
        number: 48,
        text: "Tell us about the funniest or most unusual memory you shared with your mother.",
      },
      {
        number: 49,
        text: "What was the most memorable gift from your mother for you and why?",
      },
      {
        number: 50,
        text: "What's the best gift you ever gave your mom and how did she react to it?",
      },
      {
        number: 51,
        text: "The best birthday your parents ever gave you.",
      },
      {
        number: 52,
        text: "If you could go back in time and spend one day with your mom, what day would it be and why?",
      },
      {
        number: 53,
        text: "What is the biggest parenting lesson you've learned from your relationship?",
      },
      {
        number: 54,
        text: "How does your mother create coziness in your home?",
      },
      {
        number: 55,
        text: "How did your mother teach you to help around the house since you were a child?",
      },
      {
        number: 56,
        text: "Which of your mother's household habits would you like to adopt into your future home?",
      },
      {
        number: 57,
        text: "An oddity in everyday life that is unique to your family?",
      },
      {
        number: 58,
        text: "What does mom always say about the importance of family?",
      },
      {
        number: 59,
        text: "How does your mother instill in you a sense of belonging to the family?",
      },
      {
        number: 60,
        text: "What does your mom do to create a festive mood at home?",
      },
      {
        number: 61,
        text: "How does mom feel about pets? Does she have a favorite?",
      },
      {
        number: 62,
        text: "How does your mother teach you to value family ties and maintain connections with relatives?",
      },
      {
        number: 63,
        text: "Is there a custom in your family to gather together as a large group? How often does this happen?",
      },
      {
        number: 64,
        text: "What heirlooms or items are passed down from generation to generation in your family?",
      },
      {
        number: 65,
        text: "How did your mother help you with your homework?",
      },
      {
        number: 66,
        text: "Is there a subject that your mother particularly liked or disliked in school, and how did that influence you?",
      },
      {
        number: 67,
        text: "How did your mother react to your successes and achievements at school?",
      },
      {
        number: 68,
        text: "Tell us about a school event at which your mother was especially proud of you.",
      },
      {
        number: 69,
        text: "Describe the unpleasant incident for which she was called to school.",
      },
      {
        number: 70,
        text: "How did your mother support you in studying for exams or tests?",
      },
      {
        number: 71,
        text: "Did your mother celebrate your end of the school year or graduation in any special way?",
      },
      {
        number: 72,
        text: "Name 5 words that describe your mother.",
      },
      {
        number: 73,
        text: "What have you learned about your mother from other people's stories?",
      },
      {
        number: 74,
        text: "What story does she like to tell all the time?",
      },
      {
        number: 75,
        text: "How would you describe her to a stranger?",
      },
      {
        number: 76,
        text: "What qualities were passed on to you from your mother? How are you and her similar?",
      },
      {
        number: 77,
        text: "In what ways are you different?",
      },
      {
        number: 78,
        text: "Tell us about the most significant promise you made to your mother.",
      },
      {
        number: 79,
        text: "Is there any question for mom that you want to be answered by her?",
      },
      {
        number: 80,
        text: "Is there a secret she doesn't know about?",
      },
      {
        number: 81,
        text: "Is there something you were deliberately hiding so your mom wouldn't worry?",
      },
      {
        number: 82,
        text: "What would you like to apologize to her for?",
      },
      {
        number: 83,
        text: "What advice did you ignore from your mother, but later realized she was right?",
      },
      {
        number: 84,
        text: "Describe the last time you made her genuinely happy.",
      },
      {
        number: 85,
        text: "Describe a time when your mother was very angry with you.",
      },
      {
        number: 86,
        text: "What topics do you often argue about or cannot find a compromise on?",
      },
      {
        number: 87,
        text: "What's the best way to apologize after a fight/mistake?",
      },
      {
        number: 88,
        text: "Is there something you can't convince her of?",
      },
      {
        number: 89,
        text: "What's the most ridiculous excuse you gave her as a child?",
      },
      {
        number: 90,
        text: "Tell us about a time when you did something and didn't get caught.",
      },
      {
        number: 91,
        text: "The last time you were wrong but refused to admit it.",
      },
      {
        number: 92,
        text: "Is there something your mom always teases you about?",
      },
      {
        number: 93,
        text: "Are there things you always tease your mom about?",
      },
      {
        number: 94,
        text: "Was there a time when your mother supported you against her principles?",
      },
      {
        number: 95,
        text: "Is there something your mother gave you that has special meaning?",
      },
      {
        number: 96,
        text: "Name the friends and acquaintances that your mother liked.",
      },
      {
        number: 97,
        text: "Name friends and acquaintances that your mother did not like.",
      },
      {
        number: 98,
        text: "What does your mother worry about most when you are not around?",
      },
      {
        number: 99,
        text: "Are there any places your mom likes to go to?",
      },
      {
        number: 100,
        text: "What is her favorite activity?",
      },
      {
        number: 101,
        text: "What do you think your mother would like to learn or try, but has not yet decided?",
      },
      {
        number: 102,
        text: "What hobby or activity do you enjoy doing together?",
      },
      {
        number: 103,
        text: "Do you have a photo with your mother that is especially dear to you?",
      },
      {
        number: 104,
        text: "Is there an item in your home that has a special story for your mom?",
      },
      {
        number: 105,
        text: "What does mom consider her main achievement in life?",
      },
      {
        number: 106,
        text: "What can cheer her up when she's sad?",
      },
      {
        number: 107,
        text: "How does your mother prefer to rest and relax after a hard day?",
      },
      {
        number: 108,
        text: "Name the reason (indicating the date) why you love your mother today.",
      },
      {
        number: 109,
        text: "What flowers does she like best?",
      },
      {
        number: 110,
        text: "What movie/book/song quote reminds you of her? (Indicate source)",
      },
      {
        number: 111,
        text: "If your mom had a wish that you could grant, what would it be?",
      },
      {
        number: 112,
        text: "Is there a place or country she wants to visit?",
      },
      {
        number: 113,
        text: "How does mom feel about traveling? Does she have a favorite place to relax?",
      },
      {
        number: 114,
        text: "Tell us about your last vacation together.",
      },
      {
        number: 115,
        text: "Complete the statement: I am very afraid of her when she...",
      },
      {
        number: 116,
        text: 'Do you and your mother have a "golden rule"? If not, please suggest.',
      },
      {
        number: 117,
        text: "Name your mother's core principles and values.",
      },
      {
        number: 118,
        text: "Rate her style from 1 to 10.",
      },
      {
        number: 119,
        text: "Rate her financial literacy from 1 to 10.",
      },
      {
        number: 120,
        text: "How does your mother feel about modern technologies and devices?",
      },
      {
        number: 121,
        text: "How does mom react to modern changes in society?",
      },
      {
        number: 122,
        text: "A song that you associate with her.",
      },
      {
        number: 123,
        text: "What kind of music does your mother like to listen to?",
      },
      {
        number: 124,
        text: "Name your mother's favorite movie/series.",
      },
      {
        number: 125,
        text: "What does your mother do very well?",
      },
      {
        number: 126,
        text: "Does your mom have any talent or hidden skill?",
      },
      {
        number: 127,
        text: "What's your mom's best recipe and why do you like it so much?",
      },
      {
        number: 128,
        text: "Is there a special dish that mom cooks only on special occasions?",
      },
      {
        number: 129,
        text: "How does mom prefer to start her day? Describe your mother's morning routine.",
      },
      {
        number: 130,
        text: "Describe what a perfect day would look like in her opinion.",
      },
      {
        number: 131,
        text: "What does mom like to do in her free time?",
      },
      {
        number: 132,
        text: "Does mom have retirement plans that she tells you about?",
      },
      {
        number: 133,
        text: "What book would you recommend your mother read and why?",
      },
      {
        number: 134,
        text: "What movie would you recommend your mom watch and why?",
      },
      {
        number: 135,
        text: "A sport in which she could become an Olympic champion.",
      },
      {
        number: 136,
        text: "Describe your ideal relationship with your mother. What would they look like?",
      },
      {
        number: 137,
        text: "What do you think your mother was like at your age?",
      },
      {
        number: 138,
        text: "How would you like to celebrate a perfect Mother's Day with your mom?",
      },
      {
        number: 139,
        text: "If your mother could spend a day in any era or event in history, where would she go and why?",
      },
      {
        number: 140,
        text: "If you could give your mom something she has always wanted, no matter the cost, what would it be?",
      },
      {
        number: 141,
        text: "If she worked in the film industry, what would she win an Oscar for? (Ex. Best Actress, Visual Effects, Costume Design, Sound Effects, etc.)",
      },
      {
        number: 142,
        text: "If your mother became famous throughout the world, then why?",
      },
      {
        number: 143,
        text: "What superpower would you like to give your mom and why?",
      },
      {
        number: 144,
        text: "If you could describe your mom's ideal future, what would it look like?",
      },
      {
        number: 145,
        text: "If your mom could change one thing in the world, what would it be?",
      },
      {
        number: 146,
        text: "What's the most important thing you would want to tell your mom if you knew you only had one chance?",
      },
      {
        number: 147,
        text: "What day in your mother's life would you like to live?",
      },
      {
        number: 148,
        text: "Lastly, is there anything to add at the end?",
      },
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
    const finishBookBtn = document.querySelector(".finish-book");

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
    document.addEventListener("DOMContentLoaded", function () {
      var token = localStorage.getItem('token');
      if (!token) {
          window.location.href = "login.html";
      }
  
      const goToPhotosBtn = document.querySelector(".sidebar-btn:nth-child(1)");
      const goToQuestionsBtn = document.getElementById("goToQuestions");
      const questionsView = document.querySelector(".questions-view");
      const photosView = document.querySelector(".photos-view");
      const openFileInput = document.getElementById("openFileInput");
      const uploadPhotosBtn = document.getElementById("uploadPhotosBtn");
      const photoInput = document.getElementById("photoInput");
      const photoPreview = document.getElementById("photoPreview");
  
      let selectedPhotos = [];
  
      // Show Photos View and Hide Questions View
      goToPhotosBtn.addEventListener("click", function () {
          questionsView.style.display = "none";
          photosView.style.display = "flex";
      });
  
      // Return to Questions View
      goToQuestionsBtn.addEventListener("click", function () {
          photosView.style.display = "none";
          questionsView.style.display = "flex";
      });
  
      // Open File Input when clicking "Add Photo" button
      openFileInput.addEventListener("click", function () {
          photoInput.click();
      });
  
      // Handle file selection
      photoInput.addEventListener("change", function (event) {
          const files = Array.from(event.target.files);
          selectedPhotos = [...selectedPhotos, ...files];
  
          updatePhotoPreview();
      });
  
      function updatePhotoPreview() {
          photoPreview.innerHTML = ""; // Clear previous images
  
          if (selectedPhotos.length === 0) {
              photoPreview.innerHTML = `<div class="empty-photos-message" style="text-align: center; color: #666; margin-top: 100px">
                  No photos added yet
              </div>`;
              return;
          }
  
          selectedPhotos.forEach((file, index) => {
              const reader = new FileReader();
              reader.onload = function (e) {
                  const imgElement = document.createElement("img");
                  imgElement.src = e.target.result;
                  imgElement.classList.add("photo-thumbnail");
                  imgElement.style.width = "100px";
                  imgElement.style.margin = "5px";
  
                  photoPreview.appendChild(imgElement);
              };
              reader.readAsDataURL(file);
          });
      }
  
      // Upload selected photos to API
      uploadPhotosBtn.addEventListener("click", async function () {
          if (selectedPhotos.length === 0) {
              alert("No photos selected!");
              return;
          }
  
          const formData = new FormData();
          selectedPhotos.forEach((file, index) => {
              formData.append(`photo_${index}`, file);
          });
  
          try {
              const response = await fetch(`${CONFIG.API_URL}/api/chat`, {
                  method: "POST",
                  headers: {
                      "Authorization": localStorage.getItem('token')
                  },
                  body: formData
              });
  
              if (!response.ok) {
                  throw new Error("Failed to upload photos");
              }
  
              const data = await response.json();
              alert("Photos uploaded successfully!");
              console.log("Server Response:", data);
  
          } catch (error) {
              console.error("Upload Error:", error);
              alert("Photo upload failed. Please try again.");
          }
      });
  
  });
  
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
    });
    
    // goToPhotosBtn.addEventListener("click", function () {
    //   document.querySelector(".questions-view").style.display = "none";
    //   document.querySelector(".photos-view").style.display = "flex";
  
    //   // Update progress in photos view
    //   const completedCount = getCompletedPagesCount();
    //   const photosProgressFill = photosView.querySelector(".progress-fill");
    //   const photosProgressText = photosView.querySelector(".progress-text");
  
    //   const progressPercentage = (completedCount / questions.length) * 100;
    //   photosProgressFill.style.width = `${progressPercentage}%`;
    //   photosProgressText.textContent = `${completedCount} pages completed`;
  
    //   // Add click handler for Change Cover button in photos view
    //   const photosChangeCoverBtn = photosView.querySelector(
    //     ".sidebar-btn:nth-child(2)"
    //   );
    //   photosChangeCoverBtn.addEventListener("click", function () {
    //     window.location.href = "cover_mother.html";
    //   });
    // });
  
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
      window.location.href = "cover_mother.html";
    });
    document.querySelector(".save-btn").addEventListener("click", function() {
      let userInput = document.querySelector(".answer-input").value;
      document.querySelector(".book-answer").innerHTML = userInput.replace(/\n/g, "<br>"); // Convert new lines to HTML breaks
  });
  
    // Add this near your other button handlers
    const exitBtn = document.querySelector(".sidebar-btn:nth-child(4)");
    exitBtn.addEventListener("click", function () {
      localStorage.removeItem('token');
      window.location.href = "login.html";
    });

  finishBookBtn.addEventListener("click", function () {
    let answers = {};

    for (let i = 0; i < localStorage.length; i++) {
      let key = localStorage.key(i);

      if (key.startsWith("question_")) {
        let index = key.replace("question_", "");
        answers[index] = localStorage.getItem(key);
      }
    }

    if (Object.keys(answers).length >= 3) {
      generateBook(answers)
    }else{
      alert('You should answer more questions');
    }

  });

  async function generateBook(answers) {
    // Build your prompt string using a unique delimiter ("%%PAGE_BREAK%%")
    const prompt = `
Imagine you are the greatest writer in the world, tasked with crafting an extraordinary book about my mother.
Your primary focus should be to preserve the essence and details of my original responses while refining grammar and enhancing the style.
Write the book as if it is personally addressed from me to my mother.

After each Question and Answer pair, on a new line, insert exactly this delimiter: %%PAGE_BREAK%%
This delimiter must appear after every pair, ensuring that each pair is on its own page.
Now, using the provided questions and answers, transform them into a well-written book:
${Object.entries(answers)
  .map(([key, answer]) => {
    const index = parseInt(key, 10);
    if (!isNaN(index) && questions[index]) {
      return `Q: ${questions[index].text}\nA: ${answer}\n%%PAGE_BREAK%%`;
    } else {
      return "";
    }
  })
  .filter(line => line.trim() !== "")
  .join("\n")}
`;

  
    try {
      const response = await fetch(`${CONFIG.API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": localStorage.getItem('token')
        },
        body: JSON.stringify({ prompt }),
      });
  
      if (!response.ok) throw new Error("Failed to fetch response");
  
      const data = await response.json();
  
      if (data.choices && data.choices.length > 0) {
        const fullText = data.choices[0].message.content.trim();
  
        // Save the full text to your database, if applicable.
        const saveToDb = await saveBookToDb(fullText);
        if (saveToDb) {
          // Split the generated text by the custom delimiter.
          generatedPages = fullText
            .split("%%PAGE_BREAK%%")
            .map(page => page.trim())
            .filter(page => page.length > 0);
  
          localStorage.setItem("generatedBook", JSON.stringify(generatedPages));
          window.location.href = "book.html";
        } else {
          alert('Something went wrong when saving to the database!');
        }
      } else {
        alert("No response from AI. Try again.");
      }
    } catch (error) {
      console.error("Error generating book:", error);
      alert("Failed to generate book. Please try again.");
    }
  }
  
  

  async function saveBookToDb(answer) {
    try {
      const response = await fetch(`${CONFIG.API_URL}/api/books/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": localStorage.getItem('token')
        },
        body: JSON.stringify({ answer }),
      });
      return response.ok;
    } catch (error) {
      return false
    }

  }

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

  });
  