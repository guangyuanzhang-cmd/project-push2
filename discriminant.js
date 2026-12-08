

// Define the function that connects the b and c sliders to the discriminant calculation and graph.
function initDiscriminant() {
  // get looks up the slider by its HTML id. The ! and return stop setup if the page has no such
  // slider.
  if (!get("delta-b")) return;
  // The arrow => defines redraw, a function that reads both sliders together so the equation,
  // description and drawing reflect the same values.
  const redraw = () => {
    // The exercise fixes a at 1. Each .value reads slider text, and Number converts it to a
    // coefficient that can be multiplied.
    const a = 1, b = Number(get("delta-b").value), c = Number(get("delta-c").value);
    // The discriminant is the number under the square root in the quadratic formula. Multiplication
    // and subtraction calculate it from b² − 4ac.
    const delta = b * b - 4 * a * c;
    // A conditional expression uses ? and : to choose a value. The first test selects two roots for a
    // positive result. For other values, the second test picks one repeated root at zero or no real
    // roots below zero.
    const count = delta > 0 ? "two distinct real roots" : delta === 0 ? "one repeated real root" : "no real roots";
    // textContent sets the text inside the b label. fmt keeps the displayed value short.
    get("delta-b-value").textContent = fmt(b);
    // Write the current c beside its own slider so the reader can see both inputs to the calculation.
    get("delta-c-value").textContent = fmt(c);
    // The backticks make a text template. The ${...} slots insert the coefficients, result and root
    // count into the explanation below the sliders.
    get("delta-output").textContent = `Δ = ${fmt(b)}² − 4(1)(${fmt(c)}) = ${fmt(delta)} → ${count}`;
    // signed supplies the + or − before each term, and textContent puts the resulting equation and
    // root count into the graph caption.
    get("delta-description").textContent = `Graph: y = x² ${signed(b)}x ${signed(c)}. The parabola has ${count}.`;
    // Pass these same coefficients to drawQuadratic. The last argument, true, asks the drawing
    // function to mark the vertex.
    drawQuadratic(get("delta-graph"), a, b, c, true);
  // This ends redraw, which can now be used for either slider.
  };
  // forEach visits every id in the list. Each input event signals that one slider changed, so its
  // listener runs redraw to recalculate using both current values.
  ["delta-b", "delta-c"].forEach(id => get(id).addEventListener("input", redraw));
  // Register redraw for the window's resize event so the graph fits when the browser changes size.
  window.addEventListener("resize", redraw);
  // Call redraw now to display the example from the initial slider positions.
  redraw();
// This ends setup for the discriminant activity.
}

// Call the setup function to activate the sliders.
initDiscriminant();
