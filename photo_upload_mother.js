const inputFile = document.querySelector("#file");
const imgView = document.querySelector(".file-upload-design");

inputFile.addEventListener("change", uploadImage);

function uploadImage() {
    if (inputFile.files && inputFile.files[0]) {
        const imgLink = URL.createObjectURL(inputFile.files[0]);

        // Create an <img> element
        const imgElement = document.createElement("img");
        imgElement.src = imgLink;
        imgElement.alt = "Uploaded Image";
        imgElement.style.maxWidth = "100%"; // Ensure the image fits within the container
        imgElement.style.height = "auto"; // Maintain aspect ratio

        // Clear the container and add the image
        imgView.innerHTML = ""; // Remove existing content
        imgView.appendChild(imgElement); // Add the image
        imgView.style.border = "0"; // Remove the border
    }
}