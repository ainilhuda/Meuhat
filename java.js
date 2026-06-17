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
if(window.location.pathname.includes("part2.html")){
    // semua kode Part 2
}
/* ======================
PART 2
====================== */

let monsterHPPart2 = 100;
let xpPart2 = 0;

function spinWheel(){

let data =
JSON.parse(localStorage.getItem("voiceDuelStudents")) || [];

if(data.length==0){
alert("Tidak ada siswa!");
return;
}

let student =
data[Math.floor(Math.random()*data.length)];

document.getElementById("studentName").innerHTML =
"👤 " + student;

}

function correctAnswerPart2(){

    const audio =
    document.getElementById("correctSound");
    
    audio.currentTime = 0;
    audio.play();
    
    monsterHPPart2 -= 50;

    if(monsterHPPart2<0){
    monsterHPPart2=0;
    }
    
    document.getElementById("monsterHP").style.width =
    monsterHPPart2+"%";
    
    document.getElementById("hpText").innerHTML =
    monsterHPPart2+"%";
    
    xpPart2+=100;
    
    document.getElementById("classXP").innerHTML =
    xpPart2;
    
    if(monsterHPPart2==0){
    
    document.getElementById("feedback").innerHTML =
    "🏆 MONSTER DEFEATED!";
    
    document.getElementById("nextLevelBtn").style.display =
    "inline-block";
    
    }
    
    }

    function wrongAnswerPart2(){

        const audio =
        document.getElementById("wrongSound");
        
        audio.currentTime=0;
        audio.play();
        
        document.getElementById("feedback").innerHTML =
        "💙 GOOD EFFORT!";
        
        }

        function nextLevelPart3(){

            window.location.href =
            "../part 3/part3.html";
            
            }

if(window.location.pathname.includes("part3.html")){
    // semua kode Part 3
}
/* ======================
PART 3 
====================== */


let currentQuiz;



    function correctAnswerPart3(){

        document.getElementById("feedback").innerHTML =
        "🎉 Great Job!";
    
        let audio =
        document.getElementById("correctSound");
    
        audio.currentTime = 0;
        audio.play();
    
        audio.onended = function(){
    
            window.location.href =
            "../part 4/part4.html";
    
        };
    
    }
    
    function wrongAnswerPart3(){
    
        document.getElementById("feedback").innerHTML =
        "💪 Nice Try!";
    
        let audio =
        document.getElementById("wrongSound");
    
        audio.currentTime = 0;
        audio.play();
    
    }
    
if(window.location.pathname.includes("part4.html")){
    // semua kode Part 4
}

/* ======================
PART 4
====================== */

let monsterHPPart4 = 100;
let xpPart4 = 0;

function spinWheelPart4(){

let data =
JSON.parse(localStorage.getItem("voiceDuelStudents")) || [];

if(data.length==0){
alert("Tidak ada siswa!");
return;
}

let student =
data[Math.floor(Math.random()*data.length)];

document.getElementById("studentName").innerHTML =
"👤 " + student;

}

function correctAnswerPart4(){

    const audio =
    document.getElementById("correctSound");
    
    audio.currentTime = 0;
    audio.play();
    
    monsterHPPart4 -= 50;
    
    if(monsterHPPart4<0){
    monsterHPPart4=0;
    }
    
    document.getElementById("monsterHP").style.width =
    monsterHPPart4+"%";
    
    document.getElementById("hpText").innerHTML =
    monsterHPPart4+"%";
    
    xpPart4+=100;
    
    document.getElementById("classXP").innerHTML =
    xpPart4;
    
    if(monsterHPPart4==0){
    
    document.getElementById("feedback").innerHTML =
    "🏆 MONSTER DEFEATED!";
    
    document.getElementById("nextLevelBtn").style.display =
    "inline-block";
    
    }
    
    }

    function wrongAnswerPart4(){

        const audio =
        document.getElementById("wrongSound");
        
        audio.currentTime=0;
        audio.play();
        
        document.getElementById("feedback").innerHTML =
        "💙 GOOD EFFORT!";
        
        }

        function nextLevelPart5(){

            window.location.href =
            "../part 5/part5.html";
            
            }
        
    //part5///////////
    /////////////////
    ////////PART5///////////

    let currentQuizpart5;

function correctAnswerPart5(){

    document.getElementById("feedback").innerHTML =
    "🎉 Great Job!";

    let audio =
    document.getElementById("correctSound");

    audio.currentTime = 0;
    audio.play();

    audio.onended = function(){

        window.location.href =
        "../part 6/part6.html";

    };

}


function wrongAnswerPart5(){

    document.getElementById("feedback").innerHTML =
    "💪 Nice Try!";

    let audio =
    document.getElementById("wrongSound");

    audio.currentTime = 0;
    audio.play();

}

/* ======================
PART 6
====================== */

let monsterHPPart6 = 100;
let xpPart6 = 0;

function spinWheelPart6(){

let data =
JSON.parse(localStorage.getItem("voiceDuelStudents")) || [];

if(data.length==0){
alert("Tidak ada siswa!");
return;
}

let student =
data[Math.floor(Math.random()*data.length)];

document.getElementById("studentName").innerHTML =
"👤 " + student;

}

function correctAnswerPart6(){

    const audio =
    document.getElementById("correctSound");
    
    audio.currentTime = 0;
    audio.play();
    
    monsterHPPart6 -= 50;
    
    if(monsterHPPart6<0){
    monsterHPPart6=0;
    }
    
    document.getElementById("monsterHP").style.width =
    monsterHPPart6+"%";
    
    document.getElementById("hpText").innerHTML =
    monsterHPPart6+"%";
    
    xpPart6+=100;
    
    document.getElementById("classXP").innerHTML =
    xpPart6;
    
    if(monsterHPPart6==0){
    
    document.getElementById("feedback").innerHTML =
    "🏆 MONSTER DEFEATED!";
    
    document.getElementById("nextLevelBtn").style.display =
    "inline-block";
    
    }
    
    }

    function wrongAnswerPart6(){

        const audio =
        document.getElementById("wrongSound");
        
        audio.currentTime=0;
        audio.play();
        
        document.getElementById("feedback").innerHTML =
        "💙 GOOD EFFORT!";
        
        }

        function nextLevelPart7(){

            window.location.href =
            "../part 7/part7.html";
            
            }


    //part7///////////
    /////////////////
    ////////PART7///////////

    let currentQuizpart7;

function correctAnswerPart7(){

    document.getElementById("feedback").innerHTML =
    "🎉 Great Job!";

    let audio =
    document.getElementById("correctSound");

    audio.currentTime = 0;
    audio.play();

    audio.onended = function(){

        window.location.href =
        "../part 8/part8.html";

    };

}


function wrongAnswerPart7(){

    document.getElementById("feedback").innerHTML =
    "💪 Nice Try!";

    let audio =
    document.getElementById("wrongSound");

    audio.currentTime = 0;
    audio.play();

}

/* ======================
PART 8
====================== */

let monsterHPPart8 = 100;
let xpPart8 = 0;

function spinWheelPart8(){

let data =
JSON.parse(localStorage.getItem("voiceDuelStudents")) || [];

if(data.length==0){
alert("Tidak ada siswa!");
return;
}

let student =
data[Math.floor(Math.random()*data.length)];

document.getElementById("studentName").innerHTML =
"👤 " + student;

}

function correctAnswerPart8(){

    const audio =
    document.getElementById("correctSound");
    
    audio.currentTime = 0;
    audio.play();
    
    monsterHPPart8 -= 50;

    if(monsterHPPart8<0){
    monsterHPPart8=0;
    }
    
    document.getElementById("monsterHP").style.width =
    monsterHPPart8+"%";
    
    document.getElementById("hpText").innerHTML =
    monsterHPPart8+"%";
    
    xpPart8+=100;
    
    document.getElementById("classXP").innerHTML =
    xpPart8;
    
    if(monsterHPPart8==0){
    
    document.getElementById("feedback").innerHTML =
    "🏆 MONSTER DEFEATED!";
    
    document.getElementById("nextLevelBtn").style.display =
    "inline-block";
    
    }
    
    }

    function wrongAnswerPart8(){

        const audio =
        document.getElementById("wrongSound");
        
        audio.currentTime=0;
        audio.play();
        
        document.getElementById("feedback").innerHTML =
        "💙 GOOD EFFORT!";
        
        }

        function nextLevelPart9(){

            window.location.href =
            "../part 9/part9.html";
            
            }

    //part9///////////
    /////////////////
    ////////PART9///////////

    let currentQuizpart9;

function correctAnswerPart9(){

    document.getElementById("feedback").innerHTML =
    "🎉 Great Job!";

    let audio =
    document.getElementById("correctSound");

    audio.currentTime = 0;
    audio.play();

    audio.onended = function(){

        window.location.href =
        "../part 10/part10.html";

    };

}


function wrongAnswerPart9(){

    document.getElementById("feedback").innerHTML =
    "💪 Nice Try!";

    let audio =
    document.getElementById("wrongSound");

    audio.currentTime = 0;
    audio.play();

}


/* ======================
PART 10
====================== */

let monsterHPPart10 = 100;
let xpPart10 = 0;

function spinWhee(){

let data =
JSON.parse(localStorage.getItem("voiceDuelStudents")) || [];

if(data.length==0){
alert("Tidak ada siswa!");
return;
}

let student =
data[Math.floor(Math.random()*data.length)];

document.getElementById("studentName").innerHTML =
"👤 " + student;

}

function correctAnswerPart10(){

    const audio =
    document.getElementById("correctSound");
    
    audio.currentTime = 0;
    audio.play();
    
    monsterHPPart10 -= 50;

    if(monsterHPPart10<0){
    monsterHPPart10=0;
    }
    
    document.getElementById("monsterHP").style.width =
    monsterHPPart10+"%";
    
    document.getElementById("hpText").innerHTML =
    monsterHPPart10+"%";
    
    xpPart10+=100;
    
    document.getElementById("classXP").innerHTML =
    xpPart10;
    
    if(monsterHPPart10==0){
    
    document.getElementById("feedback").innerHTML =
    "🏆 MONSTER DEFEATED!";
    
    document.getElementById("nextLevelBtn").style.display =
    "inline-block";
    
    }
    
    }

    function wrongAnswerPart10(){

        const audio =
        document.getElementById("wrongSound");
        
        audio.currentTime=0;
        audio.play();
        
        document.getElementById("feedback").innerHTML =
        "💙 GOOD EFFORT!";
        
        }

        function nextLevelPart11(){

            window.location.href =
            "../part 11/paart11.html";
            
            }
        
    //part11///////////
    /////////////////
    ////////PART11///////////

    let currentQuizpart11;

function correctAnswerPart11(){

    document.getElementById("feedback").innerHTML =
    "🎉 Great Job!";

    let audio =
    document.getElementById("correctSound");

    audio.currentTime = 0;
    audio.play();

    audio.onended = function(){

        window.location.href =
        "../part 12/part12.html";

    };

}


function wrongAnswerPart11(){

    document.getElementById("feedback").innerHTML =
    "💪 Nice Try!";

    let audio =
    document.getElementById("wrongSound");

    audio.currentTime = 0;
    audio.play();

}

/* ======================
PART 12
====================== */

let monsterHPPart12 = 100;
let xpPart12 = 0;

function spinWheelPart12(){

let data =
JSON.parse(localStorage.getItem("voiceDuelStudents")) || [];

if(data.length==0){
alert("Tidak ada siswa!");
return;
}

let student =
data[Math.floor(Math.random()*data.length)];

document.getElementById("studentName").innerHTML =
"👤 " + student;

}

function correctAnswerPart12(){

    const audio =
    document.getElementById("correctSound");
    
    audio.currentTime = 0;
    audio.play();
    
    monsterHPPart12 -= 50;

    if(monsterHPPart12<0){
    monsterHPPart12=0;
    }
    
    document.getElementById("monsterHP").style.width =
    monsterHPPart12+"%";
    
    document.getElementById("hpText").innerHTML =
    monsterHPPart12+"%";
    
    xpPart12+=100;
    
    document.getElementById("classXP").innerHTML =
    xpPart12;
    
    if(monsterHPPart12==0){
    
    document.getElementById("feedback").innerHTML =
    "🏆 MONSTER DEFEATED!";
    
    document.getElementById("nextLevelBtn").style.display =
    "inline-block";
    
    }
    
    }

    function wrongAnswerPart12(){

        const audio =
        document.getElementById("wrongSound");
        
        audio.currentTime=0;
        audio.play();
        
        document.getElementById("feedback").innerHTML =
        "💙 GOOD EFFORT!";
        
        }

        function nextLevelPart13(){

            window.location.href =
            "../part 13/part13.html";
            
            }

    
//part11///////////
    /////////////////
    ////////PART11///////////

    let currentQuizpart13;

function correctAnswerPart13(){

    document.getElementById("feedback").innerHTML =
    "🎉 Great Job!";

    let audio =
    document.getElementById("correctSound");

    audio.currentTime = 0;
    audio.play();

    audio.onended = function(){

        window.location.href =
        "../part 14/part14.html";

    };

}


function wrongAnswerPart13(){

    document.getElementById("feedback").innerHTML =
    "💪 Nice Try!";

    let audio =
    document.getElementById("wrongSound");

    audio.currentTime = 0;
    audio.play();

}

function finishGame(){

    window.location.href =
    "../part 14/finish.html";
    
    }