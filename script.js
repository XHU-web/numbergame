// 初始化游戏数据
let bombNumber = Math.floor(Math.random() * 100) + 1; // 1-100的随机数
let guessCount = 8;
let timeLeft = 90;
let minRange = 1;
let maxRange = 100;
let timer;

// 获取DOM元素
const guessCountEl = document.getElementById('guess-count');
const timeLeftEl = document.getElementById('time-left');
const rangeEl = document.getElementById('range');
const hintEl = document.getElementById('hint');
const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const resultEl = document.getElementById('result');
const startBtn = document.getElementById('start-btn');

// 开始游戏按钮点击事件
startBtn.addEventListener('click', startGame);

function startGame() {
    // 启用输入和猜数字按钮
    guessInput.disabled = false;
    guessBtn.disabled = false;
    startBtn.disabled = true;

    // 开始计时
    timer = setInterval(() => {
        timeLeft--;
        timeLeftEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            endGame('超时失败！');
        }
    }, 1000);

    hintEl.textContent = '请输入数字开始猜测';
}

// 猜数字按钮点击事件
guessBtn.addEventListener('click', makeGuess);
// 回车触发猜数字
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        makeGuess();
    }
});

// 猜数字逻辑
function makeGuess() {
    const guess = parseInt(guessInput.value);
    guessInput.value = ''; // 清空输入框

    // 校验输入
    if (isNaN(guess) || guess < minRange || guess > maxRange) {
        hintEl.textContent = `请输入${minRange}-${maxRange}之间的数字`;
        return;
    }

    guessCount--;
    guessCountEl.textContent = guessCount;

    // 判断是否猜中炸弹
    if (guess === bombNumber) {
        endGame(`你猜中了炸弹数字${bombNumber}，游戏失败！`);
        return;
    }

    // 缩小范围并提示
    if (guess < bombNumber) {
        minRange = guess + 1;
        hintEl.textContent = '太小了，范围更新';
    } else {
        maxRange = guess - 1;
        hintEl.textContent = '太大了，范围更新';
    }
    rangeEl.textContent = `${minRange}-${maxRange}`;

    // 判断是否通关（范围仅剩炸弹数字）
    if (minRange === maxRange && minRange === bombNumber) {
        endGame(`恭喜通关！你成功锁定炸弹数字${bombNumber}`, true);
        return;
    }

    // 判断猜测次数是否用尽
    if (guessCount <= 0) {
        endGame('猜测次数用尽，游戏失败！');
    }
}

// 结束游戏逻辑
function endGame(message, isSuccess = false) {
    clearInterval(timer);
    guessBtn.disabled = true;
    guessInput.disabled = true;
    resultEl.textContent = message;
    resultEl.className = isSuccess ? 'result-area success' : 'result-area failure';
}