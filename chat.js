const form = document.getElementById("questions-form");
const paginationContainer = document.getElementById("pagination-container");
const pageContent = document.getElementById("page-content");
const editor = document.getElementById("editor");
const prevPage = document.getElementById("prev-page");
const nextPage = document.getElementById("next-page");
const editToggle = document.getElementById("edit-toggle");

let generatedPages = [];
let currentPage = 0;

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const relationship = document.getElementById("relationship").value;
  const events = document.getElementById("events").value;
  const traits = document.getElementById("traits").value;
  const theme = document.getElementById("theme").value;

  const prompt = `
    Let's imagine that you are the best writer in the world and you were asked to write a book from one person about another person.
    Write a detailed 150-200 page book based ont the following information:
    Person's name ${name}.
    Relationship: ${relationship}.
    Key life events: ${events}.
    Unique traits: ${traits}.
    Book theme: ${theme}.
  `;

  try {
    const response = await fetch("http://localhost:3000/api/chat", {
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

      form.style.display = "none";
      paginationContainer.style.display = "block";
    } else {
      alert("No response from AI. Try again.");
    }
  } catch (error) {
    console.error("Error generating book:", error);
    alert("Failed to generate book. Please try again.");
  }
});

function splitIntoPages(text, pageSize) {
  const pages = [];
  let start = 0;
  while (start < text.length) {
    pages.push(text.slice(start, start + pageSize));
    start += pageSize;
  }
  return pages;
}

function displayPage(index) {
  if (index < 0 || index >= generatedPages.length) return;
  currentPage = index;
  pageContent.textContent = generatedPages[currentPage];
  prevPage.disabled = currentPage === 0;
  nextPage.disabled = currentPage === generatedPages.length - 1;
  editor.style.display = "none";
  pageContent.style.display = "block";
}

prevPage.addEventListener("click", () => displayPage(currentPage - 1));
nextPage.addEventListener("click", () => displayPage(currentPage + 1));

editToggle.addEventListener("click", () => {
  if (editor.style.display === "none") {
    editor.value = generatedPages[currentPage];
    editor.style.display = "block";
    pageContent.style.display = "none";
    editToggle.textContent = "Save Changes";
  } else {
    generatedPages[currentPage] = editor.value;
    displayPage(currentPage);
    editToggle.textContent = "Edit Page";
  }
});
