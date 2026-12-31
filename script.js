const card=document.getElementById("card");
const hint=document.getElementById("hint");
const replay=document.getElementById("replay");
const dateNode=document.getElementById("letterDate");
const contentNode=document.getElementById("letterContent");
const signatureNode=document.getElementById("letterSignature");
dateNode.textContent=CARD_LETTER.date||"";
signatureNode.textContent=CARD_LETTER.signature||"";
let timer=null,typed=false;
function typeLetter(){
 if(typed)return;typed=true;
 const value=CARD_LETTER.body||"";let i=0;contentNode.textContent="";
 function step(){
  contentNode.textContent+=value[i]||"";i++;
  if(i<value.length)timer=window.setTimeout(step,value[i-1]==="\n"?180:24);
 }
 step();
}
function flip(){
 const open=card.classList.toggle("is-flipped");
 hint.textContent=open?"A note, just for you":"Tap the card to turn it over";
 replay.hidden=!open;
 if(open)window.setTimeout(typeLetter,650);
 else{window.clearTimeout(timer);typed=false;contentNode.textContent="";}
}
card.addEventListener("click",flip);
replay.addEventListener("click",()=>{if(card.classList.contains("is-flipped"))flip();});