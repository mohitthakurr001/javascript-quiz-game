
// JavaScript Quiz Game

// Array of quiz questions and answers

const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which language makes web pages interactive?",
        answer: "javascript"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "Which keyword is used to declare a variable that cannot be reassigned?",
        answer: "const"
    }
];

// Function to run the quiz

function runQuiz() {

    let score = 0;

    // Loop through all questions

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        // Convert answer to lowercase and remove extra spaces

        userAnswer = userAnswer.toLowerCase().trim();

        // Check the answer

        if (userAnswer === quizQuestions[i].answer) {

            alert("Correct Answer!");
            score++;

        } else {

            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);

        }
    }

    // Display final score

    alert("Quiz Completed!\nYour Score: " + score + " out of " + quizQuestions.length);
}

// Start the quiz

runQuiz();
