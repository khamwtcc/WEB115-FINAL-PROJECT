// JSON Formatting for holding text to be replaced.
const gender_dict = {
    "[p_child]": {"M":"son", "F":"daughter"},
    "[p_partner]": {"M":"girlfriend", "F":"boyfriend"},
    "[p_gender]": {"M":"he", "F":"she"},
    "[p_gender2]": {"M":"him", "F":"her"},
    "[p_sibling]": {"M":"brother", "F":"sister"},
    "[p_sib]": {"M":"bro", "F":"sis"},
    "[pp_gender]": {"M":"she", "F":"he"},
    "[sibling]": {"M":"sister", "F":"brother"},
    "[sib]": {"M":"sis", "F":"bro"},
    "[s_partner]": {"M":"boyfriend", "F":"girlfriend"},
    "[s_gender]": {"M":"she", "F":"he"},
    "[s_gender2]": {"M":"her", "F":"him"},
    "[sp_gender]":{"M":"he", "F":"G"},
    "[s_gift]": {"M":"game console", "F":"gold-plated necklace"}
}

// JSON Formatting for holding story chapter information.
const scenes = {
    scene_one: {
        previous: "start_screen",
        img: "assets/images/scene_one.png",
        heading: "Arrival",
        context: {
            start_text: "You pull into your parents' driveway, snow falling on the ground as you open the car door, breathing in the fresh, cold air. The Christmas lights are up, and it's the most festive time of the year.",
            lines_one: [
                "Your mother opens the door.",
                "'Welcome home, come on in, get comfortable. Everyone is almost here…' She says, while giving you a hug.",
                "You say hello to everyone and get settled, greeting family, friends, and your siblings partners."
            ],
            lines_two: [
                "Your mother opens the door.",
                "'Welcome home, come on in, get comfortable. Everyone is almost here…' She says, while giving you a hug.",
                "'And you must be their new [p_partner]?' she questions cheerfully, motioning for a hug",
                "You say hello to everyone and get settled, greeting family, friends, and your siblings partners."
            ]
        },
        next: "starting_decision"
    },
    starting_decision: {
        previous: "scene_one",
        img: "assets/images/starting_decision.png",
        context: "Would you like to invite a 'special guest'?",
        choice_one: "Bring the 'Special Guest'.",
        choice_two: "Don't Invite the 'Special Guest",
        next: [
            "guest_scene_one",
            "drink_scene_one"
        ]
    },
    guest_scene_one: {
        previous: "starting_decision",
        img: "assets/images/guest_scene_one.png",
        heading: "The 'Special Guest",
        context: {
            start_text: "As things settle down, the sounds of friends and family chattering comes to a halt as there's an unexpected ring of the doorbell.",
            lines_one: [
                "'Oh that's right!' You exclaim.",
                "'I forgot to tell everyone but I invited my friend to the party, if that's all right?'",
                "You ask politely, motioning to the door as everyone stares in confusion.",
                "'The more the merrier' Your mother says as she opens the door, before slamming it shut in shock.",
                "She turns to you, here eye's seething with rage. 'Of all people, why them?' she asks annoyed.",
                "",
                "Your [sibling] peeks out the window, an angry expression on [s_gender2] face, as they pull you aside.",
                "'What is wrong with you? My new [s_partner] is here... why in the world would you invite my ex?' they yell in rage.",
                "'Just because you're so lonely doesn't mean you have to pull a stunt like this just to get attention.'",
                "'They screeches, furiously insulting you. 'This is why you're single, you're such a loser.'"
            ],
            lines_two: [
                "'Oh that's right!' You exclaim.",
                "'I forgot to tell everyone but I invited my friend to the party, if that's all right?'",
                "You ask politely, as your [p_partner] rolls their eyes with a face palm.",
                "'The more the merrier' Your mother says as she opens the door, before slamming it shut in shock.",
                "She turns to you, here eye's seething with rage. 'Of all people, why them?' she asks annoyed.",
                "",
                "Your [sibling] peeks out the window, an angry expression on [s_gender2] face, as they pull you aside.",
                "'What is wrong with you? My new [s_partner] is here... why in the world would you invite my ex?' they yell in rage.",
                "'Just because your new [p_partner] is here, doesn't mean you have to pull a stunt for some sick pleasure.'",
                "[s_gender] screeches, furiously insulting you. 'This is why you're unable to hold a relationship, you're just an idiot.'"
            ]
        },
        next: "guest_decision_one"
    },
    guest_decision_one: {
        previous: "guest_scene_one",
        img: "assets/images/guest_decision_one.png", 
        context: "Your [sibling] furiously pulls you aside, asking why their ex is at the party. What do you do?",
        choice_one: "Escalate the Situation",
        choice_two: "De-Escalate the Situation",
        next: [
            "guest_scene_twoA",
            "guest_scene_twoB"
        ]
    },
    guest_scene_twoA: {
        previous: "guest_decision_one",
        img: "assets/images/guest_scene_twoA.png",
        heading: "Argument",
        context: {
            start_text: "Your [sibling] screams at you, constantly insulting you for your arrogance.",
            lines_one: [
                "You snap back instantly.",
                "'Don't blame me for your ex being so much cooler than your current [s_partner].'",
                "'[sp_gender] actually treated you right instead of being a lazy bum like your current one.'",
                "You exclaim with offense. 'Besides lighten up a little would you? Your causing a scene'",
                "Your mom attempts to split you up, 'Would you two just stop, it's Christmas', begging for you to get along.",
                "",
                "Your [sibling] pushes you away, throwing their hands up in anger.",
                "'Get along? Not with this jerk, why do you always defend [p_gender]?', they question with tears forming in their eyes.",
                "'Why can't we have one gathering without you being a toxic pest? Without you always being a nice [p_sibling] to me?'",
                "They storm off to their old room to be alone, yelling in frustration 'Ridiculous!'"
            ],
            lines_two: [
                "You snap back instantly.",
                "'Don't blame me for your ex being so much cooler than your current [s_partner].'",
                "'[sp_gender] actually treated you right instead of being a lazy bum like your current one.'",
                "You exclaim with offense. 'Besides lighten up a little would you? Your causing a scene'",
                "Your [p_partner] approaches, 'Please, calm down... we're so sorry', [pp_gender] apologizes on your behalf.",
                "",
                "Your [sibling] pushes you away, throwing their hands up in anger.",
                "'Calm down? You know you don't have to defend [p_gender]?', [s_gender] cries with tears forming in their eyes.",
                "'[p_gender2]'s always a toxic pest when our family gathers. Why can't you try to being a nice [p_sibling] to me for a change?'",
                "They storm off to their old room to be alone, yelling in frustration 'Ridiculous!'"
            ]
        },
        next: "guest_decision_twoA"
    },
    guest_decision_twoA: {
        previous: "guest_scene_twoA",
        img: "assets/images/guest_decision_twoA.png", 
        context: "Your [sibling] pushes you away, running to be alone. What do you do?",
        choice_one: "Let Guest In",
        choice_two: "Apologize to [sibling]",
        next: [
            "guest_scene_threeA",
            "guest_scene_threeB"
        ]
    },
    guest_scene_threeA: {
        img: "assets/images/guest_scene_threeA.png",
        heading: "Kicked Out",
        context: {
            start_text: "Your [sibling] storms off, screaming as they run away to be alone.",
            lines_one: [
                "Roll your eyes and chuckle.",
                "'A little dramatic eh?', you scoff as [s_gender] storms off, opening the door.",
                "'Come on in, ignore the tensity, you know them, being a drama queen as usual' you say as you shake their hand.",
                "Your mom pushes the two of you outside, her hand on your shoulder as she tears up and says.",
                "'Look, I think it's time for the two of you to leave... this entire evening is ruined thanks to you.'",
                "",
                "You look at her, depressed as you turn towards your car.",
                "'Fine, if that's what you want... let's go hit up a bar or something.'",
                "You pout, motioning to your friend to leave.",
                "",
                "You leave for the nearest bar, drinking the night away to forget your families problems. Once again a family evening is ruined by your stupid antics."
            ],
            lines_two: [
                "Roll your eyes and chuckle.",
                "'A little dramatic eh?', you scoff as [s_gender] storms off, opening the door.",
                "'Come on in, ignore the tensity, you know them, being a drama queen as usual' you say as you shake their hand.",
                "Your partner pushes the two of you outside, their hand on your shoulder as they tear up and say.",
                "'Look, I think I'm going to head out... if this is how you act towards your siblings, I can't imagine how you'd act with me.'",
                "",
                "You watch them, depressed as they turn away and take the car.",
                "'Fine, if that's what you want...', you pout as you watch your [p_partner] leave. ",
                "'Let's go hit up a bar or something. I don't need this. 'You sob, motioning to your friend to leave.",
                "",
                "You leave for the nearest bar, drinking the night away to forget your relational problems. Once again a family evening is ruined by your stupid antics."
            ]
        },
        next: "bad_end_screen"
    },
    guest_scene_threeB: {
        previous: "guest_decision_twoA",
        img: "assets/images/guest_scene_threeB.png",
        heading: "Apologies",
        context: {
            start_text: "Your [sibling] storms off, screaming as they run away to be alone.",
            lines_one: [
                "You sigh in regret as you open the door and say with disappointment.",
                "'Hey, I'm sorry for wasting your time, but I think you should leave'",
                "You shut the door and look towards your angered mom, full of remorse..",
                "'I'll go talk to them, I can make this right, I promise.' you claim walking to your [sibling]s room.",
                "You knock on the door, 'Hey can I come in? they left and I wanted to apologize.'",
                "",
                "You walk into your [sibling]s room, sitting next to them on the bed",
                "'Everything you said was true, I've been a horrible [p_sibling] to you and I'm so sorry'",
                "You cry, begging for forgiveness. 'I know I can be tough to deal with and I wanna make things right...'",
                "'Lets go back out, I got you a gift, I think you may like it.' You say, offering your hand to go back to the party.",
                "",
                "'You can be a bit much, but you're still my [p_sibling], I forgive you.'",
                "She states, accepting your apology as you both go back out to the party."
            ],
            lines_two: [
                "You sigh in regret as you open the door and say with disappointment.",
                "'Hey, I'm sorry for wasting your time, but I think you should leave'",
                "You shut the door and look towards your angered [p_partner], full of remorse..",
                "'I'll go talk to them, I can make this right, I promise.' you claim walking to your [sibling]s room.",
                "You knock on the door, 'Hey can I come in? they left and I wanted to apologize.'",
                "",
                "You walk into your [sibling]s room, sitting next to them on the bed",
                "'Everything you said was true, I've been a horrible [p_sibling] to you and I'm so sorry'",
                "You cry, begging for forgiveness. 'I know I can be tough to deal with and I wanna make things right...'",
                "'Lets go back out, I got you a gift, I think you may like it.' You say, offering your hand to go back to the party.",
                "",
                "'You can be a bit much, but you're still my [p_sibling], I forgive you.'",
                "She states, accepting your apology as you both go back out to the party."
            ]
        },
        next: "sibling_gift_decisionA"
    },
    guest_scene_twoB: {
        previous: "guest_decision_one",
        img: "assets/images/guest_scene_twoB.png",
        heading: "Apologies",
        context: {
            start_text: "Your [sibling] screams at you, constantly insulting you for your arrogance.",
            lines_one: [
                "You make your argument.",
                "'Look, I understand how you feel, I'm really sorry for not letting everyone know they were coming, but it was a last minute decision'",
                "'We've become good friends while you two were together, they're simply here because of that.' you exclaim softly,",
                "'Besides, it's Christmas, please just deal with it for the night and move on with it, I promise it won't happen again.'",
                "You bargain as your mom chimes in, 'I agree, just play nice for one night and get it over with.' they beg.",
                "",
                "Your [sibling] looks down, crossing their arms and pouting.",
                "'You swear that's the only reason they are here?' [s_gender] questions as you nod your head.",
                "'Fine, I guess it is Christmas, just no more funny business okay? I'm sick of your games.'",
                "They murmur, shuffling to their new [s_partner] in disapproval."
            ],
            lines_two: [
                "You make your argument.",
                "'Look, I understand how you feel, I'm really sorry for not letting everyone know they were coming, but it was a last minute decision'",
                "'We've become good friends while you two were together, they're simply here because of that.' you exclaim softly,",
                "'Besides, it's Christmas, please just deal with it for the night and move on with it, I promise it won't happen again.'",
                "You bargain, as your [p_partner] approaches, 'We swear there's no funny business, they're friends these days.' they defend.",
                "",
                "Your [sibling] looks down, crossing their arms and pouting.",
                "'You swear that's the only reason they are here?' [s_gender] questions as your partner nod their head.",
                "'Fine, I guess it is Christmas, just no more funny business okay? I'm sick of his games.'",
                "They murmur, shuffling to their new [s_partner] in disapproval."
            ]
        },
        next: "guest_decision_twoB"
    },
    guest_decision_twoB: {
        previous: "guest_scene_twoB",
        img: "assets/images/guest_decision_twoB.png", 
        context: "The guest join the party causing tension between them and your [sibling]s [s_partner]. What do you do?",
        choice_one: "Strike Up Conversation",
        choice_two: "Instigate an Argument",
        next: [
            "guest_scene_fourA",
            "guest_scene_fourB"
        ]
    },
    guest_scene_fourA: {
        previous: "guest_decision_twoB",
        img: "assets/images/guest_scene_fourA.png",
        heading: "Bonding",
        context: {
            start_text: "As the party continues, an awkward silence causes tension between your guest and your [sibling]s [s_partner].",
            lines_one: [
                "'I knew this was a stupid decision, why did you have to invite [p_gender]?' your [sibling] hisses.",
                "You take a sip of your drink and sigh, 'It hasn't even been 5 minutes, calm down' you argue.",
                "'So you watch any sports?' you ask the [s_partner] desperately trying to strike a conversation.",
                "'Yeah, I'm a fan of Hockey' [p_gender] says, 'I'm from New York so I'm an Islanders fan, but I go the Canes game often.'",
                "'Ahh, another yankee settling in the Carolina it seems.' the ex says 'At least you don't seem all bad.' they tease.",
                "'Not as bad as the Islanders, haha' [s_gender2] [s_partner] jokes, nudging the guests shoulder.",
                "",
                "The guest breaks out laughing, his hand on the [s_partner]s shoulder as they bond over their favorite sport.",
                "You look over at your [sibling] with a smile across your face, 'See what did I tell you? everything worked out.'",
                "Your [sibling] rolls their eyes, 'Yeah yeah, whatever. Sorry for doubting you I guess.', [s_gender] says sarcastically.",
                "",
                "As time passes, your mom raises her voice 'Alright settle down everyone, time for gifts!' she says with excitement."
            ],
            lines_two: [
                "'I knew this was a stupid decision, why did you have to invite [p_gender]?' your [sibling] hisses.",
                "You take a sip of your drink and sigh. 'It hasn't even been five minutes, calm down,' you argue.",
                "'Are those the Prada Leather Pumps?' you ask the [s_partner], desperately trying to strike up a conversation.",
                "'Oh my gosh, yes! I've been wanting these forever!' she replies.",
                "'I literally have those sitting in my online shopping cart right now,' the ex chimes in. 'Are they actually comfortable?'",
                "'Absolutely not, but they're cute, so I've accepted my fate,' she jokes.",
                "",
                "The two burst out laughing and immediately begin discussing their questionable spending habits.",
                "You look over at your [sibling] with a smile across your face. 'See? What did I tell you? Everything worked out.'",
                "Your [sibling] rolls their eyes. 'Yeah, yeah, whatever. Sorry for doubting you, I guess,' [s_gender] says sarcastically.",
                "",
                "As time passes, your mom raises her voice. 'Alright, settle down everyone, time for gifts!' she says with excitement."
            ]
        },
        next: "sibling_gift_decisionB"
    },
    guest_scene_fourB: {
        previous: "guest_decision_twoB",
        img: "assets/images/guest_scene_fourB.png",
        heading: "Instigation",
        context: {
            start_text: "As the party continues, an awkward silence causes tension between your guest and your [sibling]s [s_partner].",
            lines_one: [
                "You sit there, taking in the awkward silence before a devious smirk appears on your face.",
                "'So, how has my [sibling]s attitude been?' you ask, peeking at the ex through the corner of your eye.",
                "'Hey, let me guess. Is [s_gender] still an obnoxious brat?' the ex blurts out as you both laugh.",
                "'Excuse me?' your [sibling]s [s_partner] says, 'What gives you the right to talk to my [p_partner] like that?'",
                "You and the ex look at each other, holding in your laughter before the ex interjects, 'Maybe our experience?'",
                "",
                "You and the ex burst out in laughter, as your [sibling] holds in [s_gender] anger before slapping you.",
                "'You're such a jerk!' [s_gender] screams before running up to her old room, [s_gender] [s_partner] trailing right behind.",
                "Your mom comes from behind and smacks you upside the head, 'Really [p_child]? That's not funny!' she says.",
                "'That's it, I've has enough! Both of you leave now!' she screams, pointing towards the door tearing up, 'You've ruined Christmas!'",
                "",
                "You and the ex leave, laughing your way out as you leave the party behind. Once again a family evening is ruined by your stupid antics."
            ],
            lines_two: [
                "You sit there, taking in the awkward silence before a devious smirk appears on your face, nodding to the ex.",
                "'Your [p_partner] slaps your shoulder with a warning 'Don't you dare!', [pp_gender] demands.",
                "'So, how has [s_gender2] attitude been? Let me guess. Is [s_gender] still an obnoxious brat?' the ex blurts out as you both laugh.",
                "'Excuse me?' your [sibling]s [s_partner] says, 'What gives you the right to talk to my [p_partner] like that?'",
                "You and the ex look at each other, holding in your laughter before the ex interjects, 'Maybe our experience?'",
                "",
                "You and the ex burst out in laughter, as your [sibling] holds in [s_gender] anger before slapping you.",
                "'You're such a jerk!' [s_gender] screams before running up to her old room, [s_gender] [s_partner] trailing right behind.",
                "Your [p_partner] smacks you upside the head. Your mom shakes her head in disapproval 'Really [p_child]? That's not funny!' she says.",
                "'That's it, I've has enough! Both of you leave now!' she screams, pointing towards the door tearing up, 'You've ruined Christmas!'",
                "",
                "You and the ex leave, laughing your way out as you leave your [p_partner] behind. Once again a family evening is ruined by your stupid antics."
            ]
        },
        next: "bad_end_screen"
    },
    sibling_gift_decisionA: {
        previous: "guest_scene_threeB",
        img: "assets/images/sibling_gift_decisionA.png", 
        context: "It's time to exchange presents! What do you gift your [sibling]?",
        choice_one: "Give Bad Gift to [sibling]",
        choice_two: "Give Good Gift to [sibling]",
        next: [
            "sibling_gift_sceneA",
            "sibling_gift_sceneB"
        ]
    },
    sibling_gift_decisionB: {
        previous: "guest_scene_fourA",
        img: "assets/images/sibling_gift_decisionB.png", 
        context: "It's time to exchange presents! What do you gift your [sibling]?",
        choice_one: "Give Bad Gift to [sibling]",
        choice_two: "Give Good Gift to [sibling]",
        next: [
            "sibling_gift_sceneA",
            "sibling_gift_sceneB"
        ]
    },
    sibling_gift_sceneA: {
        img: "assets/images/sibling_gift_sceneA.png",
        heading: "Bad Gift",
        context: {
            start_text: "You hand the gift to your [sibling] and [s_gender] unwraps it, revealing a self-help book.",
            lines_one: [
                "You burst out laughing as [s_gender] gives an empty stare at the book, 'Oh the irony, haha'",
                "You cry as her empty stare turns into anger before throwing the book at you, screaming.",
                "'You think this is funny?', [s_gender] pouts, 'You're such a jerk, genuinely what is wrong with you?'",
                "[s_gender] cries throwing her hands up in rage, 'Let me guess, all your presents are stupid little jokes aren't they?'",
                "You shrug your shoulders and chuckle, 'There is a strong possibility', you say trying to contain your laughter.",
                "",
                "Your mom comes from behind and smacks you upside the head, 'Really [p_child]? That's not funny!' she says.",
                "You turn and see your dad and uncle getting a kick out of it as well, 'Seems funny to me.' you argue",
                "She rests her hand on her forehead and shakes her head, 'If all your gifts are this stupid, just leave.' she demand.",
                "You stand up and walk towards the door, 'Might as well go out on my own terms I guess, haha' you exclaim",
                "",
                "You walk through the door, leaving the party after. Once again a family evening is ruined by your stupid antics."
            ],
            lines_two: [
                "You burst out laughing as [s_gender] gives an empty stare at the book, 'Oh the irony, haha'",
                "You cry as her empty stare turns into anger before throwing the book at you, screaming.",
                "'You think this is funny?', [s_gender] pouts, 'You're such a jerk, genuinely what is wrong with you?'",
                "[s_gender] cries throwing her hands up in rage, your [p_partner] shakes her head in embarrassment.",
                "I told you that you should've gotten an actual gift', [pp_gender] says, shaking her head disappointingly.",
                "",
                "Your mom comes from behind and smacks you upside the head, 'Really [p_child]? That's not funny!' she says.",
                "You turn and see your dad and uncle getting a kick out of it as well, 'Seems funny to me.' you argue",
                "'If all your gifts are this stupid, just leave.' she demands pointing towards the door furiously.",
                "You and your [p_partner] stand up and walk towards the door, 'Haha, fair enough' you exclaim",
                "",
                "Your [p_partner] shuns you in embarrassment as you two walk through the door, leaving the party after. Once again a family evening is ruined by your stupid antics."
            ]
        },
        next: "bad_end_screen"
    },
    sibling_gift_sceneB: {
        img: "assets/images/sibling_gift_sceneB.png",
        heading: "Good Gift",
        context: {
            start_text: "You hand the gift to your [sibling] and she unwraps it, revealing a new [s_gift].",
            lines_one: [
                "Your [sibling]s eyes widen as they see the gift, a smile forms on their face.",
                "'Oh my gosh, I love it, thanks [p_sib]!' [s_gender] screams as they hug you.",
                "You chuckle as you hug them back, 'Of course [sib], Merry Christmas!'",
                "Your mom stands there in awe as you two hug, the holiday spirit taking over the room.",
                "",
                "As the party goes on, everyone exchanges gifts and talks the night away.",
                "Your dad and uncle pull out the karaoke machine and start drunkenly singing songs.",
                "You and your [sibling] watch them in embarrassment as they miss every other lyric.",
                "It gets late and you decide its time to say goodbye, hugging your parents as you head towards the door.",
                "'Bye honey, we'll see you on New Years!' your mother cries, watching you head out the door.",
                "",
                "You leave the house and drive back home. Its a miracle! For the first time in a long time, it's a successful family evening."
            ],
            lines_two: [
                "Your [sibling]s eyes widen as they see the gift, a smile forms on their face.",
                "'Oh my gosh, I love it, thanks [p_sib]!' [s_gender] screams as they hug you.",
                "You chuckle as you hug them back, 'Of course [sib], Merry Christmas!'",
                "Your mom stands there in awe as you two hug, the holiday spirit taking over the room.",
                "",
                "As the party goes on, everyone exchanges gifts and talks the night away.",
                "Your dad and uncle pull out the karaoke machine and start drunkenly singing songs.",
                "You and your [sibling] watch them in embarrassment as they miss every other lyric.",
                "It gets late, you and your [p_partner] decide its time to say goodbye, hugging your parents as you head towards the door.",
                "'Bye honey, we'll see you on New Years!' your mother cries, watching you and your [p_partner] head out the door.",
                "",
                "You leave the house and drive back home. Its a miracle! For the first time in a long time, it's a successful family evening."
            ]
        },
        next: "good_end_screen"
    },
    drink_scene_one: {
        previous: "starting_decision",
        img: "assets/images/drink_scene_one.png",
        heading: "Drunken Father",
        context: {
            start_text: "The air is filled with Christmas spirit, friends and family drinking and chattering over the sound of the football game on TV.",
            lines_one: [
                "You talk with your [sibling] and their new [sp_partner], getting to know them as it's the first time you met.",
                "Everything is going smoothly as you all bond, the whole room filled with glee as conversations roll.",
                "The laughing and drinking gets interrupted with screaming from your father and uncle.",
                "'LETS GOOOO!',they cheer with a hi-five as their team scores the game-winning touchdown.",
                "'I'll drink to that.' your dad exclaims as he pours another shot for the two of them",
                "",
                "They down the shots, their sixth of the night as their drunken mood becomes prominent.",
                "'Merry Christmas to this incredible family' your dad cries drunkenly, stumbling for another shot.",
                "Your mom shakes her head in an embarrassed disapproval, 'Honey, I think you've had enough.'",
                "She pleads as your dad spills liquor on the counter, downing yet another shot."
            ],
            lines_two: [
                "You and your [p_partner] talk with your [sibling] and their new [sp_partner], getting to know them as it's the first time you met.",
                "Everything is going smoothly as you all bond, the whole room filled with glee as conversations roll.",
                "The laughing and drinking gets interrupted with screaming from your father and uncle.",
                "'LETS GOOOO!',they cheer with a hi-five as their team scores the game-winning touchdown.",
                "'I'll drink to that.' your dad exclaims as he pours another shot for the two of them",
                "",
                "They down the shots, their sixth of the night as their drunken mood becomes prominent.",
                "'Merry Christmas to this incredible family' your dad cries drunkenly, stumbling for another shot.",
                "Your mom shakes her head in an embarrassed disapproval, 'Honey, I think you've had enough.'",
                "She pleads as your dad spills liquor on the counter, downing yet another shot."
            ]
        },
        next: "drink_decision_one"
    },
    drink_decision_one: {
        previous: "drink_scene_one",
        img: "assets/images/drink_decision_one.png", 
        context: "Your dad drunkenly downs shot after shot, killing the parties vibe. What do you do?",
        choice_one: "Criticize your Father",
        choice_two: "Join in on the Fun",
        next: [
            "drink_scene_twoA",
            "drink_scene_twoB"
        ]
    },
    drink_scene_twoA: {
        previous: "drink_decision_one",
        img: "assets/images/drink_scene_twoA.png",
        heading: "Criticism",
        context: {
            start_text: "You roll your eyes in annoyance as your dad downs another shot.",
            lines_one: [
                "'Great, he's hammered yet again, why am I not surprised?'",
                "You mumble to your [sibling] with disgust.",
                "'You got a problem with me huh? Lighten up a little, it's Christmas!'",
                "He slurs as he clinks his shot glass with your uncles, downing another shot.",
                "'Yea, let the men in this house have some fun.' your uncle exclaims drunkenly.",
                "",
                "'Hey mom, how did put up with this drunken slob for the last 30 or so years?'",
                "You question emotionally, 'He passed out drunk almost every other night, it's disgraceful.'",
                "Your dad wraps his arm around his arm around her, 'This is why you're such a disappointment.'",
                "'With that attitude, you'll never experience a connection like ours', he says, almost falling to the floor."
            ],
            lines_two: [
                "'Great, he's hammered yet again, why am I not surprised?'",
                "You mumble to your [p_partner] with disgust.",
                "'You got a problem with me huh? Lighten up a little, it's Christmas!'",
                "He slurs as he clinks his shot glass with your uncles, downing another shot.",
                "'Yea, let the men in this house have some fun.' your uncle exclaims drunkenly.",
                "",
                "'Hey mom, how did put up with this drunken slob for the last 30 or so years?'",
                "You question emotionally, 'He passed out drunk almost every other night, it's disgraceful.'",
                "Your dad wraps his arm around his arm around her, 'This is why your relationships are always so toxic.'",
                "'Have some fun once and a while and maybe this [p_partner] won't leave you too', he says, almost falling to the floor."
            ]
        },
        next: "drink_decision_twoA"
    },
    drink_decision_twoA: {
        previous: "drink_scene_twoA",
        img: "assets/images/drink_decision_twoA.png", 
        context: "Your dad stumbles around, throwing insults at you left and right. What do you do?",
        choice_one: "Leave the Party Embarrassed",
        choice_two: "Put Up with Drunken Father",
        next: [
            "drink_scene_threeA",
            "drink_scene_threeB"
        ]
    },
    drink_scene_threeA: {
        previous: "drink_decision_twoA",
        img: "assets/images/drink_scene_threeA.png",
        heading: "Leaving Embarrassed",
        context: {
            start_text: "You stand up in defiance, throwing your hands up in anger.",
            lines_one: [
                "'Wow! What an absolute joke of a father you are.', you yell in rage as you pack your stuff in rage.",
                "'You have one too many drinks and you belittle your [p_child], disgusting', you argue out of embarrassment.",
                "You head for the door and cry out, 'It's a genuine miracle that your children grew up to be normal human beings.'",
                "'Normal is the last word I'd use to describe you, haha' he laughs as your mom take his arm off her shoulder.",
                "He then falls flat on his face without the support, your mom rushing to you as you walk out the door.",
                "",
                "'Please don't leave, it's Christmas, I wanted to spend time as a family' she cries and pleads.",
                "'Look at him, can't even stand up on his own two feet.', you explain, gesturing to his limp body on the floor.",
                "You give your mom a hug before explaining. 'I'm sorry mom, but I can't stay if he's just gonna make a fool out of this family.'",
                "",
                "Tears form in your mothers eyes as she watches you leave, once again embarrassed by your family. Once again a family evening is ruined by your drunken father."
            ],
            lines_two: [
                "'Wow! What an absolute joke of a father you are. Let's go, we're leaving', you yell in rage motioning to your [p_partner].",
                "'You have one too many drinks and you belittle your [p_child], disgusting', you argue out of embarrassment.",
                "You head for the door and cry out, 'It's a genuine miracle that your children grew up to be normal human beings.'",
                "'Normal is the last word I'd use to describe you, haha' he laughs as your mom take his arm off her shoulder.",
                "He then falls flat on his face without the support, your mom rushing to you as you walk out the door.",
                "",
                "'Please don't leave, it's Christmas, this is not the impression I wanted to make on your new [p_partner]' she cries and pleads.",
                "'Look at him, can't even stand up on his own two feet, it's embarrassing.', you explain, gesturing to his limp body on the floor.",
                "You give your mom a hug before explaining. 'I'm sorry mom, but it seems like it is.', you look at your partners embarrassed look.",
                "",
                "Tears form in your mothers eyes as she watches you leave, once again embarrassed by your family. Once again a family evening is ruined by your drunken father."
            ]
        },
        next: "bad_end_screen"
    },
    drink_scene_threeB: {
        previous: "drink_decision_twoA",
        img: "assets/images/drink_scene_threeB.png",
        heading: "Endurance",
        context: {
            start_text: "You sigh in disappointment, taking the insults from your father.",
            lines_one: [
                "'Nothing I haven't heard before, couldn't think of any new material eh?' you question in a joking tone.",
                "'Not gonna let you ruin my holiday spirit dad, not this time.' you claim with confidence.",
                "Your [sibling] chuckles, 'You're right, we've heard those exact words a million times before.'",
                "[s_gender] says defending you, 'It's Christmas, we should let bygones be bygones.'",
                "Your mother smiles, 'I couldn't be more proud of you my children.', she cries.",
                "",
                "Your mom takes your fathers arm off her shoulders, moving in to hug her kids.",
                "The room then erupts in laughter as your dad falls face first on the floor without his support.",
                "Your uncle giggles as he stumbles over to help your father up 'Haha, Merry Christmas my brother.'",
                "He says, patting his back. 'Yeah yeah, is it time for presents yet?' your dad mumbles as he gets helped up."
            ],
            lines_two: [
               "'Nothing I haven't heard before, couldn't think of any new material eh?' you question in a joking tone.",
                "'Not gonna let you ruin my holiday spirit dad, not this time.' you claim with confidence.",
                "Your [p_partner] looks in confusion, 'Seriously? Nothing you haven't been before?' [pp_gender] question.",
                "'Yep, we've heard those exact words a million times before, but we must let bygones be bygones' your [sibling] defends.",
                "Your mother smiles, 'I couldn't be more proud of you my children.', she cries.",
                "",
                "Your mom takes your fathers arm off her shoulders, moving in to hug her kids.",
                "The room then erupts in laughter as your dad falls face first on the floor without his support.",
                "Your uncle giggles as he stumbles over to help your father up 'Haha, Merry Christmas my brother.'",
                "He says, patting his back. 'Yeah yeah, is it time for presents yet?' your dad mumbles as he gets helped up."
            ]
        },
        next: "father_gift_decisionA"
    },
    drink_scene_twoB: {
        previous: "drink_decision_one",
        img: "assets/images/drink_scene_twoB.png",
        heading: "Joining the Fun",
        context: {
            start_text: "You stand up with excitement pointing towards the alcohol.",
            lines_one: [
                "'Let me get in on that!' you plead, approaching the counter for some liquor.",
                "'That's my [p_child]! Come on up here.' your dad cries as he pours you a shot.",
                "Your uncle raises his glass, 'Cheers ya'll, Merry Christmas!'",
                "He exclaims as your glasses clink, downing the alcohol.",
                "'Whooo!' you scream as the liquor flows down your throat.",
                "",
                "'Don't encourage him.' your mom cries, embarrassed by the scene.",
                "Your dad stumbles over to her, wrapping his arm around his arm around her.",
                "'Don't worry honey, I'm done for the night.', he swears, holding onto her.",
                "'How about we play some games huh?', your uncle asks slurring his words."
            ],
            lines_two: [
                "'Let me get in on that!' you plead, approaching the counter for some liquor.",
                "'That's my p_child]! Come on up here.' your dad cries as he pours you a shot.",
                "Your uncle raises his glass, 'Cheers ya'll, Merry Christmas!'",
                "He exclaims as your glasses clink, downing the alcohol.",
                "'Whooo!' you scream as the liquor flows down your throat.",
                "",
                "'Oh please no, don't be like that.' your [sibling] cries, embarrassed for themselves.",
                "'They're just having some fun, [p_gender2] can handle their liquor', your partner encourages.",
                "'It's a party, let's have some fun!', your dad cheers, wrapping his arm around your mom",
                "'Haha, alright calm down, lets exchange gifts shall we?', your mom chuckles as she approaches the tree."
            ]
        },
        next: "father_gift_decisionB"
    },
    father_gift_decisionA: {
        previous: "drink_scene_threeB",
        img: "assets/images/father_gift_decisionA.png", 
        context: "It's time to exchange presents! What do you gift your father?",
        choice_one: "Give Bad Gift to Father",
        choice_two: "Give Good Gift to Father",
        next: [
            "father_gift_sceneA",
            "father_gift_sceneB"
        ]
    },
    father_gift_decisionB: {
        previous: "drink_scene_twoB",
        img: "assets/images/father_gift_decisionA.png", 
        context: "It's time to exchange presents! What do you gift your father?",
        choice_one: "Give Bad Gift to Father",
        choice_two: "Give Good Gift to Father",
        next: [
            "father_gift_sceneA",
            "father_gift_sceneB"
        ]
    },
    father_gift_sceneA: {
        img: "assets/images/father_gift_sceneA.png",
        heading: "Bad Gift",
        context: {
            start_text: "You hand the gift to your father and he unwraps it, revealing a membership code for a local gym.",
            lines_one: [
                "You burst out laughing as he stares angrily at the code, 'Haha, that outta help you shave off some of those calories.'",
                "You cry as you notice your [sibling] and their [s_partner] also laughing hysterically, 'What's wrong, is the truth too... heavy to handle?'",
                "'You think that's funny?', he screams, 'My own children treating me like an animal? Like some kind of drunk?'",
                "He rages, slurring his words as he continues, 'I'm your father for crying out loud, I demand some respect!'",
                "You look at your [sibling], shrug your shoulders and snap back, 'Maybe if you spent as much time with us as you did drinking, you'd earn that respect.'",
                "",
                "Your mom shakes her head out of embarrassment, 'Honey please calm down, you're putting on a scene.'",
                "Your dad yells back 'Well I hope everyone enjoyed the show, because this party is over!', he exclaims.",
                "He storms over to the door and opens it, 'I will not be disrespected in my own house, I want everybody out!'",
                "You, your [sibling] and their [s_partner] stand up and walk towards the door, 'Haha, totally worth it!', you shout.",
                "",
                "You all leave, laughing your way out as you leave the party behind. Once again a family evening is ruined by your drunken father."
            ],
            lines_two: [
                "You burst out laughing as he stares angrily at the code, 'Haha, that outta help you shave off some of those calories.'",
                "You cry as you notice your [sibling] and ya'lls partners also laughing hysterically, 'What's wrong, is the truth too... heavy to handle?'",
                "'You think that's funny?', he screams, 'My own children treating me like an animal? Like some kind of drunk?'",
                "He rages, slurring his words as he continues, 'I'm your father for crying out loud, I demand some respect!'",
                "You look at your [p_partner], shrug your shoulders and snap back, 'Maybe if you spent as much time with us as you did drinking, you'd earn that respect.'",
                "",
                "Your mom shakes her head out of embarrassment, 'Honey please calm down, you're putting on a scene.'",
                "Your dad yells back 'Well I hope everyone enjoyed the show, because this party is over!', he exclaims.",
                "He storms over to the door and opens it, 'I will not be disrespected in my own house, I want everybody out!'",
                "You, your [sibling] and ya'lls partners stand up and walk towards the door, 'Haha, totally worth it!', you shout.",
                "",
                "You all leave, laughing your way out as you leave the party behind. Once again a family evening is ruined by your drunken father."
            ]
        },
        next: "bad_end_screen"
    },
    father_gift_sceneB: {
        img: "assets/images/father_gift_sceneB.png",
        heading: "Good Gift",
        context: {
            start_text: "You hand the gift to your father and he unwraps it, revealing tickets to a game for his favorite football team.",
            lines_one: [
                "'Merry Christmas dad!', you say as he smiles with excitement, going in for a drunken hug.",
                "'Thank you my [p_child], about time I get to a game this year.' he cries, squeezing you tight.",
                "'You're welcome dad!' you exclaim as you hug him back, 'I knew you'd like it.'",
                "Your mom stands there in awe as you two hug, the holiday spirit taking over the room.",
                "",
                "As the party goes on, everyone exchanges gifts and talks the night away.",
                "Your dad and uncle pull out the karaoke machine and start drunkenly singing songs.",
                "You and your [sibling] watch them in embarrassment as they miss every other lyric.",
                "It gets late and you decide its time to say goodbye, hugging your parents as you head towards the door.",
                "'Bye honey, we'll see you on New Years!' your mother cries, watching you head out the door.",
                "",
                "You leave the house and drive back home. Its a miracle! For the first time in a long time, it's a successful family evening."
            ],
            lines_two: [
                "'Merry Christmas dad!', you say as he smiles with excitement, going in for a drunken hug.",
                "'Thank you my [p_child], about time I get to a game this year.' he cries, squeezing you tight.",
                "'You're welcome dad!' you exclaim as you hug him back, looking at your [p_partner] embarrassed'",
                "Your mom stands there in awe as you two hug, the holiday spirit taking over the room.",
                "",
                "As the party goes on, everyone exchanges gifts and talks the night away.",
                "Your dad and uncle pull out the karaoke machine and start drunkenly singing songs.",
                "You and your [sibling] watch them in embarrassment as they miss every other lyric.",
                "It gets late, you and your [p_partner] decide its time to say goodbye, hugging your parents as you head towards the door.",
                "'Bye honey, we'll see you on New Years!' your mother cries, watching you and your [p_partner] head out the door.",
                "",
                "You leave the house and drive back home. Its a miracle! For the first time in a long time, it's a successful family evening."
            ]
        },
        next: "good_end_screen"
    },
    bad_end_screen: {
        img: "assets/images/bad_end_screen.png",
        heading: "The End",
        context: {
            start_text: "You have ruined the evening!",
            lines_one: [
                "Once again, your family continue to remain a toxic mess.",
                "It may not always be your fault, and you may not love them like you should.",
                "Regardless, they're still your family and things will carry on as usual."
            ],
            lines_two: [
                "Once again, your family continue to remain a toxic mess.",
                "It may not always be your fault, and you may not love them like you should.",
                "But they're the ones your [p_partner] has to accept, and so do you.",
                "Regardless, they're still your family and things will carry on as usual."
            ]
        },
        next: "start_screen"
    },
    good_end_screen: {
        img: "assets/images/good_end_screen.png",
        heading: "The End",
        context: {
            start_text: "The evening was a success!",
            lines_one: [
                "Wow! You and your family actually managed to get through the night.",
                "For once, you made the right decisions and made this a night to remember.",
                "Regardless, they're still your family, so you know it may not remain this way forever."
            ],
            lines_two: [
                "Wow! You and your family actually managed to get through the night.",
                "For once, you made the right decisions and made this a night to remember.",
                "You and your family actually made a good impression on your [p_partner].",
                "Regardless, they're still your family and things will carry on as usual.",
                "Regardless, they're still your family, so you know it may not remain this way forever."
            ]
        },
        next: "start_screen"
    }
}
