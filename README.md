# Christmas Conundrum

> WEB-115 Final Project: an interactive, browser-based story built with HTML, CSS and JavaScript.

---

## Team Members and Roles

| Name | GitHub Username | Responsibilities |
|------|-----------------|------------------|
| Kjai Hamblin | @khamwtcc | Flowchart, Storywriting, JavaScript |
| Parker Mozingo | @MrsMozingo | HTML, CSS, Assets |
| Jason Wendel | @jaswen2003 | Flowchart, Storywriting, JavaScript, Assets |

## Application Overview

### Story
In this story you are a regular person with a hectic family doing your best to navigate a Christmas party that could potentially go wrong in the blink of an eye.

### Gameplay
In this story you have to navigate throughout the day by making your own decisions. The goal is to make it to gift giving time without anything going wrong so you can give a family member the perfect gift.

### Rules and Navigation
- In this game you have to click on one of two choice buttons provided depending on the situation you are currently in to progress through the day.
- Includes some randomized events for different ways the day can go.

## Story Flowchart

```mermaid
flowchart LR
    %% ---------- Start ----------
    S1["Scene 1:<br>Arrive at parents home."]
    S1 --> S2A["Scene 2A:<br>Invite a 'Special Guest'"]
    S1 --> S2B["Scene 2B:<br>Drunken Father and Uncle"]

    %% ---------- Scene 2A branch ----------
    S2A --> S3A["Scene 3A:<br>Argue with Sibling over Guest"]
    S2A --> S3B["Scene 3B:<br>Apologize to Sibling for Guest"]
    S3A --> S4A["Scene 4A:<br>Invite the Guest In<br>(End)"]
    S3A --> S4B["Scene 4B:<br>Apologize to Sibling"]
    S3B --> S4C["Scene 4C:<br>Make Ex and Partner Get Along"]
    S3B --> S4D["Scene 4D:<br>Instigate Partner and Ex<br>(End)"]
    S4B --> S5A["Scene 5A:<br>Give Good Gift to Sibling."]
    S4B --> S5B["Scene 5A:<br>Give Bad Gift to Sibling."]
    S4C --> S5A
    S4C --> S5B

   %% ---------- Scene 2B branch ----------
   S2B --> S3C["Scene 3C:<br>Criticize Drunken Father."]
   S2B --> S3D["Scene 3D:<br>Join in on Fun."]
   S3C --> S4E["Scene 4E:<br>Leave the Party<br>(End)"]
   S3C --> S4F["Scene 4F:<br>Put Up with Drunken Father"]
   S4F --> S5C["Scene 5C:<br>Give Good Gift to Father."]
   S4F --> S5D["Scene 5D:<br>Give Bad Gift to Father."]
   S3D --> S5C
   S3D --> S5D
```