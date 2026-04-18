
// WAIT FOR DOM TO LOAD

document.addEventListener("DOMContentLoaded", () => {

  
  // SELECT ELEMENTS

  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");


  
  // FUNCTION: GENERATE RANDOM COLOR
  
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    // Loop 6 times to create hex color
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }


 
  // EVENT: BUTTON CLICK
 
  // When button is clicked:
  // - Generate random color
  // - Apply it to the box
  button.addEventListener("click", () => {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });

});