// JSON Formatting for holding story chapter information.
const scenes = {
    guest_decision: {
        img: "assets/images/question_mark.png",
        context: "Would you like to bring a 'special guest'?",
        choice_one: "Bring the 'special guest'.",
        choice_two: "Go Alone",
        next: "scene_one"
    },
    scene_one: {
        img: "assets/images/house.png",
        heading: "Scene 1: Arrival",
        context: {
            start_text: "You pull into your parents' driveway, snow falling on the ground as you open the car door, breathing in the fresh, cold air. The Christmas lights are up, and it's the most festive time of the year.",  
            no_guest: [
                "Your mother opens the door.",
                "'Welcome home, come on in get comfortable. Everyone is almost here…' She says, while giving you a hug.",
                "You say hello to everyone and get settled, waiting for chaos to begin…"
            ],
            with_children: [
                "Your mother opens the door.",
                "'Welcome home, come on in get comfortable. Everyone is almost here…' She says, while giving you a hug.",
                "'Cmon kids, say hi to your grandma' Your partner yells as the children come rushing in.",
                "You say hello to everyone and get settled, waiting for chaos to begin…"
            ],
            guest: [
                "Your mother opens the door.",
                "Her eyes open wide as she gasps.",
                "'Alright, and what are they doing here?' she says annoyed, staring at your friend.",
                "Your sibling peeks from behind, an angry expression on their face, as they pull you aside.",
                "'My new partner is here... why in the world would you bring my ex?' they yell in rage."
            ]
        },
        next: {
            guest: "guest_decisionA",
            no_guest: "event_sceneA"
        }
    },
    guest_decisionA: {
        img: "", 
        context: "Your sibling furiously pulls you aside, asking why their ex is at the party. What do you do?",
        possibilities: [
            "Escalate the Situation",
            "De-Escalate the Situation"
        ]
    },
    event_sceneA: {

    }
}