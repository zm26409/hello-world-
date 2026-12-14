function check()  {
  let answer = document.getElementById("answer").value;
  if (answer != "夢")　{
    document.getelementById("result").innerHTML = "はずれ";
  } else{
    document.getElementById("result").innerHTML = "あたり";
    }
}
