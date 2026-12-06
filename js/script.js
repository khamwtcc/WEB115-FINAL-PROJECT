// Declare constant variables for player data.
let player_name = "";
let relationship_status = "";
let choice = null;

// Declare variables for html section/page content.
let start_screen = document.getElementById("start-screen");
let story_screen = document.getElementById("story-screen");
let selection_screen = document.getElementById("selection-screen");
let img_container = document.getElementById("image-container");

// Declare variables for player input confirmations.
const player_name_input = document.getElementById("player-name");
const gender_input = document.getElementById("gender");
const status_input = document.getElementById("status");
const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");

// Declare scene and screen tracker variables.
let current_screen = start_screen;
let prev_decision = null;
let next_scene = null;

// Declare a progress bar variable that updates when story advances.
const progress = document.getElementById("progress-timeline");

// Declare variable for the next button.
const start_next = document.getElementById("next-button");
// Add an event listener to the next button that adds functionality.
start_next.addEventListener("click", (event) => {
    // Prevent default submission of form.
    event.preventDefault();
    
    // Determine the current screen.
    if (current_screen === start_screen) {
        // If current_screen is the start screen, next_scene is scene 1.
        next_scene = "scene_one";
    } else if (current_screen === selection_screen) {
        // Check if the current screen is a selection screen, apply_decision function so the choice affects the stories flow.
        apply_decision();
        current_decision = null;
    }

    // Determine the type of scene being called next by searching regular expression to find the word "decision".
    if (next_scene.search(/decision/i) != -1) {
        // If the next_scene is a decision scene, call load_decision to load the decision scene.
        load_decision(next_scene);
    } else {
        // Otherwise, call load_scene to load the next story context screen.
        load_scene(next_scene);
    }
});

// Function to apply a choice that affects the story flow.
function apply_decision() {
    // Determine which choice was selected to update guest variable.
    if (choice1.checked) {
        // If choice 1 was selected, set choice to 0.
        next_scene = scenes[prev_decision].next[0];
    }
    if (choice2.checked) {
        // If choice 2 was selected, set choice to 1.
        next_scene = scenes[prev_decision].next[1];
    }
}

// Function to load decisions scenes.
function load_decision(scene) {
    // Determine if the current_screen is the start_screen.
    if (current_screen == start_screen) {
        // If so, hide the start screen and unhide the image container.
        start_screen.hidden = true;
        img_container.hidden = false;
        document.getElementById("back-button").hidden = false;
    } else {
        // Otherwise, hide the story screen.
        story_screen.hidden = true;
    }
    // Disable the next button.
    start_next.disabled = true;
    // Show the selection screen.
    selection_screen.hidden = false;

    // Update the current_decision variable.
    prev_decision = scene;
    // Set the current_screen to selection_screen
    current_screen = selection_screen;

    // Create a story variable to hold the dictionary information of the scene to be loaded.
    const story = scenes[scene];

    // Load the image of the scene from the scenes image attribute in the dictionary.
    document.getElementById("story-image").src = story.img;
    // Load the summary of the of the scene from the scenes context attribute in the dictionary.
    document.getElementById("story-summary").innerHTML = story.context;
    // Load the choice labels of the scene from the scenes choice attributes in the dictionary.
    document.getElementById("choice1-label").innerHTML = story.choice_one;
    document.getElementById("choice2-label").innerHTML = story.choice_two
}

// Function to load story context scenes.
function load_scene(scene) {
    // Determine if the current_screen is the start_screen.
    if (current_screen === start_screen) {
        // If so, hide the start screen and unhide the image container.
        start_screen.hidden = true;
        img_container.hidden = false;
        document.getElementById("back-button").hidden = false;
    } else {
        // Otherwise, hide the selection screen.
        selection_screen.hidden = true;
    }
    // Show the story_screen.
    story_screen.hidden = false;

    // Set the current_screen to story_screen
    current_screen = story_screen;

    // Create a story variable to hold the dictionary information of the scene to be loaded.
    const story = scenes[scene];

    // Load the image of the scene from the scenes image attribute in the dictionary.
    document.getElementById("story-image").src = story.img;
    // Load the heading of the scene from the scenes heading attribute in the dictionary.
    document.getElementById("scene-heading").innerHTML = story.heading;
    
    // Update the innerHTML of the scene-content paragraph with the starting text in the context attribute.
    document.getElementById("scene-content").innerHTML = story.context.start_text + "<br><br>";
    
    if (relationship_status === "S") {
        // If the relationship status is married with children, use a for loop to loop through the with_children array in the context attribute.
        for (let i = 0; i < story.context.lines_one.length; i++) {
            // Update the innerHTML of the scene-content paragraph with the with_children text in context attribute.
            document.getElementById("scene-content").innerHTML += story.context.lines_one[i] + "<br>";
        }
    } else {
        // If the relationship status is married or no guest is being brought, use a for loop to loop through the no_guest array in the context attribute.
        for (let i = 0; i < story.context.lines_two.length; i++) {
            // Update the innerHTML of the scene-content paragraph with the no_guest text in context attribute.
            document.getElementById("scene-content").innerHTML += story.context.lines_two[i] + "<br>";
        }
    }

    // Update next screen to the no_guest attribute of the next dictionary attribute of the scene dictionary.
    next_scene = story.next;
}

// Declare a profile_form variable for the game-form, to check validity.
const profile_form = document.getElementById("game-form");
// Function checking the profile attributes validity, making sure they have been filled out.
profile_form.addEventListener("input", function(){
    // Update variables for name and relationship.
    player_name = document.getElementById("player-name").value;
    relationship_status = document.getElementById("status").value;

    // If the current_screen is the start screen.
    if (current_screen === start_screen) {
        // Determine whether the player_name and relationship_status variables have been filled.
        if (player_name_input.checkValidity() && status_input.checkValidity() && gender_input.checkValidity()) {
            // If so, enable the next button.
            start_next.disabled = false
        } else {
            // Otherwise, disable the next button.
            start_next.disabled = true
        }
    }
    // Otherwise, if the current_screen is the selection screen.
    else if (current_screen === selection_screen) {
        // Determine whether an option has been checked.
        if (choice1.checked || choice2.checked) {
            // If so, enable the next button.
            start_next.disabled = false
        } else {
            // Otherwise, disable the next button.
            start_next.disabled = true
        }
    }
});