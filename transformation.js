

// Define initTransformations, the function that connects the vertex-form controls to their equation
// and graph.
function initTransformations() {
  // Use the HTML id shift-a to find the stretch slider. const keeps that element available under the
  // name aSlider.
  const aSlider = get("shift-a");
  // The ! tests whether the lookup failed. return ends setup if there is no slider to connect.
  if (!aSlider) return;
  // The arrow => defines redraw. Keeping all the updates in one function makes a single movement
  // update the labels, equation and drawing together.
  const redraw = () => {
    // Magnitude means size without a sign. Number reads the slider's text as a number, such as 2 for a
    // vertical stretch by a factor of two.
    const magnitude = Number(aSlider.value);
    // checked is a Boolean, a value that is either true or false. The ? chooses −magnitude when the
    // box is checked and magnitude otherwise, so ticking the box reverses the opening direction.
    const a = get("shift-flip").checked ? -magnitude : magnitude;
    // Read the horizontal slider as a number. h is the x-coordinate of the vertex.
    const h = Number(get("shift-h").value);
    // Read the vertical slider as a number. k is the y-coordinate of the vertex.
    const k = Number(get("shift-k").value);
    // textContent changes the text of the value label. Show the stretch magnitude because the checkbox
    // controls the sign separately.
    get("shift-a-value").textContent = fmt(magnitude);
    // Put the formatted h in the horizontal slider's label.
    get("shift-h-value").textContent = fmt(h);
    // Put the formatted k in the vertical slider's label.
    get("shift-k-value").textContent = fmt(k);
    // A template literal inserts values into text using ${...}. signed(-h) writes the sign inside the
    // parentheses, so moving right by 3 displays (x − 3).
    get("shift-equation").textContent = `y = ${fmt(a)}(x ${signed(-h)})² ${signed(k)}`;
    // The caption uses the current vertex coordinates. The conditional expression chooses “up” if a is
    // positive and “down” otherwise.
    get("shift-description").textContent = `Vertex: (${fmt(h)}, ${fmt(k)}). Opens ${a > 0 ? "up" : "down"}.`;
    // The sliders describe vertex form, but drawQuadratic expects standard form. Expanding a(x − h)² +
    // k gives the three arguments a, −2ah and ah² + k. true requests a vertex marker.
    drawQuadratic(get("transform-graph"), a, -2 * a * h, a * h * h + k, true);
  // This ends the function that refreshes the transformation display.
  };
  // forEach visits the four control ids. An event listener is a function registered to respond to an
  // action. Here each input event runs redraw when a slider moves or the checkbox changes.
  ["shift-a", "shift-h", "shift-k", "shift-flip"].forEach(id => get(id).addEventListener("input", redraw));
  // The resize listener calls the same function when the browser window changes size.
  window.addEventListener("resize", redraw);
  // Call redraw once to show the initial graph before anyone moves a control.
  redraw();
// This ends setup for the transformation page.
}

// Call the setup function once to activate the controls.
initTransformations();
