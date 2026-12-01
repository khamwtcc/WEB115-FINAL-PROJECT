// Declare constant variables for name and relationship.
let player_name = "";
let relationship_status = "";

// Declare a checker variable and use setInterval to constantly check user profile form.
const checker = setInterval(check_profile, 1000);
// Declare a progress bar variable that updates when story advances.
const progress = document.getElementById("progress-timeline");

// Declare a start_next variable for next-button id.
const start_next = document.getElementById("next-button");
start_next.addEventListener("mousedown", function(event) {
    // Prevent default submission
    event.preventDefault();
    
    // Disable the checker.
    clearInterval(checker);

    // Hide the current menu and open scene 1.
    document.getElementById("start-screen").hidden = true;
    document.getElementById("story-screen").hidden = false;
    document.getElementById("image-container").hidden = false;
    document.getElementById("choice-container").hidden = false;
    document.getElementById("choice-container").disabled = false;
    document.getElementById("back-button").hidden = false;
    start_next.disabled = true;

    // Update the progress bar, adding the next scene.
    const arrival = document.createElement("li");
    const arrival_text = document.createTextNode("Arrival");
    arrival.appendChild(arrival_text);
    progress.appendChild(arrival);
})

// Function checking the profile attributes, making sure they have been filled out.
function check_profile() {
    // Declare constant variables for name and relationship.
    let player_name = document.getElementById("player-name").value;
    let relationship_status = document.getElementById("status").value;

    // Check if player_name and relationship_status variables have been filled.
    if (player_name != "" && relationship_status != "") {
        // Activate the next-button.
        start_next.disabled = false;
    } else {
        start_next.disabled = true;
    }
}