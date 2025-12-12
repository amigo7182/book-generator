document.addEventListener("DOMContentLoaded", function () {
    // Check for token and redirect if missing
    var wifeToken = localStorage.getItem('token');
    if (!wifeToken) {
      window.location.href = "login.html";
      return; // stop further execution if no token
    }
  
    // Get DOM elements
    const wifeQuestionItems = document.querySelectorAll(".question-item");
    const wifeQuestionCard = document.querySelector(".question-card");
    const wifePrevArrow = wifeQuestionCard.querySelector(".prev-arrow");
    const wifeNextArrow = wifeQuestionCard.querySelector(".next-arrow");
    const wifeProgressFill = document.querySelector(".progress-fill");
    const wifeProgressText = document.querySelector(".progress-text");
    const wifeSaveBtn = document.querySelector(".save-btn");
  
    let wifeCurrentQuestionIndex = 0;
    let wifeCompletedQuestions = new Set(); // Track completed questions
  
    // Wife questions array
    const wifeQuestions = [
      {
        number: 1,
        text: "Introduce yourself: what is your name, and why did you choose to dedicate this book to your wife?"
      },
      {
        number: 2,
        text: "How did you and your wife meet? Tell us about your first impression of her."
      },
      {
        number: 3,
        text: 'The word "wife" is only 4 letters. But what does she mean to you?'
      },
      {
        number: 4,
        text: "What does your wife's love mean to you?"
      },
      {
        number: 5,
        text: "How do you express your love and gratitude to your wife in your daily life?"
      },
      {
        number: 6,
        text: "What do you think your wife values most about you?"
      },
      {
        number: 7,
        text: "What do you value most about your wife? What are you most grateful to her for?"
      },
      {
        number: 8,
        text: "How does your wife react to your successes?"
      },
      {
        number: 9,
        text: "How does your wife react to your failures?"
      },
      {
        number: 10,
        text: "How has your attitude towards your wife evolved over time? How has your relationship deepened since you first met?"
      },
      {
        number: 11,
        text: "What kind of support has your wife given you during difficult times?"
      },
      {
        number: 12,
        text: "Tell us about the moment you first realized how much your wife does for you."
      },
      {
        number: 13,
        text: "Tell us about a time when your wife showed extraordinary tolerance or understanding."
      },
      {
        number: 14,
        text: "Tell us about a time when your wife demonstrated incredible strength or courage."
      },
      {
        number: 15,
        text: "If you could change one thing in your relationship with your wife, what would it be?"
      },
      {
        number: 16,
        text: "What life lesson from your wife do you consider the most valuable? What advice from her has had the greatest impact on your life?"
      },
      {
        number: 17,
        text: "What's the best relationship advice you've received from your wife?"
      },
      {
        number: 18,
        text: "What important lessons has your wife taught you about friendship?"
      },
      {
        number: 19,
        text: "How has your wife influenced your life goals?"
      },
      {
        number: 20,
        text: "Describe how your wife has inspired you to become the person you are today."
      },
      {
        number: 21,
        text: "How does your wife influence your choice of career or hobbies?"
      },
      {
        number: 22,
        text: "Complete the statement: I am proud of my wife because..."
      },
      {
        number: 23,
        text: "Complete the statement: She can be proud of me because..."
      },
      {
        number: 24,
        text: "What is the most important thing your wife has taught you?"
      },
      {
        number: 25,
        text: "Tell us about a time when your wife did something special for you that you will always remember."
      },
      {
        number: 26,
        text: "What did you do to make a good impression on your wife or make her proud?"
      },
      {
        number: 27,
        text: "Tell us about a situation when your wife truly surprised you."
      },
      {
        number: 28,
        text: "How often do you express your love to your wife?"
      },
      {
        number: 29,
        text: "When was the last time you told your wife 'I love you'?"
      },
      {
        number: 30,
        text: "What is the most tender nickname your wife has for you? How does she address you in everyday life?"
      },
      {
        number: 31,
        text: "What is your earliest memory of your wife or the first impression you had of her?"
      },
      {
        number: 32,
        text: "Describe a moment with your wife that still brings a smile to your face."
      },
      {
        number: 33,
        text: "Is there a special way your wife shows her love that stands out to you?"
      },
      {
        number: 34,
        text: "Is there a story your wife often shares with you that holds a special place in your heart?"
      },
      {
        number: 35,
        text: "What memorable event or celebration has your wife helped you prepare for that you particularly cherish?"
      },
      {
        number: 36,
        text: "Is there a memento or gift from your early days together that your wife cherishes? What is its significance?"
      },
      {
        number: 37,
        text: "Is there a quirky habit of yours that your wife remembers fondly?"
      },
      {
        number: 38,
        text: "What achievement or success of yours does your wife continue to celebrate?"
      },
      {
        number: 39,
        text: "What memorable trips or vacations have you enjoyed with your wife?"
      },
      {
        number: 40,
        text: "How did your wife celebrate your important milestones, such as your wedding day or other significant events?"
      },
      {
        number: 41,
        text: "What passion or hobby have you developed because of your wife's influence?"
      },
      {
        number: 42,
        text: "Is there a song or phrase your wife often says that reminds you of her love?"
      },
      {
        number: 43,
        text: "Is there an activity or game that you and your wife enjoy together that has become a cherished tradition?"
      },
      {
        number: 44,
        text: "What behavior or habit of yours has sometimes irritated your wife?"
      },
      {
        number: 45,
        text: "Describe a memorable disagreement or conflict you had with your wife and how you resolved it."
      },
      {
        number: 46,
        text: "Do you and your wife have traditions that are uniquely yours?"
      },
      {
        number: 47,
        text: "What new tradition would you like to start with your wife?"
      },
      {
        number: 48,
        text: "Tell us about the funniest or most unexpected memory you share with your wife."
      },
      {
        number: 49,
        text: "What has been the most memorable gift your wife has given you, and why does it stand out?"
      },
      {
        number: 50,
        text: "What's the best gift you ever gave your wife and how did she react to it?"
      },
      {
        number: 51,
        text: "What has been the most memorable birthday or celebration your wife has planned for you?"
      },
      {
        number: 52,
        text: "If you could relive one day with your wife, which day would it be and why?"
      },
      {
        number: 53,
        text: "What is the most important lesson about partnership you've learned from your relationship with your wife?"
      },
      {
        number: 54,
        text: "How does your wife create a warm and inviting atmosphere at home?"
      },
      {
        number: 55,
        text: "What have you learned from your wife about managing a home or working together?"
      },
      {
        number: 56,
        text: "Which of your wife's habits or practices do you admire and hope to incorporate into your shared life?"
      },
      {
        number: 57,
        text: "What is a quirky or unique aspect of your relationship with your wife?"
      },
      {
        number: 58,
        text: "What does your wife often say about the importance of family?"
      },
      {
        number: 59,
        text: "How does your wife help foster a sense of belonging in your relationship or family?"
      },
      {
        number: 60,
        text: "How does your wife set the tone for celebrations or create a festive atmosphere at home?"
      },
      {
        number: 61,
        text: "How does your wife feel about pets? Does she have a favorite?"
      },
      {
        number: 62,
        text: "How does your wife encourage you to maintain strong family ties and connections?"
      },
      {
        number: 63,
        text: "Do you and your wife have a custom of gathering with family or friends? How often do you do this?"
      },
      {
        number: 64,
        text: "Are there any meaningful items or traditions that you and your wife cherish and pass down?"
      },
      {
        number: 65,
        text: "How has your wife supported you in your personal or professional growth?"
      },
      {
        number: 66,
        text: "Is there a particular interest or field that your wife is passionate about, and how has it influenced you?"
      },
      {
        number: 67,
        text: "How does your wife celebrate your successes and achievements?"
      },
      {
        number: 68,
        text: "Tell us about an event or achievement where your wife was especially proud of you."
      },
      {
        number: 69,
        text: "Describe a challenging situation you faced together with your wife and how you overcame it."
      },
      {
        number: 70,
        text: "How has your wife supported you during stressful times, such as important projects or deadlines?"
      },
      {
        number: 71,
        text: "Did your wife celebrate any of your significant milestones in a special way?"
      },
      {
        number: 72,
        text: "Name 5 words that describe your wife."
      },
      {
        number: 73,
        text: "What have you learned about your wife from the stories or experiences shared by others?"
      },
      {
        number: 74,
        text: "What is a story that your wife loves to share?"
      },
      {
        number: 75,
        text: "How would you describe your wife to someone who has never met her?"
      },
      {
        number: 76,
        text: "What qualities do you admire in your wife that you see in yourself as well?"
      },
      {
        number: 77,
        text: "In what ways do you and your wife differ, and how do those differences complement your relationship?"
      },
      {
        number: 78,
        text: "Tell us about the most significant promise you made to your wife."
      },
      {
        number: 79,
        text: "Is there any question you’ve always wanted to ask your wife?"
      },
      {
        number: 80,
        text: "Is there something you haven't told your wife yet?"
      },
      {
        number: 81,
        text: "Is there something you’ve kept from your wife to avoid causing her concern?"
      },
      {
        number: 82,
        text: "What would you like to apologize to your wife for?"
      },
      {
        number: 83,
        text: "What advice from your wife did you initially overlook but later appreciated?"
      },
      {
        number: 84,
        text: "Describe the last time you made your wife genuinely happy."
      },
      {
        number: 85,
        text: "Describe a time when your wife was very upset with you, and how you resolved it."
      },
      {
        number: 86,
        text: "What topics do you and your wife often disagree on, and how do you navigate those differences?"
      },
      {
        number: 87,
        text: "What do you think is the best way to apologize to your wife after a disagreement?"
      },
      {
        number: 88,
        text: "Is there something you find difficult to persuade your wife about?"
      },
      {
        number: 89,
        text: "What's the most ridiculous excuse you've ever given your wife?"
      },
      {
        number: 90,
        text: "Tell us about a time when you did something secretly and your wife eventually found out."
      },
      {
        number: 91,
        text: "Recall the last time you were wrong but reluctant to admit it to your wife."
      },
      {
        number: 92,
        text: "Is there something your wife always teases you about?"
      },
      {
        number: 93,
        text: "Are there things you often tease your wife about?"
      },
      {
        number: 94,
        text: "Was there a time when your wife supported you even when it went against her own opinions?"
      },
      {
        number: 95,
        text: "Is there something your wife has given you that holds special meaning?"
      },
      {
        number: 96,
        text: "Name some friends or acquaintances your wife admires or values."
      },
      {
        number: 97,
        text: "Name some friends or acquaintances your wife disapproves of or finds concerning."
      },
      {
        number: 98,
        text: "What does your wife worry about the most when you're not together?"
      },
      {
        number: 99,
        text: "Are there any places your wife loves to visit?"
      },
      {
        number: 100,
        text: "What is your wife's favorite activity?"
      },
      {
        number: 101,
        text: "What do you think your wife has been curious to learn or try but hasn't yet pursued?"
      },
      {
        number: 102,
        text: "What hobby or activity do you both enjoy doing together?"
      },
      {
        number: 103,
        text: "Do you have a photo with your wife that is especially dear to you?"
      },
      {
        number: 104,
        text: "Is there an item in your home that holds a special story for you and your wife?"
      },
      {
        number: 105,
        text: "What does your wife consider her greatest achievement in life?"
      },
      {
        number: 106,
        text: "What can cheer your wife up when she's feeling down?"
      },
      {
        number: 107,
        text: "How does your wife prefer to unwind and relax after a long day?"
      },
      {
        number: 108,
        text: "Name a reason (with a memorable date) why you love your wife today."
      },
      {
        number: 109,
        text: "What flowers does your wife like best?"
      },
      {
        number: 110,
        text: "What movie/book/song quote reminds you of your wife? (Indicate source)"
      },
      {
        number: 111,
        text: "If your wife had a wish that you could grant, what would it be?"
      },
      {
        number: 112,
        text: "Is there a place or country your wife dreams of visiting?"
      },
      {
        number: 113,
        text: "How does your wife feel about traveling? Does she have a favorite getaway spot?"
      },
      {
        number: 114,
        text: "Tell us about your last vacation together with your wife."
      },
      {
        number: 115,
        text: "Complete the statement: I sometimes feel overwhelmed when my wife gets very upset because..."
      },
      {
        number: 116,
        text: "Do you and your wife have a 'golden rule' for your relationship? If not, what would it be?"
      },
      {
        number: 117,
        text: "What are your wife's core principles and values?"
      },
      {
        number: 118,
        text: "Rate your wife's style from 1 to 10."
      },
      {
        number: 119,
        text: "Rate your wife's financial acumen from 1 to 10."
      },
      {
        number: 120,
        text: "How does your wife feel about modern technologies and devices?"
      },
      {
        number: 121,
        text: "How does your wife respond to modern changes in society?"
      },
      {
        number: 122,
        text: "Name a song that reminds you of your wife."
      },
      {
        number: 123,
        text: "What kind of music does your wife enjoy?"
      },
      {
        number: 124,
        text: "What is your wife's favorite movie or TV series?"
      },
      {
        number: 125,
        text: "What does your wife do exceptionally well?"
      },
      {
        number: 126,
        text: "Does your wife have any special talents or hidden skills?"
      },
      {
        number: 127,
        text: "What's your wife's best recipe and why do you love it?"
      },
      {
        number: 128,
        text: "Is there a special dish your wife cooks only on certain occasions?"
      },
      {
        number: 129,
        text: "How does your wife prefer to start her day? Describe her morning routine."
      },
      {
        number: 130,
        text: "Describe what a perfect day looks like according to your wife."
      },
      {
        number: 131,
        text: "What does your wife enjoy doing in her free time?"
      },
      {
        number: 132,
        text: "Does your wife have dreams or plans for the future that she shares with you?"
      },
      {
        number: 133,
        text: "What book would you recommend your wife read and why?"
      },
      {
        number: 134,
        text: "What movie would you recommend your wife watch and why?"
      },
      {
        number: 135,
        text: "If your wife were an athlete, which sport would she excel in as an Olympic champion?"
      },
      {
        number: 136,
        text: "Describe your ideal relationship with your wife. What would it look like?"
      },
      {
        number: 137,
        text: "What do you imagine your wife was like when she was younger?"
      },
      {
        number: 138,
        text: "How would you like to celebrate a perfect day dedicated to your wife?"
      },
      {
        number: 139,
        text: "If your wife could spend a day in any era or event in history, where would she go and why?"
      },
      {
        number: 140,
        text: "If you could give your wife something she has always desired, no matter the cost, what would it be?"
      },
      {
        number: 141,
        text: "If your wife worked in the film industry, what would she win an Oscar for?"
      },
      {
        number: 142,
        text: "If your wife became famous around the world, what would she be known for?"
      },
      {
        number: 143,
        text: "What superpower would you like to give your wife and why?"
      },
      {
        number: 144,
        text: "If you could describe your wife's ideal future, what would it look like?"
      },
      {
        number: 145,
        text: "If your wife could change one thing in the world, what do you think it would be?"
      },
      {
        number: 146,
        text: "What's the most important thing you would want to tell your wife if you had only one chance?"
      },
      {
        number: 147,
        text: "If you could relive one day in your wife's life, which day would it be and why?"
      },
      {
        number: 148,
        text: "Lastly, is there anything else you'd like to share about your wife?"
      }
    ];
  
    // For consistency, assign wifeQuestions to a common variable name
    const wifeQuestionsArray = wifeQuestions;
  
    // Function to load saved state from localStorage
    function wifeLoadSavedState() {
      for (let i = 0; i < wifeQuestionsArray.length; i++) {
        const savedAnswer = localStorage.getItem(`wife_question_${i}`);
        if (savedAnswer) {
          wifeCompletedQuestions.add(i);
          if (wifeQuestionItems[i]) {
            wifeQuestionItems[i].classList.add("completed");
          }
        }
      }
      wifeUpdateProgress();
    }
  
    // Update progress bar and text
    function wifeUpdateProgress() {
      const completedCount = wifeCompletedQuestions.size;
      const totalQuestions = wifeQuestionsArray.length;
      const progressPercentage = (completedCount / totalQuestions) * 100;
      wifeProgressFill.style.width = `${progressPercentage}%`;
      wifeProgressText.textContent = `${completedCount} pages completed`;
    }
  
    // Update question display based on current index
    function wifeUpdateQuestion(index) {
      wifeCurrentQuestionIndex = index;
      const questionData = wifeQuestionsArray[index];
  
      // Update question content
      const header = wifeQuestionCard.querySelector(".question-header");
      const text = wifeQuestionCard.querySelector(".question-text");
      const textarea = wifeQuestionCard.querySelector(".answer-input");
  
      header.textContent = `Question ${questionData.number}`;
      text.textContent = questionData.text;
  
      // Load saved answer if it exists
      const savedAnswer = localStorage.getItem(`wife_question_${index}`);
      textarea.value = savedAnswer || "";
  
      // Update navigation arrows
      wifePrevArrow.disabled = index === 0;
      wifeNextArrow.disabled = index === wifeQuestionsArray.length - 1;
  
      // Update sidebar active state
      wifeQuestionItems.forEach((q) => q.classList.remove("active"));
      if (wifeQuestionItems[index]) {
        wifeQuestionItems[index].classList.add("active");
        wifeQuestionItems[index].scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
  
      // Update preview content
      const wifePreviewQuestion = document.querySelector(".book-question");
      const wifePreviewAnswer = document.querySelector(".book-answer");
      const wifePageNumber = document.querySelector(".page-number");
  
      wifePreviewQuestion.textContent = questionData.text;
      wifePreviewAnswer.textContent = savedAnswer || "Your answer will appear here";
      wifePageNumber.textContent = questionData.number;
    }
  
    // Save button click handler
    wifeSaveBtn.addEventListener("click", () => {
      const textarea = wifeQuestionCard.querySelector(".answer-input");
      const answer = textarea.value;
      const wifePreviewAnswer = document.querySelector(".book-answer");
  
      if (answer.trim() === "") {
        localStorage.removeItem(`wife_question_${wifeCurrentQuestionIndex}`);
        wifeCompletedQuestions.delete(wifeCurrentQuestionIndex);
        if (wifeQuestionItems[wifeCurrentQuestionIndex]) {
          wifeQuestionItems[wifeCurrentQuestionIndex].classList.remove("completed");
        }
      } else {
        localStorage.setItem(`wife_question_${wifeCurrentQuestionIndex}`, answer);
        wifeCompletedQuestions.add(wifeCurrentQuestionIndex);
        if (wifeQuestionItems[wifeCurrentQuestionIndex]) {
          wifeQuestionItems[wifeCurrentQuestionIndex].classList.add("completed");
        }
      }
  
      wifePreviewAnswer.textContent = answer || "Your answer will appear here";
      wifeUpdateProgress();
    });
  
    // Attach click handlers to each question item
    wifeQuestionItems.forEach((item, index) => {
      item.addEventListener("click", () => {
        wifeUpdateQuestion(index);
      });
    });
  
    // Navigation arrow handlers
    wifePrevArrow.addEventListener("click", () => {
      if (wifeCurrentQuestionIndex > 0) {
        wifeUpdateQuestion(wifeCurrentQuestionIndex - 1);
      }
    });
  
    wifeNextArrow.addEventListener("click", () => {
      if (wifeCurrentQuestionIndex < wifeQuestionsArray.length - 1) {
        wifeUpdateQuestion(wifeCurrentQuestionIndex + 1);
      }
    });
  
    // Update preview in real-time as the answer is typed
    const wifeAnswerInput = wifeQuestionCard.querySelector(".answer-input");
    const wifePreviewAnswerRealTime = document.querySelector(".book-answer");
    wifeAnswerInput.addEventListener("input", (e) => {
      const answer = e.target.value;
      wifePreviewAnswerRealTime.textContent = answer || "Your answer will appear here";
    });
  
    // Initialize state and display the first question
    wifeLoadSavedState();
    wifeUpdateQuestion(0);
  
    // Handle other buttons – make sure your selectors match your HTML structure
    const wifeGoToPhotosBtn = document.querySelector(".sidebar-btn:nth-child(1)");
    const wifeQuestionsView = document.querySelector(".questions-view");
    const wifePhotosView = document.querySelector(".photos-view");
    const wifeFinishBookBtn = document.querySelector(".finish-book");
  
    wifeGoToPhotosBtn.addEventListener("click", function () {
      wifeQuestionsView.style.display = "none";
      wifePhotosView.style.display = "flex";
  
      // Update progress in photos view
      const completedCount = Array.from({ length: wifeQuestionsArray.length }).filter((_, i) => localStorage.getItem(`wife_question_${i}`)).length;
      const wifePhotosProgressFill = wifePhotosView.querySelector(".progress-fill");
      const wifePhotosProgressText = wifePhotosView.querySelector(".progress-text");
      const progressPercentage = (completedCount / wifeQuestionsArray.length) * 100;
      wifePhotosProgressFill.style.width = `${progressPercentage}%`;
      wifePhotosProgressText.textContent = `${completedCount} pages completed`;
  
      const wifePhotosChangeCoverBtn = wifePhotosView.querySelector(".sidebar-btn:nth-child(2)");
      wifePhotosChangeCoverBtn.addEventListener("click", function () {
        window.location.href = "cover_wife.html";
      });
    });
  
    const wifeGoToQuestionsBtn = wifePhotosView.querySelector(".sidebar-btn:nth-child(1)");
    wifeGoToQuestionsBtn.addEventListener("click", function () {
      wifePhotosView.style.display = "none";
      wifeQuestionsView.style.display = "flex";
    });
  
    const wifeChangeCoverBtn = document.querySelector(".sidebar-btn:nth-child(2)");
    wifeChangeCoverBtn.addEventListener("click", function () {
      window.location.href = "cover_wife.html";
    });
  
    document.querySelector(".save-btn").addEventListener("click", function() {
      let userInput = document.querySelector(".answer-input").value;
      document.querySelector(".book-answer").innerHTML = userInput.replace(/\n/g, "<br>");
    });
  
    const wifeExitBtn = document.querySelector(".sidebar-btn:nth-child(4)");
    wifeExitBtn.addEventListener("click", function () {
      localStorage.removeItem('token');
      window.location.href = "login.html";
    });
  
    wifeFinishBookBtn.addEventListener("click", function () {
      let answers = {};
      for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        if (key.startsWith("wife_question_")) {
          let index = key.replace("wife_question_", "");
          answers[index] = localStorage.getItem(key);
        }
      }
      if (Object.keys(answers).length >= 3) {
        wifeGenerateBook(answers);
      } else {
        alert('You should answer more questions');
      }
    });
  
    async function wifeGenerateBook(answers) {
      const prompt = `
    Imagine you are the greatest writer in the world, tasked with crafting an extraordinary book about my wife.
    Your primary focus should be to preserve the essence and details of my original responses while refining grammar and enhancing style.
    Write the book as if it is personally addressed from me to my wife.
    
    After each Question and Answer pair, on a new line, insert exactly this delimiter: %%PAGE_BREAK%%
    This delimiter must appear after every pair, ensuring that each pair is on its own page.
    Now, using the provided questions and answers, transform them into a well-written book:
    ${Object.entries(answers)
      .map(([key, answer]) => {
        const index = parseInt(key, 10);
        if (!isNaN(index) && wifeQuestionsArray[index]) {
          return `Q: ${wifeQuestionsArray[index].text}\nA: ${answer}\n%%PAGE_BREAK%%`;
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
          const saveToDb = await wifeSaveBookToDb(fullText);
          if (saveToDb) {
            const generatedPages = fullText
              .split("%%PAGE_BREAK%%")
              .map(page => page.trim())
              .filter(page => page.length > 0);
            localStorage.setItem("generatedWifeBook", JSON.stringify(generatedPages));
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
  
    async function wifeSaveBookToDb(answer) {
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
        return false;
      }
    }
  });
  