

// An id is the unique name of an HTML element. get is a helper function that accepts one of those
// names, such as "basics-a".
function get(id) {
  // The DOM is the browser's tree of page elements. document.getElementById searches it, and return
  // gives the caller the matching element or null if there is no match.
  return document.getElementById(id);
// This brace ends get. Other scripts can call it with a different id.
}

// fmt is a helper function that turns a number into short, readable text for labels and answers.
function fmt(number) {
  // Math.abs gives the distance from zero. If that distance is tiny, return the text "0" so rounding
  // noise does not appear in the equation.
  if (Math.abs(number) < 0.0000001) return "0";
  // toFixed(3) rounds to three decimal places. Number drops trailing zeros and String turns the result
  // back into display text, so 2.500 becomes "2.5".
  return String(Number(number.toFixed(3)));
// This brace ends the number-formatting function.
}
