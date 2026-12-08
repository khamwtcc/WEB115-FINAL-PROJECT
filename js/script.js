// Declare constant variables for player data.
let player_name = "";
let relationship_status = "";
let player_gender = "";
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

// Declare array that tracks of the scenes that have been visited.
let scene_order = [];

// Declare variable for the back button.
const back_button = document.getElementById("back-button");

// Declare variable for the next button.
const start_next = document.getElementById("next-button");

// Declare a progress bar variable that updates when story advances.
const progress = document.getElementById("progress-timeline");

loadCookie();
validateForm();


// Add an event listener to the next button that adds functionality.
start_next.addEventListener("click", (event) => {
    // Prevent default submission of form.
    event.preventDefault();
    
    // Determine the current screen.
    if (current_screen === start_screen) {
        // If current_screen is the start screen, next_scene is scene 1.
        next_scene = "scene_one";
        
        // Call the function to create and set cookies.
        set_cookies("name", player_name);
        set_cookies("status", relationship_status);
        set_cookies("gender", player_gender);
    } else if (current_screen === selection_screen) {
        // Check if the current screen is a selection screen, apply_decision function so the choice affects the stories flow.
        apply_decision();
        current_decision = null;
    }

    // Add the next_scene to the scene_order array.C
    scene_order.push(next_scene);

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

    // Clear choices so prior selections dont carry over.
    choice1.checked = false;
    choice2.checked = false;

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

    // Call replace_text to replace gender specific words with the correct title.
    // Replace any gender specific text in the decisions context attribute.
    let context = replace_text(story.context);
    // Replace any gender specific text in the decisions choice_one attribute.
    let option_one = replace_text(story.choice_one);
    // Replace any gender specific text in the decisions choice_two attribute.
    let option_two = replace_text(story.choice_two);

    // Load the summary of the of the scene from the scenes context attribute in the dictionary.
    document.getElementById("story-summary").innerHTML = context;
    // Load the choice labels of the scene from the scenes choice attributes in the dictionary.
    document.getElementById("choice1-label").innerHTML = option_one;
    document.getElementById("choice2-label").innerHTML = option_two;
}

// Function to load story context scenes.
function load_scene(scene, go_back = false) {
    // Determine if the current_screen is the start_screen.
    if (current_screen === start_screen) {
        // If so, hide the start screen and unhide the image container.
        start_screen.hidden = true;
        img_container.hidden = false;
        back_button.hidden = false;
    } else {
        // Otherwise, hide the selection screen.
        selection_screen.hidden = true;
    }
    // Show the story_screen.
    story_screen.hidden = false;

    // Enable the next button.
    start_next.disabled = false;

    // Set the current_screen to story_screen
    current_screen = story_screen;

    // Create a story variable to hold the dictionary information of the scene to be loaded.
    const story = scenes[scene];

    // Progress bar.
    if (!go_back) {
        scene_list = document.createElement("li");
        list_obj = document.createTextNode(story.heading);
        scene_list.appendChild(list_obj);
        progress.appendChild(scene_list);
    }


    // Load the image of the scene from the scenes image attribute in the dictionary.
    document.getElementById("story-image").src = story.img;
    // Load the heading of the scene from the scenes heading attribute in the dictionary.
    document.getElementById("scene-heading").innerHTML = story.heading;
    
    // Update the innerHTML of the scene-content paragraph with the starting text in the context attribute.
    // document.getElementById("scene-content").innerHTML = story.context.start_text + "<br><br>";
    
    story_text = replace_text(story.context.start_text) + "<br><br>";

    if (relationship_status === "S") {
        // If the relationship status is married with children, use a for loop to loop through the with_children array in the context attribute.
        for (let i = 0; i < story.context.lines_one.length; i++) {
            // Update the innerHTML of the scene-content paragraph with the with_children text in context attribute.
            // document.getElementById("scene-content").innerHTML += story.context.lines_one[i] + "<br>";

            story_text += replace_text(story.context.lines_one[i]) + "<br>";
        }
    } else {
        // If the relationship status is married or no guest is being brought, use a for loop to loop through the no_guest array in the context attribute.
        for (let i = 0; i < story.context.lines_two.length; i++) {
            // Update the innerHTML of the scene-content paragraph with the no_guest text in context attribute.
            // document.getElementById("scene-content").innerHTML += story.context.lines_two[i] + "<br>";

            story_text += replace_text(story.context.lines_two[i]) + "<br>";
        }
    }
    document.getElementById("scene-content").innerHTML = story_text;

    // Update next screen to the no_guest attribute of the next dictionary attribute of the scene dictionary.
    next_scene = story.next;
}

// Back button event listener to go back to the previous scene.
back_button.addEventListener("click", () => {
    if (scene_order.length === 0) {
        return;
    }

    const previous_scene = scene_order.pop();

    if (previous_scene.search(/decision/i) == -1 && progress.children.length > 1) {
        progress.removeChild(progress.lastElementChild);
    }

    if (scene_order.length === 0) {
        show_start_screen();
        return;
    }

    const prev_scene = scene_order[scene_order.length - 1];
    if (prev_scene.search(/decision/i) != -1) {
        load_decision(prev_scene);
    } else {
        load_scene(prev_scene, true);
    }
});

// Function to show the start screen and reset the game state.
function show_start_screen() {
    // Hide the story screen and image container.
    story_screen.hidden = true;
    selection_screen.hidden = true;
    img_container.hidden = true;
    back_button.hidden = true;
    show_start_screen.hidden = false;

    // Reset scene trackers.
    current_screen = start_screen;
    next_scene = null;
    prev_decision = null;

    validateForm();
}

// Replace placeholder text for gender specified text in a single line of text.
function replace_text(text) {
    // Loop through each name-value pair in the gender_dict object.
    for (const [key, value] of Object.entries(gender_dict)) {
        // Create and initialize a variable holding the capitalized version of the replaced word.
        let capitalized = value[player_gender][0].toUpperCase() + value[player_gender].slice(1);
        
        // If the current screen is the selection screen, replace the placeholder with the capitalized replacement.
        if (current_screen === selection_screen) {
            text = text.replaceAll(key, capitalized);
        }
        
        // Replace the placeholder with the capitalized replacement if it's the first word in the line.
        text = text.replaceAll("'" + key, "'" + capitalized);
        // Replace the placeholder with its correlated replacement.
        text = text.replaceAll(key, value[player_gender]);
    }
    // Return the edited line with the replaced values.
    return text;
}

function set_cookies(key, value) {
    document.cookie = key + "=" + value + ";";
}

function loadCookie() {
    if (!document.cookie) {
        return;
    }
    let myCookie = document.cookie;
    let data = myCookie.split(";");

    console.log(data);

    player_name = decodeURIComponent(data[0].split("=")[1]);
    relationship_status = decodeURIComponent(data[1].split("=")[1]);
    player_gender = decodeURIComponent(data[2].split("=")[1]);

    if (player_name !== null) {
        player_name_input.value = player_name;
    }
    if (player_gender !== null) {
        gender_input.value = player_gender;
    }
    if (relationship_status !== null) {
        status_input.value = relationship_status;
    }
}

// Declare a profile_form variable for the game-form, to check validity.
const profile_form = document.getElementById("game-form");
// Function checking the profile attributes validity, making sure they have been filled out.
profile_form.addEventListener("input", () => {
    // Update variables for name and relationship.
    player_name = player_name_input.value;
    relationship_status = status_input.value;
    player_gender = gender_input.value;

    validateForm();
});

function validateForm() {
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
}