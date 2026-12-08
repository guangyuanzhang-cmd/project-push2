

// An array is an ordered list. Each entry in questions is an object that keeps the topic, prompt,
// answer choices, correct position and feedback together.
const questions = [
  // In a question object, q holds the prompt and options lists its choices. answer: 1 points to the
  // second choice, Parabola, because array positions start at zero.
  {type:"Basics", q:"What shape is the graph of a quadratic function?", options:["Straight line","Parabola","Circle","Triangle"], answer:1, explain:"A quadratic function graphs as a parabola."},
  // This object stores the opening-direction question. Its answer index 1 selects Down, and explain
  // holds the reason shown after grading.
  {type:"Basics", q:"For y = −2x² + 3x + 1, which way does the parabola open?", options:["Up","Down","Left","Right"], answer:1, explain:"The coefficient a = −2 is negative, so the parabola opens down."},
  // For the y-intercept question, answer index 2 selects the third entry, −7.
  {type:"Basics", q:"In y = 3x² + 4x − 7, what is the y-intercept?", options:["3","4","−7","7"], answer:2, explain:"The constant c is the y-intercept. Here c = −7."},
  // This vertex question stores coordinate pairs as answer text. Index 2 points to (3, 2).
  {type:"Transformations", q:"What is the vertex of y = (x − 3)² + 2?", options:["(−3, 2)","(3, −2)","(3, 2)","(−3, −2)"], answer:2, explain:"In vertex form y = a(x − h)² + k, the vertex is (h, k) = (3, 2)."},
  // This question pairs a change in k with four descriptions. Index 2 selects the upward shift.
  {type:"Transformations", q:"What happens when k increases in y = (x − h)² + k?", options:["Graph moves right","Graph moves left","Graph moves up","Graph gets wider"], answer:2, explain:"Increasing k shifts the parabola upward."},
  // This factoring question uses answer index 0, so its first option is correct.
  {type:"Solving", q:"Solve x² − 5x + 6 = 0.", options:["x = 2 and 3","x = −2 and −3","x = 1 and 6","No real roots"], answer:0, explain:"Factor as (x − 2)(x − 3) = 0, so x = 2 and x = 3."},
  // For a negative discriminant, index 2 selects None. explain connects the choice to what happens on
  // the graph.
  {type:"Discriminant", q:"If Δ = b² − 4ac is negative, how many real roots exist?", options:["Two","One","None","Infinitely many"], answer:2, explain:"A negative discriminant means the graph does not cross the x-axis."},
  // This example asks for a numerical discriminant. Index 1 selects the displayed value 0.
  {type:"Discriminant", q:"For x² + 6x + 9 = 0, what is the discriminant?", options:["36","0","9","−9"], answer:1, explain:"Δ = 6² − 4(1)(9) = 36 − 36 = 0."},
  // For the axis-of-symmetry question, index 3 selects the fourth option, x = 2.
  {type:"Solving", q:"What is the axis of symmetry for y = x² − 4x + 1?", options:["x = −4","x = 4","x = −2","x = 2"], answer:3, explain:"x = −b/(2a) = 4/2 = 2."},
  // The final object pairs the left-and-down shift with its equation at index 1.
  {type:"Transformations", q:"Which vertex form shows a shift left by 2 and down by 3?", options:["y = (x − 2)² + 3","y = (x + 2)² − 3","y = (x − 2)² − 3","y = (x + 2)² + 3"], answer:1, explain:"Left 2 gives (x + 2)², and down 3 subtracts 3."}
// The closing bracket ends the question bank.
];

// Define initQuiz, the function that prepares the quiz and connects its buttons.
function initQuiz() {
  // Stop if get cannot find the HTML container for the answer buttons.
  if (!get("quiz-options")) return;
  // These variables hold the quiz state, the information it remembers between clicks. current and
  // score start at zero, null means no choice yet, and false means the question has not been graded.
  let current = 0, score = 0, choice = null, checked = false;
  // map builds a list of question positions. sort uses random comparisons to vary the order, then
  // slice(0,8) keeps the first eight positions for this round.
  const order = questions.map((_,i)=>i).sort(()=>Math.random() - 0.5).slice(0,8);
  // get finds two HTML containers by id. options will hold clickable choices, and feedback will hold
  // the explanation.
  const options = get("quiz-options"), feedback = get("quiz-feedback");
  // Keep references to the three control buttons so the quiz can enable or show each one at the right
  // stage.
  const checkButton = get("quiz-check"), nextButton = get("quiz-next"), restartButton = get("quiz-restart");
  // To render a question means to put its current data on the screen. This arrow function gathers the
  // steps for drawing one question and preparing its controls.
  const render = () => {
    // Square brackets look up list entries. If current is 0 and order[0] is 5, questions[5] supplies
    // the sixth question in the bank as the first question this round.
    const q = questions[order[current]];
    // Reset the selection and grading flag so the new question starts unanswered.
    choice = null; checked = false;
    // textContent changes the text inside an element. The template adds 1 to the zero-based position
    // so the reader sees “Question 1” at index 0.
    get("quiz-progress").textContent = `Question ${current + 1} of ${order.length}`;
    // Insert the running point total into the visible score label.
    get("quiz-score").textContent = `Score: ${score}`;
    // style.width changes the bar's CSS width from JavaScript. For question 2 of 8 the calculation
    // gives 25%, so the inner bar fills one quarter of its track.
    get("quiz-bar").style.width = `${(current + 1) / order.length * 100}%`;
    // The dot in q.type reads the topic stored on this question object. Display it above the prompt.
    get("quiz-type").textContent = q.type;
    // The first q names the object, and .q reads its prompt field. Put that text in the question
    // heading.
    get("quiz-question").textContent = q.q;
    // innerHTML is the markup inside an element. Setting it to an empty string removes the old answer
    // buttons before building new ones.
    options.innerHTML = "";
    // forEach repeats an action for every choice. On each pass label is the option text, and i is that
    // option's position starting at zero.
    q.options.forEach((label, i) => {
      // createElement makes a new HTML button in memory. The loop will label it, connect its click
      // action and insert it into the page.
      const button = document.createElement("button");
      // Set its type to button so choosing an answer acts as an ordinary button press.
      button.type = "button";
      // className gives this button the CSS class quiz-option so every choice starts with the same
      // appearance.
      button.className = "quiz-option";
      // fromCharCode turns 65 into A, 66 into B and so on. The text template puts that letter and the
      // choice label on the button.
      button.textContent = `${String.fromCharCode(65+i)}. ${label}`;
      // A click listener runs when this answer button is activated. The arrow function remembers the i
      // from the loop pass that created this particular button.
      button.addEventListener("click", () => {
        // If the question has already been graded, return exits the click handler so the stored answer
        // stays locked.
        if (checked) return;
        // Save this button's index in choice. Clicking B, for example, stores 1 for the later grading
        // check.
        choice = i;
        // The three dots copy the buttons into an array. toggle adds the selected CSS class when index
        // === i and removes it otherwise, so changing the choice moves the highlight.
        [...options.children].forEach((child,index)=>child.classList.toggle("selected", index === i));
        // disabled is a true-or-false button setting. Setting it to false makes Check answer usable
        // now that a choice exists.
        checkButton.disabled = false;
      // This closes the click handler for this one answer button.
      });
      // appendChild inserts the finished button into the options container so it appears on the page.
      options.appendChild(button);
    // This closes the loop that creates one button per choice.
    });
    // Clear the last explanation so it cannot appear under the next question.
    feedback.innerHTML = "";
    // Show Check answer with hidden = false. Keep it inactive with disabled = true until the user
    // selects an option.
    checkButton.hidden = false; checkButton.disabled = true;
    // Hide Next and Try again while the user is still answering this question.
    nextButton.hidden = true; restartButton.hidden = true;
  // This ends render, the function that builds a fresh question display.
  };
  // Register a separate click listener on Check answer. Selecting a choice records it, and this click
  // grades it.
  checkButton.addEventListener("click", () => {
    // The || means “or.” Leave the handler if no choice exists or the question was already graded, so
    // another click cannot award extra points.
    if (choice === null || checked) return;
    // Set the grading flag to true before changing the score.
    checked = true;
    // Retrieve the question at the current position in this round to get its answer key.
    const q = questions[order[current]];
    // The === comparison returns true when the selected position matches the correct position. Store
    // that true-or-false result in correct.
    const correct = choice === q.answer;
    // If correct is true, score++ adds exactly one point.
    if (correct) score++;
    // Update the displayed score with the new total.
    get("quiz-score").textContent = `Score: ${score}`;
    // Copy the answer buttons into an array and run the arrow function for each button and its index.
    [...options.children].forEach((button,index)=>{
      // Set disabled to true so the button stops accepting answer changes after grading.
      button.disabled = true;
      // classList is the set of CSS classes attached to an element. add("correct") marks the right
      // answer so shared.css can turn it green.
      if(index === q.answer) button.classList.add("correct");
      // If this different button was the user's choice, add the wrong class. Its red styling shows
      // which option was selected incorrectly.
      else if(index === choice) button.classList.add("wrong");
    // This closes the loop that locks and colors the choices.
    });
    // Create a div, an HTML container that will hold the verdict and explanation.
    const result = document.createElement("div");
    // The conditional expression chooses a class from the grading result. Both outcomes use feedback,
    // with either success or try-again added for the color.
    result.className = `feedback ${correct ? "success" : "try-again"}`;
    // Put the verdict and the question's stored explanation into the feedback box using a text
    // template.
    result.textContent = `${correct ? "Correct!" : "Not quite."} ${q.explain}`;
    // replaceChildren removes the feedback area's old contents and inserts this result in their place.
    feedback.replaceChildren(result);
    // Hide the grading control now that the current answer has been checked.
    checkButton.hidden = true;
    // The last index is the list length minus one. Check whether the user just graded the final
    // question.
    if(current === order.length - 1) {
      // Create a paragraph to hold the end-of-round score.
      const summary = document.createElement("p");
      // Give the summary the CSS class name big-result.
      summary.className = "big-result";
      // Fill the summary with the earned points and the number of questions in this round.
      summary.textContent = `Quiz complete! Final score: ${score} out of ${order.length}.`;
      // Append the summary after the explanation so both remain visible.
      feedback.appendChild(summary);
      // Show Try again so the user can start another round.
      restartButton.hidden = false;
    // If there are questions left, show Next question instead.
    } else nextButton.hidden = false;
  // This closes the Check answer listener.
  });
  // Register a Next click handler. The ++ advances the question position by one, and render() displays
  // the question at that new position.
  nextButton.addEventListener("click",()=>{current++;render();});
  // Register a Try again click handler. It resets the position and points, reorders the same eight
  // question indices and displays the first one again.
  restartButton.addEventListener("click",()=>{current=0;score=0;order.sort(()=>Math.random()-0.5);render();});
  // Call render immediately so users see a question as soon as setup finishes.
  render();
// This closes initQuiz. The registered listeners will respond to later clicks.
}

// Call initQuiz once to build the first question and activate the quiz buttons.
initQuiz();
