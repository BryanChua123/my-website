const questions = [

{
    question: "Which Apple website is legitimate?",

    answers: [
        "https://www.apple.com",
        "https://www.apple-login-security.com"
    ],

    correct:0,

    explanation:" Apple's official website is https://www.apple.com. Fake websites often add words like login, secure or verify."
},

{
    question:"Which DBS website is legitimate?",

    answers:[
        "https://www.dbs-login-security.com",
        "https://www.dbs.com.sg"
    ],

    correct:1,

    explanation:" DBS only uses the official domain dbs.com.sg."
},

{
    question:"Which Singpass website is legitimate?",

    answers:[
        "https://www.singpass.gov.sg",
        "https://www.singpass-login.com"
    ],

    correct:0,

    explanation:" Official Singapore government websites end with .gov.sg."
},

{
    question:"Which Shopee website is legitimate?",

    answers:[
        "https://shopee.sg",
        "https://shopee-discount.net"
    ],

    correct:0,

    explanation:" Shopee Singapore uses shopee.sg."
},

{
    question:"Which government website is official?",

    answers:[
        "https://www.gov-services.com.sg",
        "https://www.gov.sg"
    ],

    correct:1,

    explanation:" The official Singapore Government portal is gov.sg."
},

{
    question:"Which OCBC website is legitimate?",

    answers:[
        "https://www.ocbc.com",
        "https://www.ocbc-secure-login.net"
    ],

    correct:0,

    explanation:" OCBC uses ocbc.com only."
},

{
    question:"Which Amazon website is legitimate?",

    answers:[
        "https://www.amazon.sg",
        "https://www.amazon-order-help.net"
    ],

    correct:0,

    explanation:" Amazon Singapore uses amazon.sg."
},

{
    question:"Which PayNow website is legitimate?",

    answers:[
        "https://paynow-security.com",
        "https://www.paynow.sg"
    ],

    correct:1,

    explanation:" PayNow Singapore uses paynow.sg."
}

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");

const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");

const progressFill = document.getElementById("progressFill");
const questionNumber = document.getElementById("questionNumber");
function loadQuestion() {

    selectedAnswer = null;

    feedback.innerHTML = "";

    submitBtn.style.display = "inline-block";
    nextBtn.style.display = "none";

    const current = questions[currentQuestion];

    question.innerHTML = current.question;

    questionNumber.innerHTML =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    progressFill.style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    answers.innerHTML = "";

    current.answers.forEach((answer, index) => {

        const answerBox = document.createElement("div");

        answerBox.classList.add("answer");

        answerBox.innerHTML = answer;

        answerBox.onclick = function () {

            document.querySelectorAll(".answer").forEach(box => {

                box.classList.remove("selected");

            });

            answerBox.classList.add("selected");

            selectedAnswer = index;

        };

        answers.appendChild(answerBox);

    });

}

submitBtn.addEventListener("click", function () {

    if (selectedAnswer === null) {

        alert("Please select an answer first.");

        return;

    }

    const current = questions[currentQuestion];

    const answerBoxes = document.querySelectorAll(".answer");

    answerBoxes[current.correct].classList.add("correct");

    if (selectedAnswer === current.correct) {

        score++;

        feedback.innerHTML =
            "<h3> Correct!</h3><br>" +
            current.explanation;

    }

    else {

        answerBoxes[selectedAnswer].classList.add("wrong");

        feedback.innerHTML =
            "<h3> Incorrect!</h3><br>" +
            current.explanation;

    }

    submitBtn.style.display = "none";

    nextBtn.style.display = "inline-block";

});
nextBtn.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResults();

    }

});

function showResults() {

    document.querySelector(".game").style.display = "none";

    document.getElementById("resultSection").style.display = "block";

    document.getElementById("finalScore").innerHTML =
        score + " / " + questions.length;

    let message = "";

    if (score === questions.length) {

        message =
        " Excellent! You spotted every scam website correctly. You have a strong understanding of identifying suspicious URLs.";

    }

    else if (score >= 6) {

        message =
        " Great job! You can recognise most scam websites, but always double-check URLs before entering personal information.";

    }

    else if (score >= 4) {

        message =
        " Not bad! Some fake websites can be convincing. Remember to check for extra words, unusual spellings and official domains.";

    }

    else {

        message =
        " Be careful! You may be vulnerable to phishing websites. Always verify website addresses before logging in or making payments.";

    }

    document.getElementById("finalMessage").innerHTML = message;

}
function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    selectedAnswer = null;

    document.querySelector(".game").style.display = "flex";

    document.getElementById("resultSection").style.display = "none";

    loadQuestion();

}

// Start the game automatically
loadQuestion();