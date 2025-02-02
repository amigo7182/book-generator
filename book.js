// Get references to elements
const bookContainer = document.getElementById("book-container");
const pageContent = document.getElementById("page-content");
const editor = document.getElementById("editor");
const prevPage = document.getElementById("prev-page");
const nextPage = document.getElementById("next-page");
const editToggle = document.getElementById("edit-toggle");
const pageTracker = document.getElementById("page-tracker");

let generatedPages = JSON.parse(localStorage.getItem("generatedBook")) || [];
let currentPage = 0;

// Display a specific page
function displayPage(index) {
  if (index < 0 || index >= generatedPages.length) return;

  currentPage = index;
  pageContent.innerHTML = generatedPages[currentPage].replace(/\n/g, "<br>"); // Preserve line breaks

  // Update buttons and progress text
  prevPage.disabled = currentPage === 0;
  nextPage.disabled = currentPage === generatedPages.length - 1;
  pageTracker.textContent = `Page ${currentPage + 1} of ${generatedPages.length}`;

  // Hide editor initially
  editor.style.display = "none";
  pageContent.style.display = "block";
}

// Handle navigation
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
    localStorage.setItem("generatedBook", JSON.stringify(generatedPages)); // Save changes
    displayPage(currentPage);
    editToggle.textContent = "Edit Page";
  }
});

// Load the first page
displayPage(0);
