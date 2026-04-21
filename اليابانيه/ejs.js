// دالة بدء اللعبة
function startGame() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('game-container').classList.remove('hidden');
}

const levels = [
    {
        title: "🐾 مرحلة الحيوانات",
        hints: ["1. ملك الغابة", "2. له خرطوم طويل", "3. يقول مياو", "4. صديق وفي"],
        words: [["أ", "س", "د"], ["ف", "ي", "ل"], ["ق", "ط", "ة"], ["ك", "ل", "ب"]]
    },
    {
        title: "🍎 مرحلة الفواكه",
        hints: ["1. يحبها القرد", "2. حمراء صغيرة", "3. برتقالية", "4. مقرمشة"],
        words: [["م", "و", "ز"], ["ت", "و", "ت"], ["ب", "ر", "ت", "ق", "ا", "ل"], ["ت", "ف", "ا", "ح"]]
    },
    {
        title: "🎨 مرحلة الألوان",
        hints: ["1. لون الفراولة", "2. لون الشجر", "3. لون البحر", "4. لون الموز"],
        words: [["أ", "ح", "م", "ر"], ["أ", "خ", "ض", "ر"], ["أ", "ز", "ر", "ق"], ["أ", "ص", "ف", "ر"]]
    }
];

let currentLevel = 0;

function loadLevel(index) {
    currentLevel = index;
    const level = levels[index];
    document.getElementById('level-title').textContent = level.title;
    document.getElementById('message').textContent = "";
    document.getElementById('clues-list').innerHTML = level.hints.map(h => `<div>${h}</div>`).join('');

    const grid = document.getElementById('crossword-grid');
    grid.innerHTML = "";

    level.words.forEach((wordArr, wIdx) => {
        const row = document.createElement('div');
        row.className = 'word-row';

        const tag = document.createElement('div');
        tag.className = 'q-tag';
        tag.textContent = "سؤال " + (wIdx + 1);
        row.appendChild(tag);

        wordArr.forEach((char) => {
            const input = document.createElement('input');
            input.className = 'cell';
            input.maxLength = 1;
            input.dataset.answer = char;

            input.addEventListener('input', function() {
                // مسح اللون الأحمر بمجرد ما الطفل يبدأ يصحح ويكتب
                this.style.backgroundColor = "white";

                if (this.value.length === 1) {
                    const next = this.nextElementSibling;
                    if (next && next.classList.contains('cell')) {
                        next.focus();
                    } else {
                        // التحقق التلقائي من الكلمة
                        checkWordAfterInput(row);
                    }
                }
            });
            row.appendChild(input);
        });
        grid.appendChild(row);
    });
}

// دالة التحقق التلقائي (التصفيق في الصح فقط)
function checkWordAfterInput(row) {
    const inputs = row.querySelectorAll('.cell');
    let isCorrect = true;
    let isFull = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") isFull = false;
        if (input.value.trim() !== input.dataset.answer) isCorrect = false;
    });

    if (isFull && isCorrect) {
        // لو الإجابة صح 100%
        inputs.forEach(input => {
            input.style.backgroundColor = "#C8E6C9"; // لون أخضر
            input.disabled = true; // قفل المربعات
        });
        // تشغيل صوت التصفيق
        const sound = document.getElementById('win-sound');
        sound.currentTime = 0;
        sound.play();
    } else if (isFull && !isCorrect) {
        // لو الكلمة كملت بس فيها حروف غلط (لا يوجد صوت هنا)
        inputs.forEach(input => {
            input.style.backgroundColor = "#FFCDD2"; // لون أحمر فقط للتنبيه
        });
    }
}

// دالة الزر السفلي للتحقق النهائي
function finalCheck() {
    const allCells = document.querySelectorAll('.cell');
    let allFinished = true;

    allCells.forEach(cell => {
        if (cell.value.trim() !== cell.dataset.answer) {
            allFinished = false;
            if (cell.value !== "") cell.style.backgroundColor = "#FFCDD2";
        }
    });

    const msg = document.getElementById('message');
    if (allFinished) {
        msg.textContent = "🌟 مبروك يا بطل! أنهيت المرحلة 🌟";
        msg.style.color = "#2E7D32";
    } else {
        msg.textContent = "لسه فيه كلمات محتاجة تفكير!";
        msg.style.color = "#D81B60";
    }
}

function resetLevel() { loadLevel(currentLevel); }

// تشغيل اللعبة
loadLevel(0);