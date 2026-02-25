// Database Ayat Al-Quran
const ayatDatabase = {
    1: {
        question: "Bismillahirrahmanirrahim",
        correct: "Arrahmanirrahim",
        fullAyat: "Bismillahirrahmanirrahim",
        surah: "Al-Fatihah",
        meaning: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang"
    },
    2: {
        question: "Alif Lam Mim. This book...",
        correct: "in which there is no doubt",
        fullAyat: "Alif Lam Mim. This book in which there is no doubt",
        surah: "Al-Baqarah",
        meaning: "Alif Lam Mim. Kitab ini tidak ada keraguan padanya"
    },
    3: {
        question: "Kita akan menunjukkan kepada mereka...",
        correct: "tanda-tanda Kami",
        fullAyat: "Kita akan menunjukkan kepada mereka tanda-tanda Kami",
        surah: "Al-Anbiya",
        meaning: "Kami akan menunjukkan kepada mereka tanda-tanda Kami di alam semesta"
    },
    4: {
        question: "Sesunggungnya manusia...",
        correct: "diciptakan kelabu",
        fullAyat: "Sesunggungnya manusia diciptakan kelabu",
        surah: "Al-Ma'arij",
        meaning: "Sesunggunya manusia diciptakan dalam keadaan kelabu (kekhawatiran)"
    },
    5: {
        question: "Wahai orang-orang yang beriman!...",
        correct: "Bertakwalah kepada Allah",
        fullAyat: "Wahai orang-orang yang beriman! Bertakwalah kepada Allah",
        surah: "Al-Hujurat",
        meaning: "Wahai orang-orang yang beriman! Bertakwalah kepada Allah SWT"
    },
    6: {
        question: "Allah tidak membebani seseorang...",
        correct: "melainkan sesuai kesanggupannya",
        fullAyat: "Allah tidak membebani seseorang melainkan sesuai kesanggupannya",
        surah: "Al-Baqarah",
        meaning: "Allah tidak membebani seseorang melainkan sesuai kesanggupannya"
    },
    7: {
        question: "Dan Kami telah mengutusmu...",
        correct: "kepada seluruh manusia",
        fullAyat: "Dan Kami telah mengutusmu kepada seluruh manusia",
        surah: "Saba",
        meaning: "Dan Kami telah mengutusmu (Muhammad) kepada seluruh manusia"
    },
    8: {
        question: "Sesudah kesulitan...",
        correct: "ada kemudahan",
        fullAyat: "Sesudah kesulitan ada kemudahan",
        surah: "Al-Insyirah",
        meaning: "Maka apabila kamu telah selesai (dari sesuatu urusan), kerjakanlah dengan tekun (urusan yang lain)"
    },
    9: {
        question: "Dan bertasbihlah memuji Tuhanmu...",
        correct: "sebelum terbitnya matahari",
        fullAyat: "Dan bertasbihlah memuji Tuhanmu sebelum terbitnya matahari",
        surah: "Al-Tur",
        meaning: "Dan bertasbihlah memuji Tuhanmu sebelum terbitnya matahari dan sebelum terbenamnya"
    },
    10: {
        question: "Wahai jiwa yang tenang!...",
        correct: "Kembalilah kepada Tuhanmu",
        fullAyat: "Wahai jiwa yang tenang! Kembalilah kepada Tuhanmu",
        surah: "Al-Fajr",
        meaning: "Wahai jiwa yang tenang! Kembalilah kepada Tuhanmu dengan puas"
    },
    11: {
        question: "Demi waktu...",
        correct: "manusia benar-benar dalam kerugian",
        fullAyat: "Demi waktu, manusia benar-benar dalam kerugian",
        surah: "Al-Asr",
        meaning: "Demi waktu, sesungguhnya manusia itu benar-benar dalam kerugian"
    },
    12: {
        question: "Katakanlah: \"Dia Allah...",
        correct: "Yang Esa",
        fullAyat: "Katakanlah: \"Dia Allah Yang Esa",
        surah: "Al-Ikhlas",
        meaning: "Katakanlah: \"Dia Allah Yang Esa"
    },
    13: {
        question: "Barangsiapa yang mengerjakan...",
        correct: "amal saleh",
        fullAyat: "Barangsiapa yang mengerjakan amal saleh",
        surah: "Al-Kahfi",
        meaning: "Barangsiapa yang mengerjakan amal saleh, baik laki-laki maupun perempuan"
    },
    14: {
        question: "Sesuatu yang baik...",
        correct: "tidak ada yang menyamai-nyamainya",
        fullAyat: "Sesuatu yang baik tidak ada yang menyamai-nyamainya",
        surah: "Al-Baqarah",
        meaning: "Sesuatu yang baik tidak ada yang menyamai-nyamainya"
    },
    15: {
        question: "Dan Dia menjadikan...",
        correct: "malam sebagai pakaian",
        fullAyat: "Dan Dia menjadikan malam sebagai pakaian",
        surah: "Al-Furqan",
        meaning: "Dan Dia menjadikan malam sebagai pakaian, dan tidur sebagai waktu istirahat"
    }
};

// Wrong answers pool
const wrongAnswers = [
    "adalah rahmat bagi alam semesta",
    "membawa kedamaian bagi jiwa",
    "menjadi petunjuk bagi manusia",
    "adalah kebijaksanaan yang tinggi",
    "membawa berkah bagi semuanya",
    "adalah cahaya yang terang",
    "menjadi pelita dalam kegelapan",
    "adalah anugerah yang besar",
    "membawa rahmat bagi hamba",
    "menjadi bukti kekuasaan Allah",
    "adalah jalan yang benar",
    "membawa keselamatan dunia akhirat",
    "adalah kemuliaan bagi orang beriman",
    "menjadi penjaga dari kejahatan",
    "adalah keindahan dalam hidup"
];

// Game State
let gameState = {
    score: 0,
    timeLeft: 60,
    level: 1,
    correctCount: 0,
    wrongCount: 0,
    currentAyat: null,
    isPlaying: false,
    highScore: parseInt(localStorage.getItem('sambungAyatHighScore')) || 0,
    timerInterval: null
};

// DOM Elements
const elements = {
    startScreen: document.getElementById('start-screen'),
    gameScreen: document.getElementById('game-screen'),
    gameoverScreen: document.getElementById('gameover-screen'),
    startBtn: document.getElementById('start-btn'),
    retryBtn: document.getElementById('retry-btn'),
    homeBtn: document.getElementById('home-btn'),
    scoreDisplay: document.getElementById('score'),
    timerDisplay: document.getElementById('timer'),
    levelDisplay: document.getElementById('level'),
    questionText: document.getElementById('question-text'),
    answerBtns: document.querySelectorAll('.answer-btn'),
    highscoreDisplay: document.getElementById('highscore'),
    finalScore: document.getElementById('final-score'),
    correctCount: document.getElementById('correct-count'),
    wrongCount: document.getElementById('wrong-count'),
    newHighscore: document.getElementById('new-highscore'),
    feedback: document.getElementById('feedback'),
    feedbackContent: document.querySelector('.feedback-content'),
    diffBtns: document.querySelectorAll('.diff-btn')
};

// Audio Context for sounds
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'correct') {
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
    } else {
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        oscillator.type = 'sawtooth';
    }
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Initialize Game
function init() {
    elements.highscoreDisplay.textContent = gameState.highScore;
    bindEvents();
    updateTimerDisplay();
}

function bindEvents() {
    elements.startBtn.addEventListener('click', startGame);
    elements.retryBtn.addEventListener('click', startGame);
    elements.homeBtn.addEventListener('click', showHome);
    
    elements.answerBtns.forEach(btn => {
        btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.index)));
    });
    
    elements.diffBtns.forEach(btn => {
        btn.addEventListener('click', () => selectDifficulty(btn));
    });
}

function selectDifficulty(btn) {
    elements.diffBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    gameState.level = parseInt(btn.dataset.level);
    
    // Adjust time based on difficulty
    if (gameState.level === 1) gameState.timeLeft = 90;
    else if (gameState.level === 2) gameState.timeLeft = 60;
    else gameState.timeLeft = 45;
}

function showHome() {
    elements.gameoverScreen.classList.remove('active');
    elements.gameScreen.classList.remove('active');
    elements.startScreen.classList.add('active');
    updateTimerDisplay();
}

function startGame() {
    // Resume audio context if needed
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
    
    gameState.score = 0;
    gameState.correctCount = 0;
    gameState.wrongCount = 0;
    gameState.isPlaying = true;
    
    // Set time based on difficulty if not set
    if (!gameState.timeLeft || gameState.timeLeft === 60) {
        if (gameState.level === 1) gameState.timeLeft = 90;
        else if (gameState.level === 2) gameState.timeLeft = 60;
        else gameState.timeLeft = 45;
    }
    
    elements.startScreen.classList.remove('active');
    elements.gameoverScreen.classList.remove('active');
    elements.gameScreen.classList.add('active');
    
    updateScoreDisplay();
    updateTimerDisplay();
    updateLevelDisplay();
    
    loadNewQuestion();
    startTimer();
}

function startTimer() {
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    
    gameState.timerInterval = setInterval(() => {
        gameState.timeLeft--;
        updateTimerDisplay();
        
        if (gameState.timeLeft <= 10) {
            elements.timerDisplay.parentElement.style.color = '#e74c3c';
            elements.timerDisplay.parentElement.style.animation = 'pulse 0.5s ease infinite';
        }
        
        if (gameState.timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function updateTimerDisplay() {
    elements.timerDisplay.textContent = `Waktu: ${gameState.timeLeft}`;
    elements.timerDisplay.parentElement.style.color = '';
    elements.timerDisplay.parentElement.style.animation = '';
}

function updateScoreDisplay() {
    elements.scoreDisplay.textContent = `Skor: ${gameState.score}`;
}

function updateLevelDisplay() {
    const levelNames = ['Mudah', 'Menengah', 'Sulit'];
    elements.levelDisplay.textContent = `Level: ${levelNames[gameState.level - 1]}`;
}

function loadNewQuestion() {
    // Get random ayat
    const ayatKeys = Object.keys(ayatDatabase);
    const randomKey = ayatKeys[Math.floor(Math.random() * ayatKeys.length)];
    gameState.currentAyat = ayatDatabase[randomKey];
    
    // Display question
    elements.questionText.textContent = gameState.currentAyat.question;
    
    // Generate answers
    const answers = generateAnswers(gameState.currentAyat);
    
    // Shuffle answers
    const shuffledAnswers = shuffleArray([...answers]);
    
    // Display answers
    elements.answerBtns.forEach((btn, index) => {
        btn.querySelector('.answer-text').textContent = shuffledAnswers[index];
        btn.dataset.correct = shuffledAnswers[index] === gameState.currentAyat.correct;
        btn.classList.remove('correct', 'wrong', 'disabled');
        btn.disabled = false;
    });
}

function generateAnswers(correctAyat) {
    const answers = [correctAyat.correct];
    
    // Add 3 random wrong answers
    const availableWrong = wrongAnswers.filter(w => w !== correctAyat.correct);
    const shuffledWrong = shuffleArray(availableWrong);
    
    for (let i = 0; i < 3 && i < shuffledWrong.length; i++) {
        answers.push(shuffledWrong[i]);
    }
    
    return answers;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function handleAnswer(index) {
    const btn = elements.answerBtns[index];
    
    if (btn.classList.contains('disabled')) return;
    
    // Disable all buttons
    elements.answerBtns.forEach(b => {
        b.classList.add('disabled');
        b.disabled = true;
    });
    
    const isCorrect = btn.dataset.correct === 'true';
    
    if (isCorrect) {
        btn.classList.add('correct');
        playSound('correct');
        
        // Calculate score based on time left and difficulty
        const baseScore = 100 * gameState.level;
        const timeBonus = Math.floor(gameState.timeLeft / 2);
        const earnedScore = baseScore + timeBonus;
        
        gameState.score += earnedScore;
        gameState.correctCount++;
        
        updateScoreDisplay();
        
        // Show feedback
        showFeedback(true);
    } else {
        btn.classList.add('wrong');
        playSound('wrong');
        gameState.wrongCount++;
        
        // Show correct answer
        elements.answerBtns.forEach(b => {
            if (b.dataset.correct === 'true') {
                b.classList.add('correct');
            }
        });
        
        // Show feedback
        showFeedback(false);
    }
}

function showFeedback(isCorrect) {
    const feedback = elements.feedback;
    const content = elements.feedbackContent;
    
    content.querySelector('i').className = isCorrect ? 'fas fa-check-circle' : 'fas fa-times-circle';
    content.querySelector('i').style.color = isCorrect ? '#27ae60'