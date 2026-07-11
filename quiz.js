function checkQuiz() {

    let score = 0;

    // Question 1
    if (document.querySelector('input[name="q1"]:checked')) {
        score += Number(document.querySelector('input[name="q1"]:checked').value);
    }

    // Question 2
    if (document.querySelector('input[name="q2"]:checked')) {
        score += Number(document.querySelector('input[name="q2"]:checked').value);
    }

    // Question 3
    if (document.querySelector('input[name="q3"]:checked')) {
        score += Number(document.querySelector('input[name="q3"]:checked').value);
    }

    // Question 4
    if (document.querySelector('input[name="q4"]:checked')) {
        score += Number(document.querySelector('input[name="q4"]:checked').value);
    }

    // Question 5
    if (document.querySelector('input[name="q5"]:checked')) {
        score += Number(document.querySelector('input[name="q5"]:checked').value);
    }

    // Question 6
    if (document.querySelector('input[name="q6"]:checked')) {
        score += Number(document.querySelector('input[name="q6"]:checked').value);
    }

    // Question 7
    if (document.querySelector('input[name="q7"]:checked')) {
        score += Number(document.querySelector('input[name="q7"]:checked').value);
    }

    let feedback = "";

    if (score === 7) {

        feedback =
        "🎉 Excellent! You have an excellent understanding of online scams and how to stay safe.";

    }
    else if (score >= 5) {

        feedback =
        "✅ Good job! You have a good understanding, but reviewing the Scam Awareness Guide will help you improve even more.";

    }
    else if (score >= 3) {

        feedback =
        "⚠ Fair attempt. Consider reading the Scam Awareness Guide before trying again.";

    }
    else {

        feedback =
        "❌ You may be vulnerable to online scams. Please read the Scam Awareness Guide before attempting the quiz again.";

    }

    document.getElementById("result").style.display = "block";

    document.getElementById("score").innerHTML =
        "Your Score: " + score + " / 7";

    document.getElementById("feedback").innerHTML =
        feedback;

    window.scrollTo({

        top: document.body.scrollHeight,

        behavior: "smooth"

    });

}