// 設定結婚紀念日 (月份是 0-based, 所以 7 代表 8 月)
const target = new Date(2026, 7, 27);

let displayInWeeks = false;

let time = 0;
let od = new Odometer({
    el: odometer,
    value: time,
    format: "(ddd).ddddd",
    theme: 'car',
    duration: 10000
});

function updateCountdown() {
    const now = new Date();
    const diffTime = target - now;
    let value, text;
    let zero = 1.0;
    if (displayInWeeks) {
        const diffWeeks = diffTime / (1000 * 60 * 60 * 24 * 7);
        value = Math.floor(diffWeeks * zero) / zero;
        text = `距離自由念日還有 ${value} 週`;
    } else {
        const diffDays = diffTime / (1000 * 60 * 60 * 24);
        value = (diffDays * zero) / zero;
        text = `距離自由紀念日還有 ${value} 天`;
    }
    time = (value * zero).toFixed(5)
    //console.log(time)
    od.update(time);
}

document.getElementById('cycleButton').addEventListener('click', () => {
    displayInWeeks = !displayInWeeks;
    updateCountdown();
});

// 每 3 秒重新整理一次倒數計時
updateCountdown();
setInterval(updateCountdown, 3000);