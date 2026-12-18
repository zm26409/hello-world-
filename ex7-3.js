function calc(){
  let height = document.getElementById("height").value;
  let weight = document.getElementById("weight").value;
  height = height / 100;
  let result = weight / (height * height);
  document.getElementById("bmi").innerHTML =
    "BMIは " + result.toFixed(1) + " です ";
}
