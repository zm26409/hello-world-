var cnt = 0;
var str = "一文字ずつ表示します。";

if (cnt <11 ){
  document.timer.moji.value = str.substr(0,cnt+1);cnt++;}
else　{document.timer.moji.value ="";cnt = 0;}
function startfnc(){
  setlnterval("hyoji()".1000);}
