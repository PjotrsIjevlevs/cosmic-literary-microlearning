// =====================================
// PROLOGUE: WHAT WENT WRONG LAST TIME
// -------------------------------------
// You accidentally closed the lesson array too early.
//
// You wrote something like:
//
// const lesson = [
//   { scene 1 },
//   { scene 2 }
// ];  // ❌ This means: "The book is finished."
//
// Then you added another scene AFTER the book had ended:
//
// {
//   title: "Reflection"
// }
//
// JavaScript became confused because that scene was outside the lesson array.
//
// ✅ Correct rule:
// The lesson array is ONE book.
// Every scene must stay INSIDE the brackets:
//
// const lesson = [
//   { scene 1 },
//   { scene 2 },
//   { scene 3 }
// ];  // ✅ Close only once, at the very end.


// =====================================
// SCENE 1: LESSON DATA — OUR MANUSCRIPT
// -------------------------------------
// Linguistics analogy:
// This array is the "text" of the lesson.
// Each object is one paragraph / card / scene.
//
// UX analogy:
// Each object is one step in the learner journey.

const lesson = [

  // -------------------------------------
  // SUB-SCENE 0: OPENING
  // -------------------------------------
  // Purpose:
  // Welcome the learner and define the central idea.

  {
    title: "🌙 The Name of the World",

    text:
      "In Ursula K. Le Guin's fiction, language is not just communication. It shapes reality, power, and imagination.",

    choices: [
      {
        text: "Begin the lesson",
        next: 1
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 1: EARTHSEA
  // -------------------------------------
  // Purpose:
  // Introduce the fantasy model: names reveal essence and power.

  {
    title: "🪄 Earthsea: Names as Power",

    text:
      "In Earthsea, every being has a true name. To know the name of something is to understand its essence — and to gain power over it.",

    choices: [
      {
        text: "So language reveals reality",
        next: 2
      },
      {
        text: "So language is just decoration",
        next: 3
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 2: CORRECT INTERPRETATION
  // -------------------------------------
  // Purpose:
  // Reward a strong interpretation.

  {
    title: "✨ Interpretation: Language Reveals",

    text:
      "Yes. In Earthsea, language is ontological: names are connected to what things truly are.",

    choices: [
      {
        text: "Continue to The Dispossessed",
        next: 4
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 3: GENTLE CORRECTION
  // -------------------------------------
  // Purpose:
  // Give feedback without punishing the learner.

  {
    title: "🌘 Careful Reading Moment",

    text:
      "Not quite. In Le Guin, language is not decorative. It has force: it can reveal, limit, control, or transform reality.",

    choices: [
      {
        text: "Continue to The Dispossessed",
        next: 4
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 4: THE DISPOSSESSED
  // -------------------------------------
  // Purpose:
  // Introduce the political model: language shapes society.

  {
    title: "🪐 The Dispossessed: Language as Politics",

    text:
      "In The Dispossessed, language is not magical. It is political. Pravic reflects the values of Anarres: anti-ownership, anti-hierarchy, collective life.",

    choices: [
      {
        text: "If ownership disappears from language, thought changes",
        next: 5
      },
      {
        text: "Language never affects thought",
        next: 6
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 5: CORRECT INTERPRETATION
  // -------------------------------------
  // Purpose:
  // Reinforce your essay's key idea.

  {
    title: "🌌 Interpretation: Language Limits Reality",

    text:
      "Exactly. If something is difficult to say, it can become difficult to think. Language creates the borders of the imaginable.",

    choices: [
      {
        text: "Compare both worlds",
        next: 7
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 6: GENTLE CORRECTION
  // -------------------------------------
  // Purpose:
  // Help the learner reconsider without shame.

  {
    title: "🌑 Careful Reading Moment",

    text:
      "This is the dangerous assumption Le Guin challenges. Her worlds show that language can organize perception, society, and power.",

    choices: [
      {
        text: "Compare both worlds",
        next: 7
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 7: COMPARISON
  // -------------------------------------
  // Purpose:
  // Bring Earthsea and The Dispossessed together.

  {
    title: "🔭 Two Opposite Models",

    text:
      "Earthsea: to know the name is to gain power. Anarres: to remove the language of ownership is to remove one form of power.",

    choices: [
      {
        text: "Both show that language is not neutral",
        next: 8
      },
      {
        text: "They are unrelated ideas",
        next: 9
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 8: CORE THESIS
  // -------------------------------------
  // Purpose:
  // State the main argument of the micro-lesson.

  {
    title: "🌠 Core Thesis",

    text:
      "Yes. These two models are opposite, but they reveal the same principle: language creates the boundaries of the real.",

    choices: [
      {
        text: "Finish the lesson",
        next: 10
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 9: RECONSIDER THE PATTERN
  // -------------------------------------
  // Purpose:
  // Correct the learner's interpretation and guide them back to the thesis.

  {
    title: "🪐 Reconsider the Pattern",

    text:
      "They look different, but both are about language and power. One gives power through naming; the other removes power by removing names.",

    choices: [
      {
        text: "Finish the lesson",
        next: 10
      }
    ]
  },


  // -------------------------------------
  // SUB-SCENE 10: FINAL REFLECTION
  // -------------------------------------
  // Purpose:
  // Give reflective closure.
  //
  // UX reason:
  // A good learning experience should not only tell the learner what to think.
  // It should invite them to apply the idea personally.

  {
    title: "📜 Reflection",

    text:
      "What is one word in modern society that shapes what people can imagine?",

    choices: [
      {
        text: "Restart lesson",
        next: 0
      }
    ]
  }

]; // ✅ Correct: the lesson array closes here, after ALL scenes.


// =====================================
// SCENE 2: STATE — WHERE IS THE READER?
// -------------------------------------
// Linguistics analogy:
// This is discourse context.
// It remembers where we are in the text.
//
// Coding grammar:
// let = a changeable noun.
// currentScene can change as the learner moves.

let currentScene = 0;


// =====================================
// SCENE 3: GRABBING HTML ELEMENTS
// -------------------------------------
// These constants are like named stage props.
// They connect JavaScript to the HTML.
//
// const = stable noun.
// We are saying: "This HTML element has this name in our script."

const titleElement = document.getElementById("title");

const textElement = document.getElementById("text");

const choicesElement = document.getElementById("choices");

const nextButton = document.getElementById("nextBtn");


// =====================================
// SCENE 4: RENDER FUNCTION — THE MAIN VERB
// -------------------------------------
// Function = verb.
// This verb means: "show the current scene on the page."
//
// UX reason:
// The learner should only see the current card, not the whole lesson at once.

function renderScene() {

  // We select the current scene from the lesson array.
  // Example:
  // if currentScene is 0, we get lesson[0].
  // if currentScene is 4, we get lesson[4].

  const scene = lesson[currentScene];


  // We place the scene title into the title area.

  titleElement.textContent = scene.title;


  // We place the scene explanation into the text area.

  textElement.textContent = scene.text;


  // We clear old buttons before showing new buttons.
  // UX reason:
  // Old choices would confuse the learner.

  choicesElement.innerHTML = "";


  // We look at every choice in the current scene.
  // forEach means: "for each item in this list, do something."

  scene.choices.forEach(function(choice) {

    // Create a new button.
    // This button does not exist in HTML yet.
    // JavaScript is creating it dynamically.

    const button = document.createElement("button");


    // Put the choice text on the button.

    button.textContent = choice.text;


    // Define what happens when the learner clicks the button.
    // This is pragmatics: meaning becomes action.

    button.onclick = function() {

      // Move to the scene connected to this choice.

      currentScene = choice.next;


      // After changing the scene number, redraw the screen.

      renderScene();

    };


    // Add the new button into the choices area on the page.

    choicesElement.appendChild(button);

  });


  // If the scene has choices, we hide the Continue button.
  // Why?
  // Because the learner must choose an interpretation.

  if (scene.choices.length > 0) {

    nextButton.style.display = "none";

  }


  // If the scene has no choices, we show the Continue button.
  // In our current lesson, almost every scene has choices,
  // but this keeps the template reusable for future lessons.

  else {

    nextButton.style.display = "block";

  }

}


// =====================================
// SCENE 5: CONTINUE BUTTON
// -------------------------------------
// This is a backup navigation button.
// It moves forward by one scene.
//
// In this lesson, most movement happens through choice buttons.
// But we keep this because the template may later include linear slides.

nextButton.onclick = function() {

  // Move forward one scene.

  currentScene = currentScene + 1;


  // If we go beyond the final scene, restart at the beginning.

  if (currentScene >= lesson.length) {

    currentScene = 0;

  }


  // Redraw the screen after changing the scene.

  renderScene();

};


// =====================================
// SCENE 6: OPENING THE BOOK
// -------------------------------------
// This starts the lesson.
// Without this line, the page would stay empty.

renderScene();