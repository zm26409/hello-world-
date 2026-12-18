function leapyear(){
  let year = Number(document).getElementById("year").value);
  if(year % 400 ==0){
    document.getElementById("result").innerHTML = "閏年";
  }else if(year % 100 == 0){
    document.getElementById("result").innerHTML = "平年";
  }else if(year % 4 == 0){
    document.getElementById("result").innerHTML = "閏年";
  }else{
    document.getElementById("result").innerHTML = "平年";
  }
}
