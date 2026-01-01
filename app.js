
let goals = JSON.parse(localStorage.getItem("goals")) || [];
let dark = localStorage.getItem("dark")==="true";
if(dark) document.body.classList.add("dark");

function addGoal(){
 let v=document.getElementById("goalInput").value;
 if(!v) return;
 goals.push({text:v,date:new Date().toLocaleDateString()});
 localStorage.setItem("goals",JSON.stringify(goals));
 document.getElementById("goalInput").value="";
 render();
}
function render(){
 let ul=document.getElementById("list");
 ul.innerHTML="";
 goals.forEach(g=>{
  let li=document.createElement("li");
  li.innerHTML=`${g.text}<br><small>${g.date}</small>`;
  ul.appendChild(li);
 });
}
function toggleTheme(){
 document.body.classList.toggle("dark");
 localStorage.setItem("dark",document.body.classList.contains("dark"));
}
function enableNotify(){
 Notification.requestPermission().then(p=>{
  if(p==="granted"){
   setTimeout(()=>{
    new Notification("Daily Goals","Don't forget your goals today!");
   },5000);
  }
 });
}
render();
