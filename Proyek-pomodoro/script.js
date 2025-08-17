// Mengambil elemen dari HTML
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const focusModeBtn = document.getElementById('focusModeBtn');
const breakModeBtn = document.getElementById('breakModeBtn');

// Variabel untuk timer
let minutes = 25;
let seconds = 0;
let timerInterval = null; // Untuk menyimpan ID dari setInterval

// Fungsi untuk mengupdate tampilan timer
function updateDisplay() {
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    const timeString = `${formattedMinutes}:${formattedSeconds}`;
    
    timerDisplay.textContent = timeString;
    document.title = timeString; // Fitur dari bantuan AI
}

// Fungsi untuk memulai timer
function startTimer() {
    if (timerInterval !== null) {
        return; // Mencegah timer berjalan ganda
    }
    
    timerInterval = setInterval(() => {
        if (seconds > 0) {
            seconds--;
        } else if (minutes > 0) {
            minutes--;
            seconds = 59;
        } else {
            // Jika waktu habis
            pauseTimer();
            alert("Waktu habis!");
        }
        updateDisplay();
    }, 1000); // Dijalankan setiap 1 detik
}

// Fungsi untuk menjeda timer
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

// Fungsi untuk mereset timer (VERSI UPDATE)
function resetTimer() {
    pauseTimer();
    // Cek mode mana yang aktif untuk menentukan waktu reset
    if (focusModeBtn.classList.contains('mode-active')) {
        minutes = 25;
    } else {
        minutes = 5;
    }
    seconds = 0;
    updateDisplay();
}

// Fungsi untuk ganti ke mode fokus
function setFocusMode() {
    focusModeBtn.classList.add('mode-active');
    breakModeBtn.classList.remove('mode-active');
    document.body.style.backgroundColor = '#1a1a2e';
    minutes = 25;
    resetTimer(); // Panggil reset untuk menghentikan dan mengatur ulang waktu
}

// Fungsi untuk ganti ke mode istirahat
function setBreakMode() {
    breakModeBtn.classList.add('mode-active');
    focusModeBtn.classList.remove('mode-active');
    document.body.style.backgroundColor = '#2c3e50';
    minutes = 5;
    resetTimer(); // Panggil reset untuk menghentikan dan mengatur ulang waktu
}

// Menambahkan event listener ke tombol-tombol utama
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Menambahkan event listener ke tombol mode
focusModeBtn.addEventListener('click', setFocusMode);
breakModeBtn.addEventListener('click', setBreakMode);

// Memanggil updateDisplay() saat pertama kali halaman dimuat
updateDisplay();