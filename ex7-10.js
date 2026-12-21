function calc710(){
  let height = document.getElementById("height710").value;
  let weight = document.getElementById("weight710").value;
  height = height / 100;
  let result = Weight / (height * height);
  if(result < 18.5){
    document.getElementById("bmi710").innerHTML =
      "BMIは " + result.toFixed(1) + " です。低体重";
  }else if(result < 25){
    document.getElementById("bmi710").innerHTML =
      "BMIは " + result.toFixed(1) + " です。普通"; 
  }else{
    document.getElementById("bmi710").innerHTML =
      "BMIは " + result.toFixed(1) + "です。肥満";
  }
}
