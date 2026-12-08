

// Define signed, a helper that takes one number and returns a term with the sign needed in a displayed
// equation.
function signed(number) {
  // The conditional operator (? :) chooses the sign. Math.abs gives the size without its sign, so an
  // input of −3 produces the text “− 3”.
  return number < 0 ? `− ${fmt(Math.abs(number))}` : `+ ${fmt(number)}`;
// This ends the sign-formatting function.
}

// Parameters are names for values supplied in a function call. Here canvas is the drawing area, a, b
// and c set the curve, and vertex controls whether a dot is shown.
function drawQuadratic(canvas, a, b, c, vertex) {
  // If the page supplied no canvas, return stops the function before it tries to draw.
  if (!canvas) return;
  // getBoundingClientRect measures the canvas as it appears on the page. box stores that rectangle so
  // the drawing can match its displayed size.
  const box = canvas.getBoundingClientRect();
  // If the width is zero, return skips drawing until there is space for a graph.
  if (box.width === 0) return;
  // devicePixelRatio compares screen pixels with page pixels. A ratio of 2 means two screen pixels
  // along each side of one page pixel. The || uses 1 as a fallback.
  const dpr = window.devicePixelRatio || 1;
  // canvas.width sets the number of pixel columns in the drawing. Multiply the measured width by the
  // ratio and round it to a whole number to keep the graph sharp.
  canvas.width = Math.round(box.width * dpr);
  // Use the same conversion for the number of pixel rows so the drawing has the right height too.
  canvas.height = Math.round(box.height * dpr);
  // A 2D context is the set of tools used to draw on a canvas. getContext("2d") gives those tools the
  // name ctx for the commands below.
  const ctx = canvas.getContext("2d");
  // Save the visible width as w. The horizontal center of the graph will be halfway across this
  // distance.
  const w = box.width;
  // Save the visible height as h. The vertical center will be halfway down.
  const h = box.height;
  // setTransform sets the scale used by the drawing tools. Putting dpr in both scale positions lets
  // later commands use page pixels even on a high-density screen.
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // clearRect erases a rectangle. Starting at the top-left corner (0, 0) and using the full width and
  // height clears the drawing area for this graph.
  ctx.clearRect(0, 0, w, h);
  // Math.min picks the smaller candidate scale so sixteen units fit in both directions. Using that one
  // scale on both axes keeps the grid squares square.
  const pixelsPerUnit = Math.min(w / 16, h / 16);
  // This arrow function maps a math x-coordinate to a pixel column. Starting at half the width puts x
  // = 0 in the center.
  const toX = x => w / 2 + x * pixelsPerUnit;
  // Canvas rows increase downward. Subtracting the scaled y-coordinate from half the height places
  // positive math values above the center.
  const toY = y => h / 2 - y * pixelsPerUnit;

  // lineWidth controls the thickness of the next lines. Set it to one page pixel for a fine grid.
  ctx.lineWidth = 1;
  // strokeStyle is the pen color for lines. This pale shade keeps the grid behind the darker axes.
  ctx.strokeStyle = "#e8eef7";
  // The for loop repeats for each whole number from −8 through 8. i++ adds one to i after each pair of
  // grid lines.
  for (let i = -8; i <= 8; i++) {
    // A path is a shape the canvas remembers until it is painted. beginPath starts one, moveTo chooses
    // the top, lineTo extends to the bottom, and stroke paints the vertical line.
    ctx.beginPath(); ctx.moveTo(toX(i), 0); ctx.lineTo(toX(i), h); ctx.stroke();
    // Repeat the path commands from the left edge to the right edge at the same y-value. This adds the
    // matching horizontal grid line.
    ctx.beginPath(); ctx.moveTo(0, toY(i)); ctx.lineTo(w, toY(i)); ctx.stroke();
  // This ends the grid loop after the last pair of lines.
  }
  // Increase lineWidth so the two axes are easier to see than the grid.
  ctx.lineWidth = 1.8;
  // Choose a darker strokeStyle for those axes.
  ctx.strokeStyle = "#8fa1bd";
  // Draw across the entire width at toY(0), the row representing y = 0. This gives the horizontal
  // x-axis.
  ctx.beginPath(); ctx.moveTo(0, toY(0)); ctx.lineTo(w, toY(0)); ctx.stroke();
  // Draw down the entire height at toX(0), the column representing x = 0. This gives the vertical
  // y-axis.
  ctx.beginPath(); ctx.moveTo(toX(0), 0); ctx.lineTo(toX(0), h); ctx.stroke();
  // fillStyle sets the color used for filled shapes and text. Here it supplies the color of the axis
  // labels.
  ctx.fillStyle = "#71849c";
  // font sets the lettering style used by fillText. The labels use 11-pixel Arial.
  ctx.font = "11px Arial";
  // fillText writes a string at a pixel position. Place x near the right end of the horizontal axis.
  ctx.fillText("x", w - 14, toY(0) - 7);
  // Write y near the top of the vertical axis and offset it slightly to the right.
  ctx.fillText("y", toX(0) + 8, 13);

  // beginPath starts a fresh path for the parabola, separate from the grid and axes.
  ctx.beginPath();
  // Give the curve a line width of three so it stands out.
  ctx.lineWidth = 3;
  // Set the pen color to blue for the parabola.
  ctx.strokeStyle = "#356fd7";
  // started is a Boolean flag, a true-or-false value that remembers whether the path already has a
  // point to connect to.
  let started = false;
  // This loop samples the curve from left to right. pixel += 2 advances two page pixels at a time.
  for (let pixel = 0; pixel <= w; pixel += 2) {
    // Work backward from the pixel column to its math x-value by removing the center offset and
    // dividing by the number of pixels per unit.
    const x = (pixel - w / 2) / pixelsPerUnit;
    // Substitute that x into ax² + bx + c. Multiplying x by itself calculates x² and gives the height
    // of the curve at this sample.
    const y = a * x * x + b * x + c;
    // Number.isFinite tests whether y is a usable number. If it fails, continue skips this sample and
    // moves to the next one.
    if (!Number.isFinite(y)) continue;
    // Call toY to turn the calculated height into the row where the canvas should place the point.
    const screenY = toY(y);
    // For the first point, moveTo places the pen without drawing. Set started to true so later samples
    // can extend the curve.
    if (!started) { ctx.moveTo(pixel, screenY); started = true; }
    // For each later point, lineTo adds a short straight segment from the previous sample. Together
    // these segments trace the parabola.
    else ctx.lineTo(pixel, screenY);
  // This ends the loop after the last horizontal sample.
  }
  // stroke paints the whole curve path in the chosen width and color.
  ctx.stroke();

  // Only enter this block when the caller passes true for the vertex marker.
  if (vertex) {
    // The vertex is the turning point of the parabola. The formula −b/(2a) gives its x-coordinate.
    const vx = -b / (2 * a);
    // Substitute that x into the same quadratic to find the vertex's y-coordinate.
    const vy = a * vx * vx + b * vx + c;
    // The && operator requires both tests to pass. Draw the marker only if both coordinates are
    // finite.
    if (Number.isFinite(vx) && Number.isFinite(vy)) {
      // Choose an orange fill so the vertex dot stands out on the blue curve.
      ctx.fillStyle = "#ef8b42";
      // arc makes a circle at the converted vertex coordinates. Its radius is 5 pixels, and 0 to 2π
      // covers one full turn. fill paints the dot.
      ctx.beginPath(); ctx.arc(toX(vx), toY(vy), 5, 0, Math.PI * 2); ctx.fill();
    // This ends the check that both coordinates can be drawn.
    }
  // This ends the optional vertex marker.
  }
// This ends the graph drawing function.
}
