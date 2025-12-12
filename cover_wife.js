document.addEventListener("DOMContentLoaded", function () {
    // Handle back button
    const wifeBackBtn = document.querySelector(".back-btn");
    if (wifeBackBtn) {
      wifeBackBtn.addEventListener("click", function () {
        window.location.href = "javascript:window.history.back();";
      });
    }
  
    // Handle pattern selection with preview update
    const wifePatternItems = document.querySelectorAll(".pattern-item");
    const wifeSelectedPattern = document.getElementById("selectedPattern");
  
    // Set first pattern as active by default and update preview
    if (wifePatternItems.length > 0) {
      const wifeFirstPattern = wifePatternItems[0];
      wifeFirstPattern.classList.add("active");
      const wifeFirstPatternImg = wifeFirstPattern.querySelector("img");
      if (wifeFirstPatternImg) {
        wifeSelectedPattern.src = wifeFirstPatternImg.src;
      }
    }
  
    // Add click handlers to pattern items
    wifePatternItems.forEach((item) => {
      item.addEventListener("click", function () {
        // Remove active class from all patterns
        wifePatternItems.forEach((p) => p.classList.remove("active"));
  
        // Add active class to clicked pattern
        this.classList.add("active");
  
        // Update preview image
        const img = this.querySelector("img");
        if (img) {
          wifeSelectedPattern.src = img.src;
        }
      });
    });
  
    // Handle real-time preview of text inputs
    const wifeInputs = document.querySelectorAll(".cover-input");
    const wifeHideCheckbox = document.getElementById("hideOnCover");
  
    // Change preview IDs if needed (update your HTML accordingly)
    function wifeUpdatePreview() {
      const bookTitle = wifeInputs[2].value;
      const yourName = wifeInputs[0].value;
      const wifeName = wifeInputs[1].value;
  
      document.getElementById("wifeBookTitlePreview").textContent = bookTitle;
      document.getElementById("yourNamePreview").textContent = yourName;
      document.getElementById("wifeNamePreview").textContent =
        wifeHideCheckbox.checked ? "" : wifeName;
    }
  
    wifeInputs.forEach((input) => {
      input.addEventListener("input", wifeUpdatePreview);
    });
  
    wifeHideCheckbox.addEventListener("change", wifeUpdatePreview);
  
    // Handle save button
    const wifeSaveBtn = document.querySelector(".save-btn");
    if (wifeSaveBtn) {
      wifeSaveBtn.addEventListener("click", () => {
        const coverData = {
          yourName: wifeInputs[0].value,
          wifeName: wifeInputs[1].value,
          hideWifeName: wifeHideCheckbox.checked,
          bookTitle: wifeInputs[2].value,
          selectedPattern: wifeSelectedPattern.src,
        };
  
        // Save to localStorage using a different key
        localStorage.setItem("wifeCoverData", JSON.stringify(coverData));
  
        // Redirect back to questions page
        window.location.href = "javascript:window.history.back()";
      });
    }
  
    // Load saved data if exists
    const savedWifeCoverData = localStorage.getItem("wifeCoverData");
    if (savedWifeCoverData) {
      const data = JSON.parse(savedWifeCoverData);
      wifeInputs[0].value = data.yourName || "";
      wifeInputs[1].value = data.wifeName || "";
      wifeHideCheckbox.checked = data.hideWifeName;
      wifeInputs[2].value = data.bookTitle || "";
  
      // Set the selected pattern
      wifeSelectedPattern.src = data.selectedPattern;
  
      // Update preview
      wifeUpdatePreview();
    }
  
    // Initialize preview
    wifeUpdatePreview();
  });
  