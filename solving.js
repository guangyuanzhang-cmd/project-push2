

// Define the setup function that connects the coefficient form to the solver.
function initSolver() {
  // get looks up solver-form by its HTML id, giving this code access to the form the reader fills in.
  const form = get("solver-form");
  // If the form is missing, !form is true and return stops the setup.
  if (!form) return;
  // Keep the result box under the name result so each submission can replace its contents.
  const result = get("solver-result");
  // A submit event is the browser's signal that someone submitted the form, for example by pressing
  // Enter. addEventListener connects that event to this arrow function, and event holds information
  // about this submission.
  form.addEventListener("submit", event => {
    // preventDefault cancels the browser's usual form submission. The handler can now calculate the
    // roots and display them on the current page.
    event.preventDefault();
    // map builds a new list by applying a function to every item. Here it visits each field id and
    // reads its value as text so an empty entry can still be detected.
    const raw = ["solver-a", "solver-b", "solver-c"].map(id => get(id).value);
    // map(Number) converts each text entry to a number. The [a, b, c] assignment is called
    // destructuring. It gives each of the three positions its own name in order.
    const [a, b, c] = raw.map(Number);
    // some looks for at least one blank after trim removes spaces. every checks that all three
    // converted values are finite. The || signs trigger the error for a blank, an invalid number, or a
    // zero leading coefficient.
    if (raw.some(s => s.trim() === "") || ![a,b,c].every(Number.isFinite) || a === 0) {
      // className sets the element's CSS class names. Keeping result-box and adding error makes the
      // message use the error colors in shared.css.
      result.className = "result-box error";
      // textContent sets the words inside the result box. Tell the reader which values the form
      // accepts.
      result.textContent = "Please enter three valid numbers. The coefficient a cannot be zero.";
      // return ends this submission before the formula is evaluated with invalid values.
      return;
    // This brace ends the input check.
    }
    // Reset the box to its normal CSS class so a successful retry clears the earlier error style.
    result.className = "result-box";
    // The discriminant is the value inside the quadratic formula's square root. Calculate b² − 4ac
    // once and use its sign to select the solution steps.
    const delta = b * b - 4 * a * c;
    // A template literal is text in backticks with slots written as ${...}. Fill those slots with the
    // three formatted coefficients to show what the solver read.
    const base = `Step 1: a = ${fmt(a)}, b = ${fmt(b)}, c = ${fmt(c)}.`;
    // Substitute the values into the discriminant expression as text. fmt supplies rounded display
    // values while delta keeps its calculated number.
    const step2 = `Step 2: Δ = (${fmt(b)})² − 4(${fmt(a)})(${fmt(c)}) = ${fmt(delta)}.`;
    // let declares a variable that can be assigned later. Each root case will put its own explanation
    // in finalLine.
    let finalLine;
    // Math.abs gives the distance from zero. A value closer than one ten-billionth is treated as zero
    // here to allow for tiny computer rounding errors.
    if (Math.abs(delta) < 1e-10) {
      // When the square-root part is treated as zero, the two formula results coincide. Calculate
      // −b/(2a) and insert that repeated root into step three.
      finalLine = `Step 3: One repeated real solution: x = ${fmt(-b / (2 * a))}.`;
    // else if tests the next case. A positive discriminant outside the small tolerance gives two
    // distinct real roots.
    } else if (delta > 0) {
      // Math.sqrt returns a square root. Adding it to −b and dividing by 2a calculates the first real
      // root.
      const root1 = (-b + Math.sqrt(delta)) / (2 * a);
      // Use the minus sign with the same square root to calculate the second real root.
      const root2 = (-b - Math.sqrt(delta)) / (2 * a);
      // Use the text template to display both substitutions for ± and their two resulting x-values.
      finalLine = `Step 3: x = (${fmt(-b)} ± √${fmt(delta)}) / ${fmt(2 * a)}. Solutions: x ≈ ${fmt(root1)} and x ≈ ${fmt(root2)}.`;
    // else handles the remaining case, a negative discriminant outside the tolerance.
    } else {
      // Calculate the real part of both complex roots by dividing −b by 2a.
      const real = -b / (2 * a);
      // For a negative delta, Math.sqrt(-delta) gives the size of the imaginary part before division.
      // Math.abs keeps that size positive because ± supplies both signs.
      const imaginaryMagnitude = Math.sqrt(-delta) / Math.abs(2 * a);
      // Show the pair as a real part plus or minus a multiple of i. The imaginary unit i is the number
      // whose square equals −1.
      finalLine = `Step 3: No real roots. Complex solutions: x = ${fmt(real)} ± ${fmt(imaginaryMagnitude)}i.`;
    // This ends the decision about which kind of roots to display.
    }
    // innerHTML represents the markup inside an element. Assigning an empty string clears the old
    // result before the new steps are added.
    result.innerHTML = "";
    // forEach runs the arrow function for each of the three strings. line is the current explanation
    // and i is its position, starting at zero.
    [base, step2, finalLine].forEach((line, i) => {
      // createElement makes a new HTML element in memory. Here each step gets its own paragraph.
      const paragraph = document.createElement("p");
      // Position 2 is the third step. classList.add gives that paragraph the big-result class so CSS
      // can highlight the answer.
      if (i === 2) paragraph.classList.add("big-result");
      // textContent places the current step's words in the new paragraph as plain text.
      paragraph.textContent = line;
      // appendChild inserts the new paragraph inside the result box, making the step visible under the
      // form.
      result.appendChild(paragraph);
    // This closes the function used for one step and the forEach call that runs it three times.
    });
  // This ends the submit listener. It will run again when another equation is submitted.
  });
// This ends the solver setup function.
}

// Call initSolver once so the page is ready to respond to the form.
initSolver();
