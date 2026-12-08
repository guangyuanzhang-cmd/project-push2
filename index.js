

// A function is a named set of instructions. initBasics connects the coefficient slider to its graph
// and caption.
function initBasics() {
  // An id is a unique name in the HTML. The get helper uses "basics-a" to find the slider, and const
  // gives that element the local name slider.
  const slider = get("basics-a");
  // If get found no slider, !slider is true and return ends setup before the code tries to read it.
  if (!slider) return;
  // An arrow function is a function written with =>. Naming this one redraw lets the page reuse the
  // same steps whenever the graph needs updating.
  const redraw = () => {
    // A slider's value is text. Number converts "2" to 2 for the calculation, and let allows a to be
    // reassigned if the user picks zero.
    let a = Number(slider.value);
    // The === test detects exactly zero. Both assignments move the slider and the calculation back to
    // 1 because 0x² would remove the quadratic term.
    if (a === 0) { a = 1; slider.value = "1"; }
    // textContent is the text inside an HTML element. Assigning fmt(a) to it displays the formatted
    // coefficient beside the slider.
    get("basics-a-value").textContent = fmt(a);
    // drawQuadratic takes a drawing surface, the three coefficients and a marker setting. Choosing 2
    // on the slider plots y = 2x² − 2 with its vertex marked.
    drawQuadratic(get("basics-graph"), a, 0, -2, true);
    // A template literal is text inside backticks. Each ${...} inserts a value. The ? and : select
    // “upward” or “downward” from the sign of a.
    get("basics-description").textContent = `Graph: y = ${fmt(a)}x² − 2. It opens ${a > 0 ? "upward" : "downward"}; the vertex is (0, −2).`;
  // This brace ends the redraw function. Its steps will run each time redraw is called.
  };
  // An input event is the browser's signal that the slider value changed. addEventListener registers
  // redraw as a callback, a function the browser calls each time that signal arrives.
  slider.addEventListener("input", redraw);
  // The window sends a resize event when its size changes. Reusing redraw fits the graph to the new
  // space using the current coefficient.
  window.addEventListener("resize", redraw);
  // The parentheses call redraw immediately so the graph appears even before the first slider
  // movement.
  redraw();
// This brace ends the setup function for the Basics page.
}

// Call initBasics once to find the slider, connect its events and display the starting graph.
initBasics();
