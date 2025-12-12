// Get references to elements
const bookAnswer = document.getElementById("book-answer");
const bookQuestion = document.getElementById("book-question");
const pageNumberEl = document.getElementById("page-number");
const prevPage = document.getElementById("prev-page");
const nextPage = document.getElementById("next-page");
const editToggle = document.getElementById("edit-toggle");

let generatedPages = JSON.parse(localStorage.getItem("generatedBook")) || [];
let currentPage = 0;
let editing = false;

// Display a specific page
// Helper function to remove markdown header markers
// Helper function to remove markdown header markers (hashtags)
function removeAsterisks(text) {
  return text.replace(/\*\*/g, '');
}
function cleanText(text) {
  // First, remove markdown header markers (e.g., "#", "##", etc.)
  let cleaned = text.replace(/^#{1,6}\s+/gm, '');
  // Then remove all double asterisks
  cleaned = removeAsterisks(cleaned);
  return cleaned;
}

function removeMarkdownHeaders(text) {
  // This regex removes one or more '#' characters at the start of the line, plus any following spaces.
  return text.replace(/^#{1,6}\s+/gm, '');
}

function displayPage(index) {
  if (index < 0 || index >= generatedPages.length) return;
  
  currentPage = index;
  // Split the page content into lines and remove empty lines
  const lines = generatedPages[currentPage].split("\n").filter(line => line.trim() !== "");
  
  let questionText = "";
  let answerText = "";
  
  if (lines.length > 0) {
    // Remove markdown formatting from the question line
    questionText = cleanText(lines[0]).trim();
    // Remove markdown formatting from the answer portion as well
    answerText = cleanText(lines.slice(1).join("\n")).replace(/\n/g, "<br>");
  }
  
  // Update your elements
  document.getElementById("book-question").innerHTML = questionText;
  document.getElementById("book-answer").innerHTML = answerText;
  document.getElementById("page-number").textContent = currentPage + 1;
  
  // Disable inline editing and update navigation if needed
  bookAnswer.contentEditable = false;
  editToggle.textContent = "Edit Page";
  editing = false;
  
  prevPage.disabled = currentPage === 0;
  nextPage.disabled = currentPage === generatedPages.length - 1;
}








// Toggle inline editing on the preview area
editToggle.addEventListener("click", () => {
  if (!editing) {
    // Enable editing mode
    bookAnswer.contentEditable = true;
    bookAnswer.focus();
    editToggle.textContent = "Save Changes";
    editing = true;
  } else {
    // Save changes and disable editing mode
    // Convert any <br> tags back to newline characters for storage
    const newContent = bookAnswer.innerHTML.replace(/<br\s*[\/]?>/gi, "\n");
    generatedPages[currentPage] = newContent;
    localStorage.setItem("generatedBook", JSON.stringify(generatedPages));
    
    // Disable editing mode
    bookAnswer.contentEditable = false;
    editToggle.textContent = "Edit Page";
    editing = false;
    
    // Refresh display to ensure consistent formatting
    displayPage(currentPage);
  }
});

// Navigation button event handlers
prevPage.addEventListener("click", () => displayPage(currentPage - 1));
nextPage.addEventListener("click", () => displayPage(currentPage + 1));

// Initially display the first page
displayPage(0);
