document.addEventListener("DOMContentLoaded", function () {
  // Handle back button
  const backBtn = document.querySelector(".back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", function () {
      window.location.href = "javascript:window.history.back();";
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
    const motherName = inputs[1].value;

    document.getElementById("bookTitlePreview").textContent = bookTitle;
    document.getElementById("namePreview").textContent = yourName;
    document.getElementById("motherNamePreview").textContent =
      hideCheckbox.checked ? "" : motherName;
  }

  inputs.forEach((input) => {
    input.addEventListener("input", updatePreview);
  });

  hideCheckbox.addEventListener("change", updatePreview);

  // Handle save button
  const saveBtn = document.querySelector(".save-btn");
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const coverData = {
        yourName: inputs[0].value,
        motherName: inputs[1].value,
        hideMotherName: hideCheckbox.checked,
        bookTitle: inputs[2].value,
        selectedPattern: selectedPattern.src,
      };

      // Save to localStorage
      localStorage.setItem("coverData", JSON.stringify(coverData));

      // Redirect back to questions page
      window.location.href = "javascript:window.history.back()";
    });
  }

  // Load saved data if exists
  const savedCoverData = localStorage.getItem("coverData");
  if (savedCoverData) {
    const data = JSON.parse(savedCoverData);
    inputs[0].value = data.yourName || "";
    inputs[1].value = data.motherName || "";
    hideCheckbox.checked = data.hideMotherName;
    inputs[2].value = data.bookTitle || "";

    // Set the selected pattern
    selectedPattern.src = data.selectedPattern;

    // Update preview
    updatePreview();
  }

  // Initialize preview
  updatePreview();
});
