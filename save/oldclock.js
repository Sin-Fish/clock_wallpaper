let lastSecondDeg = 0;
let lastMinuteDeg = 0;
let lastHourDeg = 0;

function normalizeAngle(angle) {
    return (angle % 360 + 360) % 360;
}

function smoothTransition(lastDeg, newDeg) {
    let delta = normalizeAngle(newDeg - lastDeg);
    
    // 如果差值超过180度，选择反方向
    if (delta > 180) {
        delta -= 360;
    }

    return lastDeg + delta;
}

function updateClock() {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    // 如果是新的一天，重置角度
    if (seconds === 0 && minutes === 0 && hours === 0) {
        lastSecondDeg = 0;
        lastMinuteDeg = 0;
        lastHourDeg = 0;
    } else {
        // 计算新角度
        const secondDeg = (seconds / 60) * 360;
        const minuteDeg = (minutes / 60) * 360 + (seconds / 60) * 6;
        const hourDeg = (hours % 12) / 12 * 360 + (minutes / 60) * 30;

        // 更新指针的旋转角度
        lastSecondDeg = smoothTransition(lastSecondDeg, secondDeg);
        lastMinuteDeg = smoothTransition(lastMinuteDeg, minuteDeg);
        lastHourDeg = smoothTransition(lastHourDeg, hourDeg);
    }

    // 应用旋转
    document.getElementById('secondHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastSecondDeg}deg)`;
    document.getElementById('minuteHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastMinuteDeg}deg)`;
    document.getElementById('hourHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastHourDeg}deg)`;

    // 更新正方形的旋转角度
    document.getElementById('clockPoint').style.transform = `translate(-50%, -50%) rotate(${lastSecondDeg + 45}deg)`;
    document.getElementById('center').style.transform = `translate(-50%, -50%) rotate(${lastMinuteDeg + 45}deg)`;
    document.getElementById('squareSecond').style.transform = `translate(-50%, -50%) rotate(${lastSecondDeg + 45}deg)`;
    document.getElementById('squareMinute').style.transform = `translate(-50%, -50%) rotate(${lastMinuteDeg + 45}deg)`;
    document.getElementById('squareHour').style.transform = `translate(-50%, -50%) rotate(${lastHourDeg + 45}deg)`;
}

// 每秒钟更新一次时钟
setInterval(updateClock, 1000);

// 初始化时钟显示
updateClock();
