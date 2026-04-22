let fonts = document.getElementById("font");
const button = document.getElementById("blendBtn");
let output = document.getElementById("output");

button.addEventListener("click", function () {
  let colorPick = document.getElementById("colorPicker").value;
  let userSurname = document.getElementById("surname").value;
  let fontSelect = document.getElementById("font").value;

  //call the function to have the output being in the choosen font, and the chosen font color
  fontPicker(fontSelect, colorPick);

  //get what the user has checked from the radio buttons by selecting all inputs then getting the vakue of the one that is checked
  const selectedValue = document.querySelector(
    'input[name="pos"]:checked',
  ).value;

  if (selectedValue === "seq" || selectedValue === "rev") {
    //clear whatever surname was in the output from before
    output.innerHTML = "";

    //used to determine the soace that eachketter will sit on
    let index = 0;

    let letters = userSurname;

    if (selectedValue === "rev") {
      //split the surname by ketters and reverse it in an array and then change it from array to string
      letters = userSurname.split("").reverse().join("");
    }

    //loop through each character of the surname
    for (let char of letters) {
      let span = document.createElement("span");
      span.textContent = char;

      //make it possible for the letter to sit at any position
      span.style.position = "absolute";

      //move each letter from 15 to 30 to 45 pixels and so on
      //almost like putting the letters at coordinates (15,15) and so on
      span.style.left = 15 * (index + 1) + "px";
      span.style.top = 15 * (index + 1) + "px";

      output.appendChild(span);

      index++;
    }
  } else if (selectedValue === "rand") {
    output.innerHTML = "";

    for (let char of userSurname) {
      let span = document.createElement("span");
      span.textContent = char;
      span.style.position = "absolute";

      //we use math.floor to rounf of the random numbers to whole numbers so we can put each letter in a random position
      let x = Math.floor(Math.random() * 300);
      let y = Math.floor(Math.random() * 100);

      span.style.left = x + "px";
      span.style.top = y + "px";

      output.appendChild(span);
    }
  }
});

//function to change the poutput of the chosen font and the font color
function fontPicker(font, fontColor) {
  output.style.fontFamily = font;
  output.style.color = fontColor;
}
