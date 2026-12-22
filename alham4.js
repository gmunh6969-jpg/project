const too = document.querySelector("#too"); 
const nemeh = document.querySelector("#nemeh"); 
let count = 0; 
nemeh.addEventListener("click", function () { 
  count++; 
  too.textContent = count; 
}); 