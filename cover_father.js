document.addEventListener("DOMContentLoaded", function () {
  // Handle back button
  const backBtn = document.querySelector(".back-btn");
  if (backBtn) {
      backBtn.addEventListener("click", function () {
          window.history.back();
      });
  }

  // Handle pattern selection with preview update
  const patternItems = document.querySelectorAll(".pattern-item");
  const selectedPattern = document.getElementById("selectedPattern");

  // Set first pattern as active by default and update preview
  if (patternItems.length > 0) {
      const firstPattern = patternItems[0];
      firstPattern.classList.add("active");
      const firstPatternImg = firstPattern.querySelector("img");
      if (firstPatternImg) {
          selectedPattern.src = firstPatternImg.src;
      }
  }

  // Add click handlers to pattern items
  patternItems.forEach((item) => {
      item.addEventListener("click", function () {
          // Remove active class from all patterns
          patternItems.forEach((p) => p.classList.remove("active"));

          // Add active class to clicked pattern
          this.classList.add("active");

          // Update preview image
          const img = this.querySelector("img");
          if (img) {
              selectedPattern.src = img.src;
          }
      });
  });

  // Handle real-time preview of text inputs
  const inputs = document.querySelectorAll(".cover-input");
  const hideCheckbox = document.getElementById("hideOnCover");

  function updatePreview() {
      const bookTitle = inputs[2].value;
      const yourName = inputs[0].value;
      const fatherName = inputs[1].value; // Changed from motherName

      document.getElementById("bookTitlePreview").textContent = bookTitle;
      document.getElementById("namePreview").textContent = yourName;
      document.getElementById("motherNamePreview").textContent =
          hideCheckbox.checked ? "" : fatherName;
  }

  inputs.forEach((input) => {
      input.addEventListener("input", updatePreview);
  });

  hideCheckbox.addEventListener("change", updatePreview);

  // Handle save button
  const saveBtn = document.querySelector(".save-btn");
  if (saveBtn) {
      saveBtn.addEventListener("click", () => {
          const coverDataFather = {
              yourName: inputs[0].value,
              fatherName: inputs[1].value, // Changed key name
              hideFatherName: hideCheckbox.checked, // Changed key name
              bookTitle: inputs[2].value,
              selectedPattern: selectedPattern.src,
          };

          // Save to a different localStorage key for father
          localStorage.setItem("coverDataFather", JSON.stringify(coverDataFather));

          // Redirect back to questions page
          window.history.back();
      });
  }

  // Load saved data for father if exists
  const savedCoverData = localStorage.getItem("coverDataFather"); // Changed storage key
  if (savedCoverData) {
      const data = JSON.parse(savedCoverData);
      inputs[0].value = data.yourName || "";
      inputs[1].value = data.fatherName || ""; // Changed key name
      hideCheckbox.checked = data.hideFatherName; // Changed key name
      inputs[2].value = data.bookTitle || "";

      // Set the selected pattern
      selectedPattern.src = data.selectedPattern;

      // Update preview
      updatePreview();
  }

  // Initialize preview
  updatePreview();
});
