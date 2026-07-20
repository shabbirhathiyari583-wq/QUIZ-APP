let quizData = [
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        answer: "Netscape"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "Which method is used to print output in the browser console?",
        options: ["console.log()", "print()", "document.write()", "alert()"],
        answer: "console.log()"
    },
    {
        question: "Which operator is used for strict equality comparison?",
        options: ["==", "===", "=", "!="],
        answer: "==="
    },
    {
        question: "Which function is used to display an alert box?",
        options: ["prompt()", "confirm()", "alert()", "console.log()"],
        answer: "alert()"
    },
    {
        question: "Which method is used to add an element at the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    },
    {
        question: "Which keyword is used to define a function?",
        options: ["func", "function", "method", "define"],
        answer: "function"
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Model",
            "Document Oriented Model",
            "Desktop Object Model"
        ],
        answer: "Document Object Model"
    },
    {
        question: "Which method selects an HTML element by its ID?",
        options: [
            "getElementById()",
            "querySelector()",
            "getElementsByClassName()",
            "querySelectorAll()"
        ],
        answer: "getElementById()"
    },
    {
        question: "Which loop executes at least once?",
        options: ["for", "while", "do...while", "forEach"],
        answer: "do...while"
    }
];  

let index = 0;
let id = null;          
let timeoutId = null; 
let timeupquestion = [];
let nextquestion = [];
let userAnswers = new Array(quizData.length).fill(null);
let score = 0;
let flag = 0;

function getdata(index) {
    clearInterval(id);
    clearTimeout(timeoutId);

    document.querySelectorAll('.timer > span')[0].innerText = "01";
    document.querySelectorAll('.timer > span')[1].innerText = "00";

    if (index === quizData.length - 1) {
        document.querySelector('.next').style.display = 'none';
        document.querySelector('.submit').style.display = 'block';
        document.querySelector('.submit').classList.remove('no-cursor');
    } else {
        document.querySelector('.next').style.display = 'block';
        document.querySelector('.next').disabled = false;
        document.querySelector('.next').classList.remove('no-cursor');
        document.querySelector('.submit').style.display = 'none';
    }

    if (index === 0) {
        document.querySelector('.prev').disabled = true;
        document.querySelector('.prev').classList.add('no-cursor');
    } else {
        document.querySelector('.prev').disabled = false;
        document.querySelector('.prev').classList.remove('no-cursor');
    }

    document.getElementById('question').innerText = `${index + 1}. ${quizData[index].question}`;
    
    document.querySelector('.options').innerHTML = `
        <label class="option option1"><input type="radio" name="answer" value="${quizData[index].options[0]}" id="id1" ${userAnswers[index] === quizData[index].options[0] ? 'checked' : ''}><label for="id1">${quizData[index].options[0]}</label></label>
        <label class="option option2"><input type="radio" name="answer" value="${quizData[index].options[1]}" id="id2" ${userAnswers[index] === quizData[index].options[1] ? 'checked' : ''}><label for="id2">${quizData[index].options[1]}</label></label>
        <label class="option option3"><input type="radio" name="answer" value="${quizData[index].options[2]}" id="id3" ${userAnswers[index] === quizData[index].options[2] ? 'checked' : ''}><label for="id3">${quizData[index].options[2]}</label></label>
        <label class="option option4"><input type="radio" name="answer" value="${quizData[index].options[3]}" id="id4" ${userAnswers[index] === quizData[index].options[3] ? 'checked' : ''}><label for="id4">${quizData[index].options[3]}</label></label>
    `;

    setTimeout(() => {
    document.querySelectorAll('.timer span')[0].innerText = "00";
    document.querySelectorAll('.timer span')[1].innerText = "59";
}, 1000);

timeoutId = setTimeout(() => {
    id = setInterval(() => {
            let currentSeconds = parseInt(document.querySelectorAll('.timer span')[1].innerText);

            if (currentSeconds <= 0) {
                clearInterval(id);
                timeupquestion.push(index);
                
                if (index == quizData.length - 1) {
                    calculateAndShowResult();
                } else {
                    saveAnswer();
                    index++;
                    getdata(index);
                }
                
                return;
            }
            document.querySelectorAll('.timer span')[1].innerText = currentSeconds - 1;
        }, 1000);
    }, 1000);
}

function saveAnswer() {
    let selectedOption = document.querySelector('input[name="answer"]:checked');
    if (selectedOption) {
        userAnswers[index] = selectedOption.value;
    }
}

function calculateAndShowResult() {

    clearInterval(id);
    clearTimeout(timeoutId);

    saveAnswer();

    let attempted = 0;
    let totalQuestions = quizData.length;

    for(let i=0;i<totalQuestions;i++){

        if(userAnswers[i]!=null){

            attempted++;

            if(userAnswers[i]==quizData[i].answer){

                score++;
            }

        }

    }

    let wrongAnswers = attempted-score;
    let pct=((score/totalQuestions)*100).toFixed(0);

    document.querySelector(".Quizform").style.display="none";
    document.querySelector(".timer").style.display = "none";
    document.querySelector(".main").style.display = "none";
    document.querySelector(".Quizresult").style.display="block";

    document.getElementById("correctAnswer").innerText=score;
    document.getElementById("wrongAnswer").innerText=wrongAnswers;
    document.getElementById("score").innerText=`${score}/${totalQuestions}`;
    document.getElementById("percentage").innerText=`${pct}%`;
    document.getElementById("status").innerText=score>=4?"Pass":"Fail";
}

document.querySelector('.next').onclick = function (e) {
    e.preventDefault();
    saveAnswer(); 
    nextquestion.push(index);
    if (index < quizData.length - 1) {
        index++;
        getdata(index);
    }
}

document.querySelector('.prev').onclick = function (e) {
    e.preventDefault();
    saveAnswer(); 
    if (index > 0) {
        index--;
        getdata(index);
    }
}

document.querySelector('.submit').onclick = function (e) {
    e.preventDefault();
    saveAnswer();
    calculateAndShowResult();
}

getdata(index);