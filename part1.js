let students = [];

/* ======================
LOADING SCREEN
====================== */

function showSetup(){

document.getElementById(
"loadingScreen"
).style.display="none";

document.getElementById(
"setupScreen"
).style.display="block";

loadStudents();

}

/* ======================
ADD STUDENT
====================== */

function addStudent(){

let input =
document.getElementById(
"studentInput"
);

let name =
input.value.trim();

if(name===""){

alert(
"Masukkan nama siswa!"
);

return;

}

students.push(name);

input.value="";

renderStudents();

}

/* ======================
RENDER STUDENT
====================== */

function renderStudents(){

let area =
document.getElementById(
"studentList"
);

if(!area) return;

area.innerHTML="";

students.forEach(
(student,index)=>{

area.innerHTML +=

`
<div class="studentCard">
${student}
</div>
`;

});

}

/* ======================
SAVE DATA
====================== */

function saveStudents(){

localStorage.setItem(
"voiceDuelStudents",
JSON.stringify(students)
);

alert(
"✅ Data siswa berhasil disimpan"
);

}

/* ======================
LOAD DATA
====================== */

function loadStudents(){

let data =
localStorage.getItem(
"voiceDuelStudents"
);

if(data){

students =
JSON.parse(data);

renderStudents();

}

}

/* ======================
START CLASS
====================== */

function startClass(){

if(students.length < 2){

alert(
"⚠ Minimal 2 siswa"
);

return;

}

localStorage.setItem(
"voiceDuelStudents",
JSON.stringify(students)
);

window.location.href =
"../part 2/part2.html";

}
// reset nama nih

function resetData(){

    let yakin = confirm(
    "Apakah kamu yakin ingin menghapus semua siswa?"
    );
    
    if(!yakin){
    
    return;
    
    }
    
    students = [];
    
    localStorage.removeItem(
    "voiceDuelStudents"
    );
    
    renderStudents();
    
    alert(
    "🗑 Semua data siswa berhasil dihapus"
    );
    
    }

/* ======================
PART 2
====================== */

/* ======================
PART 2
====================== */

let monsterHP = 100;
let xp = 0;

const questions = [

"Describe your best friend.",
"What is your hobby?",
"Describe your classroom.",
"What is your favorite food?",
"Describe your teacher.",
"What did you do yesterday?",
"Describe your school.",
"What is your dream job?"

];

function spinWheel(){

let data =
JSON.parse(
localStorage.getItem(
"voiceDuelStudents"
)
) || [];

if(data.length === 0){

alert(
"Tidak ada siswa!"
);

return;

}

let student =
data[
Math.floor(
Math.random() *
data.length
)
];

let studentName =
document.getElementById(
"studentName"
);

if(studentName){

studentName.innerHTML =
"👤 " + student;

}

let question =
questions[
Math.floor(
Math.random() *
questions.length
)
];

let questionText =
document.getElementById(
"questionText"
);

if(questionText){

questionText.innerHTML =
question;

}

}

function correctAnswer(){

let damage =
Math.floor(
Math.random()*15
)+10;

monsterHP -= damage;

if(monsterHP < 0){

monsterHP = 0;

}

let hpBar =
document.getElementById(
"monsterHP"
);

if(hpBar){

hpBar.style.width =
monsterHP + "%";

}

let hpText =
document.getElementById(
"hpText"
);

if(hpText){

hpText.innerHTML =
monsterHP + "%";

}

xp += 20;

let xpText =
document.getElementById(
"classXP"
);

if(xpText){

xpText.innerHTML =
xp;

}

let feedback =
document.getElementById(
"feedback"
);

if(feedback){

feedback.innerHTML =
"⚔️ -" + damage + " HP";

}

if(monsterHP <= 0){

let monster =
document.getElementById(
"monster"
);

if(monster){

monster.innerHTML =
"💀";

}

feedback.innerHTML =
"🏆 MONSTER DEFEATED!";

document.getElementById(
"nextLevelBtn"
).style.display =
"inline-block";

}

}

function wrongAnswer(){

let feedback =
document.getElementById(
"feedback"
);

if(feedback){

feedback.innerHTML =
"❌ Wrong Answer";

}

}

function nextLevel(){

window.location.href =
"../part 3/part3.html";

}

function startVoice(){

if(
!("webkitSpeechRecognition" in window)
){

alert(
"Browser tidak mendukung Voice Recognition"
);

return;

}

let recognition =
new webkitSpeechRecognition();

recognition.lang =
"en-US";

recognition.continuous =
false;

recognition.interimResults =
false;

let voiceStatus =
document.getElementById(
"voiceStatus"
);

voiceStatus.innerHTML =
"🎙 Listening...";

recognition.start();

recognition.onresult =
function(event){

let speech =
event.results[0][0].transcript;

document.getElementById(
"speechResult"
).innerHTML =
speech;

voiceStatus.innerHTML =
"✅ Voice Captured";

};

recognition.onerror =
function(){

voiceStatus.innerHTML =
"❌ Error";

};

recognition.onend =
function(){

if(
voiceStatus.innerHTML ===
"🎙 Listening..."
){

voiceStatus.innerHTML =
"⏹ Selesai";

}

};

}

/* ======================
PART 3
====================== */
/* ======================
PART 3 MULTIPLE CHOICE + VOICE
====================== */

let currentQuiz;

const quizQuestions=[

{
type:"choice",
question:"What is your hobby?",
options:[
"Playing football",
"Blue",
"Teacher",
"Rice"
],
answer:"Playing football"
},

{
type:"choice",
question:"What is your favorite food?",
options:[
"Fried Rice",
"Monday",
"School",
"Cat"
],
answer:"Fried Rice"
},

{
type:"choice",
question:"Where do you study?",
options:[
"At school",
"Blue",
"Car",
"Teacher"
],
answer:"At school"
},

{
type:"choice",
question:"What time do you wake up?",
options:[
"At six o'clock",
"Pizza",
"Book",
"Orange"
],
answer:"At six o'clock"
},

{
type:"choice",
question:"Who cooks at home?",
options:[
"My mother",
"My teacher",
"My friend",
"My uncle"
],
answer:"My mother"
},

{
type:"voice",
question:"whats your name.",
answer:"My name is Apis"
},

{
type:"voice",
question:"Say your favorite hobby.",
answer:"I like playing football"
},

{
type:"voice",
question:"Tell us your dream job.",
answer:"I want to be a doctor"
},

{
type:"voice",
question:"Describe your school.",
answer:"My school is very beautiful"
},

{
type:"voice",
question:"Describe your classroom.",
answer:"My classroom is clean"
}

];

function spinQuiz(){

let data=
JSON.parse(
localStorage.getItem("voiceDuelStudents")
)||[];

if(data.length==0){

alert("Tidak ada siswa");

return;

}

let student=
data[
Math.floor(Math.random()*data.length)
];

document.getElementById("studentName").innerHTML=
"👤 "+student;

currentQuiz=
quizQuestions[
Math.floor(Math.random()*quizQuestions.length)
];

document.getElementById("questionText").innerHTML=
currentQuiz.question;

let buttons=[
document.getElementById("option1"),
document.getElementById("option2"),
document.getElementById("option3"),
document.getElementById("option4")
];

if(currentQuiz.type=="choice"){

for(let i=0;i<4;i++){

buttons[i].style.display="block";

buttons[i].innerHTML=
currentQuiz.options[i];

buttons[i].onclick=function(){

checkQuiz(
this.innerHTML
);

};

}

let mic=document.getElementById("micButton");

if(mic){

mic.style.display="none";

}

}else{

for(let i=0;i<4;i++){

buttons[i].style.display="none";

}

let mic=document.getElementById("micButton");

if(mic){

mic.style.display="block";

}

}

}

let selectedAnswer="";

function checkQuiz(answer){

selectedAnswer=answer;

document.getElementById("feedback").innerHTML=
"🎤 Speak your answer...";

startQuizVoice();

}

function startQuizVoice(){

let recognition=new webkitSpeechRecognition();

recognition.lang="en-US";
recognition.continuous=false;
recognition.interimResults=false;

recognition.start();

recognition.onresult=function(event){

let speech=
event.results[0][0]
.transcript
.toLowerCase()
.replace(/[.,!?]/g,"")
.trim();

document.getElementById("speechResult").innerHTML=speech;

let pilih=
selectedAnswer
.toLowerCase()
.replace(/[.,!?]/g,"")
.trim();

let benar=
currentQuiz.answer
.toLowerCase()
.replace(/[.,!?]/g,"")
.trim();

if(
speech==pilih &&
pilih==benar
){

correctAnswer();

document.getElementById("feedback").innerHTML=
"✅ CORRECT";

}else{

wrongAnswer();

document.getElementById("feedback").innerHTML=
"❌ WRONG";

}

setTimeout(function(){

spinQuiz();

},2000);

};

}