const questions=[
    {
        question:"What is the full form of HTML",
        options: ["Heavy Text Markup Language","Hyper Tag Markup Language","Hyper Text Markup Language","Hyper Text Mark Literal"],
        answer:"Hyper Text Markup Language"
    },
    {
        question:"What is the full form of CSS",
        options: ["Cascading Styles Sheet","Cascading Styles Sequence","Closed Styles Sheet","Cascading Styles Strike"],
        answer:"Cascading Styles Sheet"
    },
    {
        question:"What is the full form of JS",
        options: ["Java Script","Java","Java Sequence","Script Java"],
        answer:"Java Script"
    }
];
let questionindex=0;
let score=0;
let q=document.getElementById("question");
let l1=document.getElementById("label1");
let l2=document.getElementById("label2");
let l3=document.getElementById("label3");
let l4=document.getElementById("label4");
let op1=document.getElementById("op1");
let op2=document.getElementById("op2");
let op3=document.getElementById("op3");
let op4=document.getElementById("op4");
let start=document.getElementById("start_button");
let next=document.getElementById("next_button");
let reset=document.getElementById("reset_button");
let result=document.getElementById("result");
console.log(start)
const start_screen = document.getElementById("start_screen");
const quiz_screen = document.getElementById("quiz_screen");
const result_screen = document.getElementById("result_screen");
function displayquestion(){
    const currentquestion=questions[questionindex];
    q.textContent=currentquestion.question;
    l1.textContent=currentquestion.options[0];
    l2.textContent=currentquestion.options[1];
    l3.textContent=currentquestion.options[2];
    l4.textContent=currentquestion.options[3];
    op1.value = currentquestion.options[0];
    op2.value = currentquestion.options[1];
    op3.value = currentquestion.options[2];
    op4.value = currentquestion.options[3];
    op1.checked = false;
    op2.checked = false;
    op3.checked = false;
    op4.checked = false;
}
start.addEventListener("click",function(){
    start_screen.style.display="none";
    quiz_screen.style.display="block";
    displayquestion();
})
next.addEventListener("click",function(){
    if (op1.checked){
        if(op1.value==questions[questionindex].answer){
           score++;
        };
    }
    else if (op2.checked){
        if(op2.value==questions[questionindex].answer){
            score++;
        };
    }
    else if (op3.checked){
        if(op3.value==questions[questionindex].answer){
            score++;
        };
    }
    else if (op4.checked){
        if(op4.value==questions[questionindex].answer){
            score++;
        };
    }
    else{
        alert("Please choose one of the options");
        return;
    }
    console.log(score);
    questionindex++;
    result.textContent="Your score: "+score;
    if(questionindex<questions.length){
        displayquestion();
    }
    else{
        quiz_screen.style.display="none";
        result_screen.style.display="block";
    }
})
reset.addEventListener("click",function(){
    questionindex=0;
    score=0;
    start_screen.style.display="block";
    quiz_screen.style.display="none";
    result_screen.style.display="none";
})