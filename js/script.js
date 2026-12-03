const questions = [
["Kapan Indonesia merdeka?",["17 Agustus 1945","10 November 1945","1 Juni 1945","20 Mei 1908"],0],
["Siapa presiden pertama Indonesia?",["Hatta","Soekarno","Soeharto","Habibie"],1],
["Siapa wakil presiden pertama?",["Mohammad Hatta","Soedirman","Sjahrir","Ahmad Soebardjo"],0],
["Di mana proklamasi dibacakan?",["Istana Merdeka","Pegangsaan Timur No. 56","Monas","Gedung Pancasila"],1],
["Siapa yang mengetik teks proklamasi?",["Soekarno","Hatta","Sayuti Melik","Sukarni"],2],
["Siapa yang menjahit bendera Merah Putih?",["Kartini","Fatmawati","Dewi Sartika","Cut Nyak Dien"],1],
["Apa kepanjangan PPKI?",["Panitia Persiapan Kemerdekaan Indonesia","Persatuan Pemuda Indonesia","Panitia Perjuangan Indonesia","Persatuan Kemerdekaan Indonesia"],0],
["Apa kepanjangan BPUPKI?",["Badan Persatuan Indonesia","Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia","Badan Perjuangan Indonesia","Badan Pembentukan Pemerintah"],1],
["Siapa ketua BPUPKI?",["Soekarno","Hatta","Radjiman Wedyodiningrat","Ahmad Soebardjo"],2],
["Siapa ketua PPKI?",["Soekarno","Hatta","Sjahrir","Soepomo"],0],
["Kapan BPUPKI dibentuk?",["1 Maret 1945","29 April 1945","17 Agustus 1945","7 Agustus 1945"],1],
["Kapan PPKI dibentuk?",["7 Agustus 1945","1 Juni 1945","10 November 1945","29 April 1945"],0],
["Kapan Sumpah Pemuda?",["20 Mei 1908","28 Oktober 1928","10 November 1945","17 Agustus 1945"],1],
["Kapan Hari Pahlawan?",["10 November","1 Juni","2 Mei","28 Oktober"],0],
["Kapan Budi Utomo didirikan?",["20 Mei 1908","28 Oktober 1928","17 Agustus 1945","10 November 1945"],0],
["Siapa pendiri Taman Siswa?",["Ki Hajar Dewantara","Soekarno","Hatta","W.R. Supratman"],0],
["Siapa pencipta lagu Indonesia Raya?",["Ismail Marzuki","W.R. Supratman","Ibu Sud","C. Simanjuntak"],1],
["Apa lagu kebangsaan Indonesia?",["Garuda Pancasila","Indonesia Raya","Bagimu Negeri","Tanah Airku"],1],
["Apa lambang negara Indonesia?",["Harimau","Garuda Pancasila","Rajawali","Merpati"],1],
["Siapa Bapak Proklamator Indonesia?",["Soekarno dan Hatta","Soekarno dan Soeharto","Hatta dan Sjahrir","Soepomo dan Yamin"],0],
["Apa tujuan Rengasdengklok?",["Menyerahkan Indonesia","Mendesak proklamasi segera dilakukan","Membentuk VOC","Memindahkan ibu kota"],1],
["Kapan Rengasdengklok terjadi?",["16 Agustus 1945","17 Agustus 1945","18 Agustus 1945","10 November 1945"],0],
["Siapa pengusul nama Pancasila?",["Soekarno","Hatta","Soepomo","Sjahrir"],0],
["Kapan Hari Lahir Pancasila?",["17 Agustus","1 Juni","28 Oktober","10 November"],1],
["Berapa jumlah sila Pancasila?",["3","4","5","6"],2],
["Apa bunyi sila pertama?",["Persatuan Indonesia","Ketuhanan Yang Maha Esa","Keadilan Sosial","Kemanusiaan yang Adil dan Beradab"],1],
["Apa dasar negara Indonesia?",["UUDS","Pancasila","Dekrit Presiden","Proklamasi"],1],
["Kapan UUD 1945 disahkan?",["17 Agustus","18 Agustus","19 Agustus","20 Agustus"],1],
["Berapa jumlah provinsi awal Indonesia?",["8","10","15","27"],0],
["Siapa presiden kedua Indonesia?",["Habibie","Gus Dur","Soeharto","Megawati"],2],
["Siapa presiden ketiga Indonesia?",["Habibie","Soeharto","SBY","Jokowi"],0],
["Siapa presiden keempat Indonesia?",["Megawati","Abdurrahman Wahid","Habibie","Soeharto"],1],
["Siapa presiden kelima Indonesia?",["Megawati","SBY","Habibie","Jokowi"],0],
["Apa nama kabinet pertama Indonesia?",["Kabinet Presidensial","Kabinet Reformasi","Kabinet Pembangunan","Kabinet Gotong Royong"],0],
["Siapa perdana menteri pertama Indonesia?",["Sutan Sjahrir","Soekarno","Hatta","Amir Sjarifuddin"],0],
["Negara yang menduduki Indonesia tahun 1942?",["Inggris","Jepang","Portugis","Prancis"],1],
["Apa nama kerja paksa zaman Jepang?",["Romusha","Rodi","Tanam Paksa","Cultuurstelsel"],0],
["Apa organisasi militer bentukan Jepang?",["PETA","VOC","ASEAN","Budi Utomo"],0],
["Apa kepanjangan PETA?",["Pembela Tanah Air","Persatuan Tentara Asia","Pasukan Tentara Angkatan","Perjuangan Tanah Air"],0],
["Siapa pemimpin perlawanan PETA di Blitar?",["Supriyadi","Soekarno","Hatta","Soedirman"],0],
["Organisasi apa yang membantu persiapan kemerdekaan?",["BPUPKI","VOC","Budi Utomo","Indische Partij"],0],
["Siapa tokoh emansipasi wanita?",["Cut Nyak Dien","R.A. Kartini","Fatmawati","Martha Christina Tiahahu"],1],
["Kapan Hari Kartini?",["21 April","2 Mei","1 Juni","17 Agustus"],0],
["Siapa pendiri PNI?",["Soekarno","Hatta","Sjahrir","Tan Malaka"],0],
["Apa kepanjangan VOC?",["Vereenigde Oostindische Compagnie","Volksraad Organisatie Company","Vereniging Orang Cerdas","Voorbereiding Oost Compagnie"],0],
["Bangsa Eropa pertama yang datang ke Maluku?",["Portugis","Belanda","Inggris","Prancis"],0],
["Siapa pendiri Batavia?",["J.P. Coen","Daendels","Raffles","Van den Bosch"],0],
["Siapa pencetus tanam paksa?",["Van den Bosch","Raffles","Daendels","Pieter Both"],0],
["Apa nama sistem tanam paksa?",["Cultuurstelsel","Romusha","Politik Etis","Kerja Rodi"],0],
["Siapa pahlawan yang dijuluki Ayam Jantan dari Timur?",["Sultan Hasanuddin","Pattimura","Diponegoro","Imam Bonjol"],0],
["Siapa nama asli Pattimura?",["Thomas Matulessy","Sisingamangaraja","Teuku Umar","Antasari"],0],
["Perang Diponegoro berlangsung kapan?",["1825–1830","1908–1912","1945–1949","1873–1904"],0],
["Siapa pemimpin Perang Padri?",["Tuanku Imam Bonjol","Diponegoro","Hasanuddin","Pattimura"],0],
["Siapa pahlawan perempuan dari Aceh?",["Cut Nyak Dien","Kartini","Dewi Sartika","Fatmawati"],0],
["Siapa pahlawan dari Kalimantan Selatan?",["Pangeran Antasari","Hasanuddin","Pattimura","Imam Bonjol"],0],
["Siapa pemimpin Perang Batak?",["Sisingamangaraja XII","Diponegoro","Pattimura","Teuku Umar"],0],
["Apa nama pertempuran besar di Surabaya?",["Pertempuran 10 November","Ambarawa","Medan Area","Diponegoro"],0],
["Siapa tokoh terkenal dalam Pertempuran Surabaya?",["Bung Tomo","Ki Hajar Dewantara","Kartini","Mohammad Yamin"],0],
["Kapan Bandung Lautan Api terjadi?",["23 Maret 1946","10 November 1945","17 Agustus 1945","1 Juni 1945"],0],
["Mengapa Bandung dibumihanguskan?",["Agar tidak dimanfaatkan Sekutu","Membangun pelabuhan","Menyambut Jepang","Memindahkan ibu kota"],0],
["Kapan Pertempuran Ambarawa berlangsung?",["1945","1908","1928","1949"],0],
["Siapa pemimpin pasukan Indonesia di Ambarawa?",["Jenderal Soedirman","Soekarno","Hatta","Ahmad Yani"],0],
["Apa nama perjanjian Indonesia-Belanda tahun 1946?",["Linggarjati","Renville","Roem-Royen","KMB"],0],
["Di kapal apa Perjanjian Renville dilaksanakan?",["USS Renville","USS Missouri","Victoria","De Zeven Provinciën"],0],
["Apa kepanjangan KMB?",["Konferensi Meja Bundar","Konferensi Masyarakat Bangsa","Komite Meja Bersama","Konferensi Merdeka Bersatu"],0],
["Di kota mana KMB berlangsung?",["Den Haag","Jakarta","Bandung","Yogyakarta"],0],
["Kapan Belanda mengakui kedaulatan Indonesia?",["27 Desember 1949","17 Agustus 1945","10 November 1945","1 Juni 1945"],0],
["Apa bentuk negara Indonesia setelah KMB?",["RIS","NKRI","Kerajaan Indonesia","Republik Federal Belanda"],0],
["Kapan Indonesia kembali menjadi NKRI?",["17 Agustus 1950","27 Desember 1949","18 Agustus 1945","1 Juni 1945"],0],
["Siapa presiden Republik Indonesia Serikat?",["Soekarno","Hatta","Soeharto","Sjahrir"],0],
["Apa nama perjuangan pengembalian Irian Barat?",["Pembebasan Irian Barat","Bandung Lautan Api","Rengasdengklok","Reformasi"],0],
["Siapa pemimpin Trikora?",["Soekarno","Soeharto","Hatta","Bung Tomo"],0],
["Apa kepanjangan Trikora?",["Tri Komando Rakyat","Tiga Kekuatan Rakyat","Tentara Komando Rakyat","Tugas Kemerdekaan Rakyat"],0],
["Kapan peristiwa G30S terjadi?",["30 September 1965","17 Agustus 1945","10 November 1945","1 Juni 1945"],0],
["Apa kepanjangan G30S?",["Gerakan 30 September","Gerakan 30 Seluruh","Gabungan 30 September","Gerakan Tiga Serangkai"],0],
["Kapan Reformasi Indonesia dimulai?",["1998","1945","1965","2004"],0],
["Apa tuntutan utama gerakan Reformasi?",["Pemberantasan KKN","Menghidupkan VOC","Menghapus kemerdekaan","Mengembalikan penjajahan"],0],
["Apa kepanjangan KKN?",["Korupsi, Kolusi, dan Nepotisme","Komite Kedaulatan Nasional","Kesatuan Kemerdekaan Negara","Komunikasi Kebangsaan Nasional"],0],
["Siapa presiden yang menggantikan Soeharto?",["B.J. Habibie","Gus Dur","Megawati","SBY"],0],
["Kapan pemilu pertama Indonesia?",["1955","1945","1971","1998"],0],
["Apa lembaga perwakilan rakyat Indonesia?",["DPR","VOC","BPUPKI","PETA"],0],
["Apa kepanjangan NKRI?",["Negara Kesatuan Republik Indonesia","Negara Kerajaan Republik Indonesia","Nasional Kesatuan Rakyat Indonesia","Negara Kedaulatan Rakyat Indonesia"],0],
["Apa semboyan bangsa Indonesia?",["Bhinneka Tunggal Ika","Tut Wuri Handayani","Ing Ngarsa Sung Tuladha","Merdeka Belajar"],0],
["Apa arti Bhinneka Tunggal Ika?",["Berbeda-beda tetapi tetap satu","Bersatu kita teguh","Merdeka atau mati","Satu bangsa satu bahasa"],0],
["Siapa Bapak Koperasi Indonesia?",["Mohammad Hatta","Soekarno","Soeharto","Ki Hajar Dewantara"],0],
["Siapa Bapak Pramuka Indonesia?",["Sri Sultan Hamengkubuwono IX","Soekarno","Hatta","Soedirman"],0],
["Apa organisasi regional Asia Tenggara?",["ASEAN","PBB","OPEC","APEC"],0],
["Kapan ASEAN didirikan?",["8 Agustus 1967","17 Agustus 1945","1 Juni 1945","10 November 1945"],0],
["Di kota mana Deklarasi ASEAN ditandatangani?",["Bangkok","Jakarta","Manila","Kuala Lumpur"],0],
["Apa nama peristiwa pembacaan teks kemerdekaan?",["Proklamasi Kemerdekaan","Sumpah Pemuda","Rengasdengklok","KMB"],0],
["Siapa Panglima Besar TNI pertama?",["Jenderal Soedirman","Soekarno","Hatta","Bung Tomo"],0],
["Apa nama mata uang yang diterbitkan pada awal kemerdekaan?",["ORI","Gulden","Ringgit","Yen"],0],
["Apa kepanjangan ORI?",["Oeang Republik Indonesia","Organisasi Rakyat Indonesia","Otoritas Republik Indonesia","Organisasi Republik Internasional"],0],
["Apa badan keamanan setelah kemerdekaan sebelum TNI terbentuk?",["BKR","VOC","PETA","KNIL"],0],
["Apa kepanjangan BKR?",["Badan Keamanan Rakyat","Badan Kemerdekaan Republik","Barisan Kesatuan Rakyat","Badan Kedaulatan Rakyat"],0],
["Kapan TKR dibentuk?",["5 Oktober 1945","17 Agustus 1945","10 November 1945","18 Agustus 1945"],0],
["Apa nama agresi militer Belanda yang pertama?",["Agresi Militer Belanda I","Perang Diponegoro","Perang Padri","Bandung Lautan Api"],0],
["Kapan Agresi Militer Belanda II terjadi?",["1948","1945","1950","1965"],0],
["Di mana ibu kota sementara RI saat Yogyakarta diduduki Belanda?",["Bukittinggi","Surabaya","Bandung","Semarang"],0],
["Apa tujuan perjuangan bangsa Indonesia setelah proklamasi?",["Mempertahankan kemerdekaan","Menguasai negara lain","Mendirikan VOC","Mengembalikan penjajahan"],0]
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

    document.getElementById("question").textContent = q[0];
    document.getElementById("feedback").textContent = "";
    document.getElementById("nextButton").disabled = true;

    document.getElementById("progressBar").style.width =
        (currentQuestion / questions.length * 100) + "%";

    const answerArea = document.getElementById("answers");
    answerArea.innerHTML = "";

    q[1].forEach((answer, index) => {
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

    buttons.forEach(button => button.disabled = true);

    if (index === q[2]) {
        score += 10;
        selectedButton.classList.add("correct");
        document.getElementById("feedback").textContent =
            "✓ Jawaban benar! +10 poin";
    } else {
        selectedButton.classList.add("wrong");
        buttons[q[2]].classList.add("correct");
        document.getElementById("feedback").textContent =
            "✗ Jawaban salah! Jawaban benar: " + q[1][q[2]];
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

    document.getElementById("finalScore").textContent =
        score + " / " + (questions.length * 10);

    let message;

    if (score >= 800) {
        message = "Luar biasa! Pengetahuan sejarahmu hebat!";
    } else if (score >= 600) {
        message = "Bagus! Terus tingkatkan pengetahuanmu!";
    } else if (score >= 400) {
        message = "Cukup baik! Ayo belajar lagi!";
    } else {
        message = "Jangan menyerah! Coba main kembali!";
    }

    document.getElementById("message").textContent = message;
}