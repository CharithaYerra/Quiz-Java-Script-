const correctAnswers=["1","1","1"];

function checkAnswers() {
  let score = 0;
let Answers=[];


  
  let q1;
  if (document.getElementById("q1a").checked) 
    {q1 = "1";}
  else if (document.getElementById("q1b").checked) q1 = "2";
  else if (document.getElementById("q1c").checked) q1 = "3";
  else if (document.getElementById("q1d").checked) q1 = "4";
  Answers.push(q1);

  
  let q2;
  if (document.getElementById("q2a").checked) q2 = "1";
  else if (document.getElementById("q2b").checked) q2 = "2";
  else if (document.getElementById("q2c").checked) q2 = "3";
  else if (document.getElementById("q2d").checked) q2 = "4";

  Answers.push(q2);
  

  
  let q3;
  if (document.getElementById("q3a").checked) q3 = "1";
  else if (document.getElementById("q3b").checked) q3 = "2";
  else if (document.getElementById("q3c").checked) q3 = "3";
  else if (document.getElementById("q3d").checked) q3 = "4";
  Answers.push(q3);

  for(let i=0;i<=2;i++){
    if(correctAnswers[i]===Answers[i]){
        score++;
    }
  }
  

  document.getElementById("result").innerText = "Your score: " + score + " out of 3";
}
function restart(){
  location.reload();
}
