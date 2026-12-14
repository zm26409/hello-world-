function check(){
  let answer =document.getElementById("answer").value;
  if (answer == "夢") {
    document.getElementById("result").innerHTML = "あたり";
    }   else {
    document.getElementById("result").innerHTML = "はずれ";
    }
}
