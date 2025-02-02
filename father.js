document.addEventListener("DOMContentLoaded", function () {
  const questionItems = document.querySelectorAll(".question-item");
  const saveBtn = document.querySelector(".save-btn");

  function loadSavedState() {
    questionItems.forEach((item, index) => {
      if (localStorage.getItem(`father_question_${index}`)) {
        item.classList.add("completed"); // Ensure highlight persists
      }
    });
  }

  saveBtn.addEventListener("click", () => {
    const textarea = document.querySelector(".answer-input");
    const answer = textarea.value.trim();
    const activeQuestion = document.querySelector(".question-item.active");

    if (!activeQuestion) return;

    const currentIndex = activeQuestion.dataset.index;

    if (answer) {
      localStorage.setItem(`father_question_${currentIndex}`, answer);
      activeQuestion.classList.add("completed");
    } else {
      localStorage.removeItem(`father_question_${currentIndex}`);
      activeQuestion.classList.remove("completed");
    }
  });

  loadSavedState();

  const navItems = document.querySelectorAll(".question-item");
  const contentCard = document.querySelector(".question-card");
  const previousBtn = contentCard.querySelector(".prev-arrow");
  const nextBtn = contentCard.querySelector(".next-arrow");
  const progressBar = document.querySelector(".progress-fill");
  const progressCounter = document.querySelector(".progress-text");
  const storeBtn = document.querySelector(".save-btn");

  let activeIndex = 0;
  let answeredSet = new Set();

  // Store data separately for father
  const prompts = [
    { id: 1, query: "Introduce yourself: what is your name, to whom and why did you decide to dedicate this book?" },
    { id: 2, query: "How old was your father when you were born? Tell us about your birthday." },
    { id: 3, query: 'The word "father" is only 6 letters. But what do they mean to you?' },
    { id: 4, query: "What does a father's love mean to you?" },
    { id: 5, query: "How do you express your love and gratitude to your father in your daily life?" },
    { id: 6, query: "What do you think your father values most about you?" },
      {
        id: 7,
        query: "What do you value most about your father? What are you grateful to him for?",
      },
      {
        id: 8,
        query: "How does your father react to your success?",
      },
      {
        id: 9,
        query: "How does your father react to your failures?",
      },
      {
        id: 10,
        query: "How has your attitude towards your father changed over time? How is it different from what it was like as a child?",
      },
      {
        id: 11,
        query: "What kind of support did your father give you when you went through difficult periods?",
      },
      {
        id: 12,
        query: "Tell us about the moment you first realized how much your father does for you.",
      },
      {
        id: 13,
        query: "Tell us about a time when your father showed unusual tolerance or understanding towards you.",
      },
      {
        id: 14,
        query: "Tell us about a time when your father showed incredible strength or courage.",
      },
      {
        id: 15,
        query: "If you could change one thing in your relationship, what would it be?",
      },
      {
        id: 16,
        query: "What life lesson from your father do you consider the most valuable? What advice has had the greatest impact on your life?",
      },
      {
        id: 17,
        query: "What's the best relationship advice you've gotten from your dad?",
      },
      {
        id: 18,
        query: "What important lessons did your dad teach you about friendship?",
      },
      {
        id: 19,
        query: "How did your father influence your life goals?",
      },
      {
        id: 20,
        query: "Describe how your father inspired you to become the person you are today.",
      },
      {
        id: 21,
        query: "How does your father influence your choice of career or hobbies?",
      },
      {
        id: 22,
        query: "Complete the statement: I am proud of my father because...",
      },
      {
        id: 23,
        query: "Complete the statement: He can be proud of me because...",
      },
      {
        id: 24,
        query: "What is the most important thing he taught you?",
      },
      {
        id: 25,
        query: "Tell us about a time when your father did something special for you that remains in your memory.",
      },
      {
        id: 26,
        query: "What did you do to make a good impression on your dad or make him proud?",
      },
      {
        id: 27,
        query: "Tell us about a situation when your father really surprised you.",
      },
      {
        id: 28,
        query: "How often do you confess your love to your father?",
      },
      {
        id: 29,
        query: 'When was the last time you told him "I love you"?',
      },
      {
        id: 30,
        query: "What was the most tender name he called you? How does he address you in everyday life?",
      },
      {
        id: 31,
        query: "What is the earliest memory you can remember of your father?",
      },
      {
        id: 32,
        query: "Describe a childhood moment with your father that still makes you smile.",
      },
      {
        id: 33,
        query: "Is there a special way your father showed his love as a child?",
      },
      {
        id: 34,
        query: "What story did your father most often tell you before bed?",
      },
      {
        id: 35,
        query: "What childhood activity or game did your father enjoy playing with you?",
      },
      {
        id: 36,
        query: "What item from your childhood does your father still keep, and why is it precious to him?",
      },
      {
        id: 37,
        query: "Is there a childhood habit that dad still remembers with a smile?",
      },
      {
        id: 38,
        query: "What childhood success or achievement does your father still remember?",
      },
      {
        id: 39,
        query: "What family trips or adventures did you organize with your father as a child?",
      },
      {
        id: 40,
        query: "How did your father celebrate your first steps, first word, first day of school?",
      },
      {
        id: 41,
        query: "What passion or hobby did you develop thanks to your father as a child?",
      },
      {
        id: 42,
        query: "The lullaby he sang to you as a child.",
      },
      {
        id: 43,
        query: "A game you often played with him as children.",
      },
      {
        id: 44,
        query: "What childhood behavior or habit of yours irritated him the most?",
      },
      {
        id: 45,
        query: "The most severe punishment you received from your father. And for what?",
      },
      {
        id: 46,
        query: "Did you have common traditions with your father as a child?",
      },
      {
        id: 47,
        query: "What tradition would you like to introduce into your family now?",
      },
      {
        id: 48,
        query: "Tell us about the funniest or most unusual memory you shared with your father.",
      },
      {
        id: 49,
        query: "What was the most memorable gift from your father for you and why?",
      },
      {
        id: 50,
        query: "What's the best gift you ever gave your dad and how did he react to it?",
      },
      {
        id: 51,
        query: "The best birthday your father ever gave you.",
      },
      {
        id: 52,
        query: "If you could go back in time and spend one day with your dad, what day would it be and why?",
      },
      {
        id: 53,
        query: "What is the biggest life lesson you've learned from your father?",
      },
      {
        id: 54,
        query: "How does your father create a sense of home and security?",
      },
      {
        id: 55,
        query: "How did your father teach you to be responsible and independent?",
      },
      {
        id: 56,
        query: "Which of your father's habits do you admire the most?",
      },
      {
        id: 57,
        query: "What unique traditions does your father maintain in the family?",
      },
      {
        id: 58,
        query: "What does your father always say about family values?",
      },
      {
        id: 59,
        query: "How does your father instill in you a sense of belonging and identity?",
      },
      {
        id: 60,
        query: "What does your father do to bring joy and excitement into your life?",
      },
        {
          id: 61,
          query: "How does your father feel about pets? Does he have a favorite?",
        },
        {
          id: 62,
          query: "How does your father teach you to value family and friendships?",
        },
        {
          id: 63,
          query: "Is there a family gathering or tradition that your father values most?",
        },
        {
          id: 64,
          query: "What heirlooms or items has your father passed down to you?",
        },
        {
          id: 65,
          query: "How did your father help you with school or personal projects?",
        },
        {
          id: 66,
          query: "Was there a subject your father particularly loved or struggled with in school?",
        },
        {
          id: 67,
          query: "How did your father react to your achievements in school?",
        },
        {
          id: 68,
          query: "Tell us about a school event where your father was especially proud of you.",
        },
        {
          id: 69,
          query: "Describe a school incident where your father had to step in to support or discipline you.",
        },
        {
          id: 70,
          query: "How did your father support you in studying for exams or preparing for challenges?",
        },
        {
          id: 71,
          query: "Did your father celebrate your milestones like graduation in a special way?",
        },
        {
          id: 72,
          query: "Name 5 words that describe your father.",
        },
        {
          id: 73,
          query: "What have you learned about your father from other people's stories?",
        },
        {
          id: 74,
          query: "What story does he always like to tell about his past?",
        },
        {
          id: 75,
          query: "How would you describe your father to a stranger?",
        },
        {
          id: 76,
          query: "What qualities do you share with your father? In what ways are you alike?",
        },
        {
          id: 77,
          query: "In what ways are you different from your father?",
        },
        {
          id: 78,
          query: "Tell us about the most significant promise you made to your father.",
        },
        {
          id: 79,
          query: "Is there any question you've always wanted to ask your father?",
        },
        {
          id: 80,
          query: "Is there a secret that your father doesn't know about?",
        },
        {
          id: 81,
          query: "Have you ever hidden something from your father to protect him or yourself?",
        },
        {
          id: 82,
          query: "What is something you would like to apologize to your father for?",
        },
        {
          id: 83,
          query: "What advice from your father did you ignore, but later realized he was right?",
        },
        {
          id: 84,
          query: "Describe the last time you made your father truly happy.",
        },
        {
          id: 85,
          query: "Describe a time when your father was really disappointed in you.",
        },
        {
          id: 86,
          query: "What topics do you and your father often disagree about?",
        },
        {
          id: 87,
          query: "What's the best way to make peace with your father after a disagreement?",
        },
        {
          id: 88,
          query: "Is there something you and your father will never see eye to eye on?",
        },
        {
          id: 89,
          query: "What is the funniest excuse you ever gave your father?",
        },
        {
          id: 90,
          query: "Tell us about a time when you did something mischievous and didn’t get caught.",
        },
        {
          id: 91,
          query: "Describe a moment when you realized your father was right, but you were too stubborn to admit it.",
        },
        {
          id: 92,
          query: "Is there something your father always teases you about?",
        },
        {
          id: 93,
          query: "Are there things you always tease your father about?",
        },
        {
          id: 94,
          query: "Was there a time when your father supported you even when he didn’t fully agree?",
        },
        {
          id: 95,
          query: "Is there something your father gave you that holds special meaning?",
        },
        {
          id: 96,
          query: "Name some of your friends or acquaintances that your father liked.",
        },
        {
          id: 97,
          query: "Name some of your friends or acquaintances that your father did not like.",
        },
        {
          id: 98,
          query: "What does your father worry about most when it comes to you?",
        },
        {
          id: 99,
          query: "Are there any places your father enjoys visiting frequently?",
        },
        {
          id: 100,
          query: "What is your father's favorite pastime or hobby?",
        },
        {
          id: 101,
          query: "What is something new your father wants to learn or try?",
        },
        {
          id: 102,
          query: "What activity do you and your father enjoy doing together?",
        },
        {
          id: 103,
          query: "Do you have a photo with your father that is especially meaningful to you?",
        },
        {
          id: 104,
          query: "Is there a special item in your home that reminds you of your father?",
        },
        {
          id: 105,
          query: "What does your father consider his greatest achievement?",
        },
        {
          id: 106,
          query: "What can instantly cheer up your father when he's feeling down?",
        },
        {
          id: 107,
          query: "How does your father like to unwind and relax?",
        },
        {
          id: 108,
          query: "What is one reason you love your father today?",
        },
        {
          id: 109,
          query: "What are your father’s favorite flowers, if any?",
        },
        {
          id: 110,
          query: "What book/movie/song reminds you of your father?",
        },
        {
          id: 111,
          query: "If your father could have one wish granted, what do you think it would be?",
        },
        {
          id: 112,
          query: "Is there a place or country your father dreams of visiting?",
        },
        {
          id: 113,
          query: "How does your father feel about traveling? Where does he like to go?",
        },
        {
          id: 114,
          query: "Tell us about the last vacation you spent with your father.",
        },
        {
          id: 115,
          query: "Complete the statement: My father scares me the most when he...",
        },
        {
          id: 116,
          query: "Do you and your father have an unspoken rule or tradition?",
        },
        {
          id: 117,
          query: "What core principles or values does your father hold?",
        },
        {
          id: 118,
          query: "Rate your father's sense of style from 1 to 10.",
        },
        {
          id: 119,
          query: "Rate your father's financial skills from 1 to 10.",
        },
        {
          id: 120,
          query: "How does your father feel about technology and social media?",
        },
        {
          id: 121,
          query: "How does your father react to major social changes?",
        },
        {
          id: 122,
          query: "What song do you associate most with your father?",
        },
        {
          id: 123,
          query: "What type of music does your father enjoy?",
        },
        {
          id: 124,
          query: "What is your father's favorite movie or TV series?",
        },
        {
          id: 125,
          query: "What is your father exceptionally good at?",
        },
        {
          id: 126,
          query: "Does your father have a hidden talent?",
        },
        {
          id: 127,
          query: "What is your father's best recipe?",
        },
        {
          id: 128,
          query: "Is there a meal your father only makes on special occasions?",
        },
        {
          id: 129,
          query: "How does your father start his day?",
        },
        {
          id: 130,
          query: "Describe what a perfect day would look like for your father.",
        },
        {
          id: 131,
          query: "What does your father like to do in his free time?",
        },
        {
          id: 132,
          query: "What is the most important thing your father ever taught you?",
        },
        {
          id: 133,
          query: "What day in your father’s life do you think was the most important?",
        },
        {
          id: 134,
          query: "Lastly, is there anything you would like to add about your father?",
        },
        
          {
            id: 134,
            query: "What book would you recommend to your father?",
          },
          {
            id: 135,
            query: "What movie would you recommend to your father?",
          },
          {
            id: 136,
            query: "If your father had pursued a different career, what do you think it would have been?",
          },
          {
            id: 137,
            query: "Describe your ideal relationship with your father. What would it look like?",
          },
          {
            id: 138,
            query: "What do you think your father was like at your age?",
          },
          {
            id: 139,
            query: "How would you like to celebrate your father's next birthday?",
          },
          {
            id: 140,
            query: "If your father could spend a day doing anything he wanted, what would he do?",
          },
          {
            id: 141,
            query: "If you could give your father one meaningful gift, what would it be?",
          },
          {
            id: 142,
            query: "If your father became famous, what would he be famous for?",
          },
          {
            id: 143,
            query: "What superpower would you give your father if you could?",
          },
          {
            id: 144,
            query: "If you could describe your father’s perfect day, what would it look like?",
          },
          {
            id: 145,
            query: "If your father could change one thing about his life, what do you think it would be?",
          },
          {
            id: 146,
            query: "What's the most important thing your father ever taught you?",
          },
          {
            id: 147,
            query: "What day in your father’s life do you think was the most important?",
          },
          {
            id: 148,
            query: "Lastly, is there anything you would like to add about your father?",
          }
        
      

    
    
  ];

  function retrieveSavedState() {
    for (let i = 0; i < prompts.length; i++) {
      const savedResponse = localStorage.getItem(`father_response_${i}`);
      if (savedResponse) {
        answeredSet.add(i);
        navItems[i].classList.add("completed"); // Ensure highlight persists
      }
    }
    refreshProgress();
  }

  function refreshProgress() {
    const filledCount = answeredSet.size;
    const totalCount = prompts.length;
    const progressRatio = (filledCount / totalCount) * 100;

    progressBar.style.width = `${progressRatio}%`;
    progressCounter.textContent = `${filledCount} pages completed`;
  }

  function switchPrompt(index) {
    activeIndex = index;
    const promptData = prompts[index];

    const title = contentCard.querySelector(".question-header");
    const description = contentCard.querySelector(".question-text");
    const inputArea = contentCard.querySelector(".answer-input");

    title.textContent = `Question ${promptData.id}`;
    description.textContent = promptData.query;

    const storedResponse = localStorage.getItem(`father_response_${index}`);
    inputArea.value = storedResponse || "";

    previousBtn.disabled = index === 0;
    nextBtn.disabled = index === prompts.length - 1;

    navItems.forEach((q) => q.classList.remove("active"));
    navItems[index].classList.add("active");

    navItems[index].scrollIntoView({ behavior: "smooth", block: "nearest" });

    const previewTitle = document.querySelector(".book-question");
    const previewResponse = document.querySelector(".book-answer");
    const pageNumber = document.querySelector(".page-number");

    previewTitle.textContent = promptData.query;
    previewResponse.textContent = storedResponse || "Your answer will appear here";
    pageNumber.textContent = promptData.id;
  }

  storeBtn.addEventListener("click", () => {
    const inputArea = contentCard.querySelector(".answer-input");
    const userInput = inputArea.value;
    const previewResponse = document.querySelector(".book-answer");

    if (userInput.trim() === "") {
      localStorage.removeItem(`father_response_${activeIndex}`);
      answeredSet.delete(activeIndex);
      navItems[activeIndex].classList.remove("completed");
    } else {
      localStorage.setItem(`father_response_${activeIndex}`, userInput);
      answeredSet.add(activeIndex);
      navItems[activeIndex].classList.add("completed");
    }

    previewResponse.textContent = userInput || "Your answer will appear here";
    refreshProgress();
  });

  navItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      switchPrompt(index);
    });
  });

  previousBtn.addEventListener("click", () => {
    if (activeIndex > 0) {
      switchPrompt(activeIndex - 1);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (activeIndex < prompts.length - 1) {
      switchPrompt(activeIndex + 1);
    }
  });

  const inputArea = contentCard.querySelector(".answer-input");
  const previewResponse = document.querySelector(".book-answer");

  inputArea.addEventListener("input", (e) => {
    const userInput = e.target.value;
    previewResponse.textContent = userInput || "Your answer will appear here";
  });

  retrieveSavedState();
  switchPrompt(0);

  const viewPhotosBtn = document.querySelector(".sidebar-btn:nth-child(1)");
  const questionScreen = document.querySelector(".questions-view");
  const photoScreen = document.querySelector(".photos-view");

  function countFilledResponses() {
    let storedResponses = [];
    for (let i = 0; i < prompts.length; i++) {
      const response = localStorage.getItem(`father_response_${i}`);
      if (response) {
        storedResponses.push(response);
      }
    }
    return storedResponses.length;
  }

  viewPhotosBtn.addEventListener("click", function () {
    document.querySelector(".questions-view").style.display = "none";
    document.querySelector(".photos-view").style.display = "flex";

    const filledCount = countFilledResponses();
    const photoProgressBar = photoScreen.querySelector(".progress-fill");
    const photoProgressCounter = photoScreen.querySelector(".progress-text");

    const progressRatio = (filledCount / prompts.length) * 100;
    photoProgressBar.style.width = `${progressRatio}%`;
    photoProgressCounter.textContent = `${filledCount} pages completed`;

    const changeCoverBtn = photoScreen.querySelector(".sidebar-btn:nth-child(2)");
    changeCoverBtn.addEventListener("click", function () {
      window.location.href = "cover_father.html";
    });
  });

  const returnToQuestionsBtn = photoScreen.querySelector(".sidebar-btn:nth-child(1)");
  returnToQuestionsBtn.addEventListener("click", function () {
    document.querySelector(".photos-view").style.display = "none";
    document.querySelector(".questions-view").style.display = "flex";
  });

  const modifyCoverBtn = document.querySelector(".sidebar-btn:nth-child(2)");
  modifyCoverBtn.addEventListener("click", function () {
    window.location.href = "cover_father.html";
  });

  document.querySelector(".save-btn").addEventListener("click", function () {
    let userInput = document.querySelector(".answer-input").value;
    document.querySelector(".book-answer").innerHTML = userInput.replace(/\n/g, "<br>");
  });

  const signOutBtn = document.querySelector(".sidebar-btn:nth-child(4)");
  signOutBtn.addEventListener("click", function () {
    window.location.href = "login.html";
  });
});
