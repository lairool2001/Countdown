// 設定結婚紀念日 (月份是 0-based, 所以 5 代表 6 月)
const targt = new Date(2026,7,27)

let displayInWeeks = false;

function updateCountdown() {
    const now = new Date();

    const diffTime = targt - now;
    const diffDays = (diffTime / (1000 * 60 * 60 * 24).toFixed(2));

    const countdownElement = document.getElementById('countdown');
    if (displayInWeeks) {
        const weeks = Math.floor(diffDays / 7);
        const days = diffDays % 7;
        countdownElement.textContent = `${weeks} 週 ${days} 天`;
    } else {
        countdownElement.textContent = `${diffDays} 天`;
    }
}

document.getElementById('cycleButton').addEventListener('click', () => {
    displayInWeeks = !displayInWeeks;
    updateCountdown(); // 立即更新顯示
});

// 每秒更新一次倒數計時
updateCountdown();
setInterval(updateCountdown, 1000);