let lastSecondDeg = 0;
let lastMinuteDeg = 0;
let lastHourDeg = 0;

let secondIsDrag = false;
let minuteIsDrag = false;
let hourIsDrag = false;

let lastClickX = 0;
let lastClickY = 0;
let centerX = window.innerWidth / 2;
let centerY = window.innerHeight / 2;
let lastDeg = 0;

let trueSecondDeg = 0;
let trueMinuteDeg = 0;
let trueHourDeg = 0;
let correctTime = true;

// 线性插值函数
function lerp(start, end, t) {
	//如果插值范围很小，则直接返回终止值
	if (Math.abs(end - start) < 0.05)return end;
    return start + (end - start) * t;
}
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
// 初始化角度


// 时间纠正
function timeRectify(speed) {
    if (!secondIsDrag && !minuteIsDrag && !hourIsDrag) {
        // 使用线性插值平滑调整角度
        const lerpFactor = speed; // 调整速度，数值越大，调整越快

        lastSecondDeg = lerp(lastSecondDeg, trueSecondDeg, lerpFactor);
        lastMinuteDeg = lerp(lastMinuteDeg, trueMinuteDeg, lerpFactor);
        lastHourDeg = lerp(lastHourDeg, trueHourDeg, lerpFactor);
    }
}

function updateClock() {
	
	const now = new Date();
	const minutes = now.getMinutes();
	const seconds = now.getSeconds();
	const hours = now.getHours();
	const secondDeg = (seconds / 60) * 360;
	const minuteDeg = (minutes / 60) * 360 + (seconds / 60) * 6;
     const hourDeg = (hours % 12) / 12 * 360 + (minutes / 60) * 30;
	trueSecondDeg = smoothTransition(trueSecondDeg, secondDeg);
    trueMinuteDeg = smoothTransition(trueMinuteDeg, minuteDeg);
    trueHourDeg = smoothTransition(trueHourDeg, hourDeg);
		
	if (hours === 0 && minutes === 0 && seconds === 0) {
		// 重置时钟
		correctTime = true;
		
	}	
	
	if (correctTime) { 
		trueSecondDeg = 0;
		trueMinuteDeg = 0;
		trueHourDeg = 0;
		if (trueSecondDeg == lastSecondDeg && trueMinuteDeg == lastMinuteDeg && trueHourDeg == lastHourDeg) {
			correctTime = false;
		}
	}
	// 平滑调整角度
	if(!correctTime)
		{ 
	 if (seconds <= 30 && minutes == 0 && hours == 0)
			timeRectify(0.07);
		else timeRectify(0.2);
	}
	else
		timeRectify(0.07);

    // 应用旋转
    document.getElementById('secondHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastSecondDeg}deg)`;
    document.getElementById('minuteHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastMinuteDeg}deg)`;
	document.getElementById('hourHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastHourDeg}deg)`;
	document.getElementById('clockPoint').style.transform = `translate(-50%, -50%) rotate(${lastSecondDeg + 45}deg)`;
    document.getElementById('center').style.transform = `translate(-50%, -50%) rotate(${lastMinuteDeg + 45}deg)`;
    document.getElementById('squareSecond').style.transform = `translate(-50%, -50%) rotate(${lastSecondDeg + 45}deg)`;
    document.getElementById('squareMinute').style.transform = `translate(-50%, -50%) rotate(${lastMinuteDeg + 45}deg)`;
    document.getElementById('squareHour').style.transform = `translate(-50%, -50%) rotate(${lastHourDeg + 45}deg)`;
}

function startDragging(event, handType) {
    
    switch (handType) {
        case 'second':
            secondIsDrag = true;
            break;
        case 'minute':
            minuteIsDrag = true;
            break;
        case 'hour':
            hourIsDrag = true;
            break;
    }
    trueSecondDeg = lastSecondDeg;
    trueMinuteDeg = lastMinuteDeg;
    trueHourDeg = lastHourDeg;
    lastClickX = event.clientX;
    lastClickY = event.clientY;
    lastDeg = Math.atan2(centerY - lastClickY, centerX - lastClickX) * 180 / Math.PI;
}

document.getElementById('secondHand').addEventListener('mousedown', (event) => startDragging(event, 'second'));
document.getElementById('squareSecond').addEventListener('mousedown', (event) => startDragging(event, 'second'));
document.getElementById('minuteHand').addEventListener('mousedown', (event) => startDragging(event, 'minute'));
document.getElementById('squareMinute').addEventListener('mousedown', (event) => startDragging(event, 'minute'));
document.getElementById('hourHand').addEventListener('mousedown', (event) => startDragging(event, 'hour'));
document.getElementById('squareHour').addEventListener('mousedown', (event) => startDragging(event, 'hour'));

document.addEventListener('mousemove', function (event) {
    
    if (secondIsDrag || minuteIsDrag || hourIsDrag) {
        let newDeg = Math.atan2(centerY - event.clientY, centerX - event.clientX) * 180 / Math.PI;
        let delta = newDeg - lastDeg;

        // 确保delta在-180到180之间
        if (delta > 180) {
            delta -= 360;
        } else if (delta < -180) {
            delta += 360;
        }

        if (secondIsDrag) {
    lastSecondDeg += delta; // 更新秒针
    lastMinuteDeg += delta / 60; // 更新分针
    lastHourDeg += delta / 12/60; // 更新时针
} else if (minuteIsDrag) {
    lastMinuteDeg += delta; // 更新分针
    lastSecondDeg += delta * 60; // 更新秒针
    lastHourDeg += delta / 12; // 更新时针
} else if (hourIsDrag) {
    lastHourDeg += delta; // 更新时针
    lastMinuteDeg += delta * 12; // 更新分针
    lastSecondDeg += delta * 12*60; // 更新秒针
}


        // 应用旋转
        document.getElementById('secondHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastSecondDeg}deg)`;
        document.getElementById('minuteHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastMinuteDeg}deg)`;
		document.getElementById('hourHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${lastHourDeg}deg)`;
		
		document.getElementById('clockPoint').style.transform = `translate(-50%, -50%) rotate(${lastSecondDeg + 45}deg)`;
    	document.getElementById('center').style.transform = `translate(-50%, -50%) rotate(${lastMinuteDeg + 45}deg)`;
		document.getElementById('squareSecond').style.transform = `translate(-50%, -50%) rotate(${lastSecondDeg + 45}deg)`;
		
    	document.getElementById('squareMinute').style.transform = `translate(-50%, -50%) rotate(${lastMinuteDeg + 45}deg)`;
    	document.getElementById('squareHour').style.transform = `translate(-50%, -50%) rotate(${lastHourDeg + 45}deg)`;
        lastDeg = newDeg; // 更新最后的角度
    }
});

document.addEventListener('mouseup', function (event) {
    ;
    secondIsDrag = false;
    minuteIsDrag = false;
    hourIsDrag = false;
});

//document.getElementById("center").addEventListener('mousedown', function () {
//correctTime = true;
//});

// 每秒钟更新一次时钟

setInterval(updateClock, 50);
updateClock();