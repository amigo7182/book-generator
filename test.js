document.getElementById('photoForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const date = document.getElementById('date').value;
    const hideDate = document.getElementById('hideDate').checked;
    const description = document.getElementById('description').value;
    const hideDescription = document.getElementById('hideDescription').checked;
    const selectedQuestion = document.getElementById('questionSelect').value;

    console.log({
        date,
        hideDate,
        description,
        hideDescription,
        selectedQuestion
    });

    alert('Form saved!');
});

document.getElementById('deleteButton').addEventListener('click', function() {
    if (confirm('Are you sure you want to delete?')) {
        document.getElementById('photoForm').reset();
        alert('Form cleared!');
    }
});