// Store reviews
const reviews = {
    "AI Chatbot": [],
    "Online Learning Portal": [],
    "Peer Review App": []
};

function submitReview(event) {
    event.preventDefault();

    let reviewer = document.getElementById("reviewer").value;
    let project = document.getElementById("project-select").value;
    let rating = document.getElementById("rating").value;
    let comments = document.getElementById("comments").value;

    if (!reviewer || !rating || !comments) {
        alert("Please fill all fields!");
        return;
    }

    // Save review
    reviews[project].push({
        reviewer: reviewer,
        rating: Number(rating),
        comments: comments
    });

    alert("Review Submitted Successfully!");

    updateSummary(project);

    // Clear form
    document.getElementById("reviewer").value = "";
    document.getElementById("rating").value = "";
    document.getElementById("comments").value = "";
}

function updateSummary(project) {
    let list = reviews[project];

    let avgRating = (
        list.reduce((sum, r) => sum + r.rating, 0) / list.length
    ).toFixed(1);

    let latestFeedback = list[list.length - 1].comments;

    document.getElementById("rating-" + project).textContent = avgRating;
    document.getElementById("feedback-" + project).textContent = latestFeedback;
}
