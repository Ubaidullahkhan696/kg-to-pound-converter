const weightField = document.querySelector("#weight");
const poundShow = document.querySelector("span");

//here i am not using keypress event because 
//keypress event detects only one character at a time
weightField.addEventListener("input", () => {
  const weight = weightField.value * 2.20462;
  poundShow.innerHTML = weight;
});
