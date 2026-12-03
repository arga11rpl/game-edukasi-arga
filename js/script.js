const questions = [
    {
        question: "Kapan Indonesia memproklamasikan kemerdekaan?",
        answers: [
            "17 Agustus 1945",
            "10 November 1945",
            "1 Juni 1945",
            "20 Mei 1908"
        ],
        correct: 0
    },
    {
        question: "Siapa yang membacakan teks proklamasi?",
        answers: [
            "Mohammad Hatta",
            "Soekarno",
            "Ki Hajar Dewantara",
            "Soedirman"
        ],
        correct: 1
    },
    {
        question: "Siapa wakil presiden pertama Indonesia?",
        answers: [
            "Soekarno",
            "Sutan Sjahrir",
            "Mohammad Hatta",
            "Ahmad Soebardjo"
        ],
        correct: 2
    },
    {
        question: "Di mana teks proklamasi dibacakan?",
        answers: [
            "Istana Merdeka",
            "Jalan Pegangsaan Timur No. 56",
            "Gedung Pancasila",
            "Monas"
        ],
        correct: 1
    },
    {
        question: "Apa kepanjangan dari PPKI?",
        answers: [
            "Panitia Persatuan Kemerdekaan Indonesia",
            "Panitia Persiapan Kemerdekaan Indonesia",
            "Persatuan Perjuangan Kemerdekaan Indonesia",
            "Panitia Pembentukan Kerajaan Indonesia"
        ],
        correct: 1
    },
    {
        question: "Kapan Hari Pahlawan diperingati?",
        answers: [
            "17 Agustus",
            "20 Mei",
            "10 November",
            "1 Juni"
        ],
        correct: 2
    },
    {
        question: "Siapa tokoh yang dikenal sebagai Bapak Pendidikan Nasional?",
        answers: [
            "Ki Hajar Dewantara",
            "Mohammad Yamin",
            "Bung Tomo",
            "Soekarno"
        ],
        correct: 0
    },
    {
        question: "Negara mana yang pernah menjajah Indonesia setelah Belanda?",
        answers: [
            "Inggris",
            "Jepang",
            "Portugis",
            "Prancis"
        ],
        correct: 1
    },
    {
        question: "Apa nama organisasi yang dibentuk Jepang untuk membantu persiapan kemerdekaan?",
        answers: [
            "VOC",
            "BPUPKI",
            "ASEAN",
            "PBB"
        ],
        correct: 1
    },
    {
        question: "Siapa yang mengetik naskah proklamasi?",
        answers: [
            "Sayuti Melik",
            "Mohammad Hatta",
            "Soekarno",
            "Sutan Sjahrir"
        ],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

function goHome() {
    showScreen("home");
}

function showInstructions() {
    showScreen("instructions");
}

function startGame() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("score").textContent = score;

    showScreen("game");
    showQuestion();
}

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Soal ${currentQuestion + 1}/${questions.length}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextButton").disabled = true;

    document.getElementById("progressBar").style.width =
        (currentQuestion / questions.length * 100) + "%";

    const answerArea = document.getElementById("answers");

    answerArea.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.onclick = () => checkAnswer(index, button);

        answerArea.appendChild(button);

    });
}

function checkAnswer(index, selectedButton) {

    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (index === q.correct) {

        score += 10;

        selectedButton.classList.add("correct");

        document.getElementById("feedback").textContent =
            "✓ Jawaban Benar! Kamu mendapat 10 poin.";

    } else {

        selectedButton.classList.add("wrong");

        buttons[q.correct].classList.add("correct");

        document.getElementById("feedback").textContent =
            "✗ Jawaban Salah! Jawaban yang benar adalah: " +
            q.answers[q.correct];

    }

    document.getElementById("score").textContent = score;

    document.getElementById("nextButton").disabled = false;
}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }
}

function showResult() {

    showScreen("result");

    document.getElementById("progressBar").style.width = "100%";

    document.getElementById("finalScore").textContent =
        score + " / 100";

    let message = "";

    if (score >= 80) {
        message = "Luar biasa! Pengetahuan sejarahmu hebat! 🏆";
    } else if (score >= 60) {
        message = "Bagus! Terus tingkatkan pengetahuanmu!";
    } else if (score >= 40) {
        message = "Cukup baik! Ayo belajar sejarah lagi!";
    } else {
        message = "Jangan menyerah! Coba belajar dan main kembali!";
    }

    document.getElementById("message").textContent = message;
}