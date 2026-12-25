var quotes=[
["Jangan menyerah. Pelan-pelan aja, yang penting jalan terus.","MOTIVASI"],
["Rezeki itu sudah diatur. Tugas kita cuma usaha dan doa.","QUOTE"],
["Capek itu wajar. Istirahat boleh, berhenti jangan.","MOTIVASI"],
["Hidup adalah perlombaan tanpa akhir menuju kesempurnaan ❣️","MOTIVASI"],
];
var idx=0;
function show(i){document.getElementById('quoteText').innerText=quotes[i][0];document.getElementById('quoteCat').innerText=quotes[i][1];}
function nextQuote(){idx=(idx+1)%quotes.length;show(idx);}
function shareWA(){window.open("https://wa.me/?text="+encodeURIComponent(quotes[idx][0]));}
var html="";
for(var i=0;i<quotes.length;i++){html=html+"<div class='card'>"+quotes[i][0]+"<br><b>"+quotes[i][1]+"</b></div>";}
document.getElementById('grid').innerHTML=html;
