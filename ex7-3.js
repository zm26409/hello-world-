function calc(){
  let h = document.getElementById("height").value;
  let w = document.getElementById("weight").value;
  let bmi = w /(h・100 * h / 100);
  document.getElementById("bmi").innerHTML =
    "BMIは " + bmi.toFixed(1) + " です ";
}
