function generate() {
  const notes = document.getElementById("notes").value;

  document.getElementById("output").innerHTML =
    "<h3>Your Notes:</h3><p>" + notes + "</p>";
}