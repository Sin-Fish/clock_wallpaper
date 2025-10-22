class ClockComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    // 初始化变量
    this.lastSecondDeg = 0;
    this.lastMinuteDeg = 0;
    this.lastHourDeg = 0;

    this.secondIsDrag = false;
    this.minuteIsDrag = false;
    this.hourIsDrag = false;

    this.lastClickX = 0;
    this.lastClickY = 0;
    this.centerX = 0;
    this.centerY = 0;
    this.lastDeg = 0;

    this.trueSecondDeg = 0;
    this.trueMinuteDeg = 0;
    this.trueHourDeg = 0;
    this.correctTime = true;

    // 获取自定义属性或使用默认值
    this.outerRingDistance = this.getAttribute('outer-ring-distance') || -110;
    this.innerRingDistance = this.getAttribute('inner-ring-distance') || 60;
    this.mainNumbersDistance = this.getAttribute('main-numbers-distance') || 90;
    this.dotNumbersDistance = this.getAttribute('dot-numbers-distance') || -60;
    this.outerDotDistance = this.getAttribute('outer-dot-distance') || -290;
    this.innerDotDistance = this.getAttribute('inner-dot-distance') || -60;

    this.render();
    this.setupStyles();
    this.initClock();
    this.setupEventListeners();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <div class="clock-container">
        <div class="clock">
          <div class="hand hour" id="hourHand"></div>
          <div class="hand minute" id="minuteHand"></div>
          <div class="hand second" id="secondHand"></div>
          <div class="square" id="squareHour"></div>
          <div class="square" id="squareMinute"></div>
          <div class="square" id="squareSecond"></div>
          <div class="square" id="clockPoint"></div>
          <div class="square" id="center"></div>
          <div class="Name">Clock</div>
        </div>
        
        <div class="clock-face">
          <!-- 外圈数字 -->
          <!-- 外圈数字 -->
          <div class="number" style="transform: rotate(30deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-30deg);">I</span></div>
          <div class="number" style="transform: rotate(60deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-60deg);">II</span></div>
          <div class="number" style="transform: rotate(90deg) translateY(${this.outerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>
          <div class="number" style="transform: rotate(90deg) translateY(${this.mainNumbersDistance}px) scale(2);"><span style="transform: rotate(-90deg);">III</span></div>
          <div class="number" style="transform: rotate(120deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-120deg);">IV</span></div>
          <div class="number" style="transform: rotate(150deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-150deg);">V</span></div>
          <div class="number" style="transform: rotate(180deg) translateY(${this.outerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>
          <div class="number" style="transform: rotate(180deg) translateY(${this.mainNumbersDistance}px) scale(2);"><span style="transform: rotate(-180deg);">VI</span></div>
          <div class="number" style="transform: rotate(210deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-210deg);">VII</span></div>
          <div class="number" style="transform: rotate(240deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-240deg);">VIII</span></div>
          <div class="number" style="transform: rotate(270deg) translateY(${this.mainNumbersDistance}px) scale(2);"><span style="transform: rotate(-270deg);">IX</span></div>
          <div class="number" style="transform: rotate(270deg) translateY(${this.outerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>
          <div class="number" style="transform: rotate(300deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-300deg);">X</span></div>
          <div class="number" style="transform: rotate(330deg) translateY(${this.outerRingDistance}px);"><span style="transform: rotate(-330deg);">XI</span></div>
          <div class="number" style="transform: rotate(360deg) translateY(${this.mainNumbersDistance}px) scale(2);"><span style="transform: rotate(-360deg);">XII</span></div>
          <div class="number" style="transform: rotate(360deg) translateY(${this.outerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>

          <!-- 内圈数字 -->
          <div class="number" style="transform: rotate(30deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-30deg);">I</span></div>
          <div class="number" style="transform: rotate(60deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-60deg);">II</span></div>
          <div class="number" style="transform: rotate(90deg) translateY(${this.innerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>
          <div class="number" style="transform: rotate(90deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-90deg);">III</span></div>
          <div class="number" style="transform: rotate(120deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-120deg);">IV</span></div>
          <div class="number" style="transform: rotate(150deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-150deg);">V</span></div>
          <div class="number" style="transform: rotate(180deg) translateY(${this.innerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>
          <div class="number" style="transform: rotate(180deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-180deg);">VI</span></div>
          <div class="number" style="transform: rotate(210deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-210deg);">VII</span></div>
          <div class="number" style="transform: rotate(240deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-240deg);">VIII</span></div>
          <div class="number" style="transform: rotate(270deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-270deg);">IX</span></div>
          <div class="number" style="transform: rotate(270deg) translateY(${this.innerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>
          <div class="number" style="transform: rotate(300deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-300deg);">X</span></div>
          <div class="number" style="transform: rotate(330deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-330deg);">XI</span></div>
          <div class="number" style="transform: rotate(360deg) translateY(${this.innerRingDistance}px);"><span style="transform: rotate(-360deg);">XII</span></div>
          <div class="number" style="transform: rotate(360deg) translateY(${this.innerDotDistance}px) scale(0.5);"><span style="transform: rotate(0deg);">口</span></div>
        </div>
      </div>
    `;
  }

  setupStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .clock-container {
        width: 100%;
        height: 100%;
        position: relative;
        aspect-ratio: 1 / 1; /* 保持方形 */
      }

      .clock {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        height: 90%;
        max-width: 700px;
        max-height: 700px;
        display: flex;
        user-select: none;
      }

      .hand {
        width: 50%;
        height: 50%;
        position: absolute;
        background: rgb(255, 255, 255);
        transform-origin: 50% 100%;
        bottom: 50%;
        transition: all 0.1s ease-in-out;
      }
      
      .hour {
        top: 50%;
        left: 50%;
        width: 0.6%;
        height: 15%;
      }
      
      .minute {
        top: 50%;
        left: 50%;
        width: 0.4%;
        height: 25%;
      }
      
      .second {
        top: 50%;
        left: 50%;
        width: 0.2%;
        height: 30%;
        background: rgb(255, 255, 255);
      }
      
      .square {
        position: absolute;
        width: 85%;
        height: 85%;
        top: 50%;
        left: 50%;
        border: 4px solid rgb(255, 255, 255);
        transform-origin: center center;
        transition: all 0.1s ease-in-out;
      }
      
      .Name {
        position: absolute;
        font-size: 2.5em;
        font-family: "Blackadder ITC", "微软雅黑", sans-serif;
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.221);
        top: 35%;
        left: 42%;
        color: rgb(255, 255, 255);
      }
      
      #clockPoint {
        width: 2%;
        height: 2%;
        border: 2px solid rgb(255, 255, 255);
        box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.221);
      }
      
      #center {
        width: 0.4%;
        height: 0.4%;
        background-color: rgb(255, 255, 255);
      }
      
      #squareHour {
        box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.2);
      }
      
      #squareMinute {
        box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.2);
      }
      
      #squareSecond {
        box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.2);
      }
      
      .clock-face {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.9);
        width: 90%;
        height: 90%;
        max-width: 700px;
        max-height: 700px;
      }
      
      .number {
        position: absolute;
        color: #fff;
        width: 100%;
        height: 100%;
        text-align: center;
        font-weight: bold;
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.221);
        font-family: "Chiller", "Blackadder ITC", "微软雅黑", sans-serif;
      }
      
      .number.outer {
        font-size: 1.8em;
      }
      
      .number.inner {
        font-size: 1.2em;
      }
      
      .number span {
        display: inline-block;
        transform: translateY(-50%);
      }
    `;
    this.shadowRoot.appendChild(style);
  }

  // 线性插值函数
  lerp(start, end, t) {
    // 如果插值范围很小，则直接返回终止值
    if (Math.abs(end - start) < 0.05) return end;
    return start + (end - start) * t;
  }

  normalizeAngle(angle) {
    return (angle % 360 + 360) % 360;
  }

  smoothTransition(lastDeg, newDeg) {
    let delta = this.normalizeAngle(newDeg - lastDeg);

    // 如果差值超过180度，选择反方向
    if (delta > 180) {
      delta -= 360;
    }

    return lastDeg + delta;
  }

  // 时间纠正
  timeRectify(speed) {
    if (!this.secondIsDrag && !this.minuteIsDrag && !this.hourIsDrag) {
      // 使用线性插值平滑调整角度
      const lerpFactor = speed; // 调整速度，数值越大，调整越快

      this.lastSecondDeg = this.lerp(this.lastSecondDeg, this.trueSecondDeg, lerpFactor);
      this.lastMinuteDeg = this.lerp(this.lastMinuteDeg, this.trueMinuteDeg, lerpFactor);
      this.lastHourDeg = this.lerp(this.lastHourDeg, this.trueHourDeg, lerpFactor);
    }
  }

  updateClock() {
    const now = new Date();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const hours = now.getHours();
    const secondDeg = (seconds / 60) * 360;
    const minuteDeg = (minutes / 60) * 360 + (seconds / 60) * 6;
    const hourDeg = (hours % 12) / 12 * 360 + (minutes / 60) * 30;
    
    this.trueSecondDeg = this.smoothTransition(this.trueSecondDeg, secondDeg);
    this.trueMinuteDeg = this.smoothTransition(this.trueMinuteDeg, minuteDeg);
    this.trueHourDeg = this.smoothTransition(this.trueHourDeg, hourDeg);

    if (hours === 0 && minutes === 0 && seconds === 0) {
      // 重置时钟
      this.correctTime = true;
    }

    if (this.correctTime) {
      this.trueSecondDeg = 0;
      this.trueMinuteDeg = 0;
      this.trueHourDeg = 0;
      if (this.trueSecondDeg == this.lastSecondDeg && this.trueMinuteDeg == this.lastMinuteDeg && this.trueHourDeg == this.lastHourDeg) {
        this.correctTime = false;
      }
    }
    
    // 平滑调整角度
    if (!this.correctTime) {
      if (seconds <= 30 && minutes == 0 && hours == 0)
        this.timeRectify(0.07);
      else this.timeRectify(0.2);
    } else {
      this.timeRectify(0.07);
    }

    // 应用旋转
    this.shadowRoot.getElementById('secondHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${this.lastSecondDeg}deg)`;
    this.shadowRoot.getElementById('minuteHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${this.lastMinuteDeg}deg)`;
    this.shadowRoot.getElementById('hourHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${this.lastHourDeg}deg)`;
    this.shadowRoot.getElementById('clockPoint').style.transform = `translate(-50%, -50%) rotate(${this.lastSecondDeg + 45}deg)`;
    this.shadowRoot.getElementById('center').style.transform = `translate(-50%, -50%) rotate(${this.lastMinuteDeg + 45}deg)`;
    this.shadowRoot.getElementById('squareSecond').style.transform = `translate(-50%, -50%) rotate(${this.lastSecondDeg + 45}deg)`;
    this.shadowRoot.getElementById('squareMinute').style.transform = `translate(-50%, -50%) rotate(${this.lastMinuteDeg + 45}deg)`;
    this.shadowRoot.getElementById('squareHour').style.transform = `translate(-50%, -50%) rotate(${this.lastHourDeg + 45}deg)`;
  }

  startDragging(event, handType) {
    event.preventDefault(); // 防止默认行为
    switch (handType) {
      case 'second':
        this.secondIsDrag = true;
        break;
      case 'minute':
        this.minuteIsDrag = true;
        break;
      case 'hour':
        this.hourIsDrag = true;
        break;
    }
    
    this.trueSecondDeg = this.lastSecondDeg;
    this.trueMinuteDeg = this.lastMinuteDeg;
    this.trueHourDeg = this.lastHourDeg;
    this.lastClickX = event.clientX;
    this.lastClickY = event.clientY;
    this.lastDeg = Math.atan2(this.centerY - this.lastClickY, this.centerX - this.lastClickX) * 180 / Math.PI;
  }

  handleMouseMove(event) {
    if (this.secondIsDrag || this.minuteIsDrag || this.hourIsDrag) {
      let newDeg = Math.atan2(this.centerY - event.clientY, this.centerX - event.clientX) * 180 / Math.PI;
      let delta = newDeg - this.lastDeg;

      // 确保delta在-180到180之间
      if (delta > 180) {
        delta -= 360;
      } else if (delta < -180) {
        delta += 360;
      }

      if (this.secondIsDrag) {
        this.lastSecondDeg += delta; // 更新秒针
        this.lastMinuteDeg += delta / 60; // 更新分针
        this.lastHourDeg += delta / 12 / 60; // 更新时针
      } else if (this.minuteIsDrag) {
        this.lastMinuteDeg += delta; // 更新分针
        this.lastSecondDeg += delta * 60; // 更新秒针
        this.lastHourDeg += delta / 12; // 更新时针
      } else if (this.hourIsDrag) {
        this.lastHourDeg += delta; // 更新时针
        this.lastMinuteDeg += delta * 12; // 更新分针
        this.lastSecondDeg += delta * 12 * 60; // 更新秒针
      }

      // 应用旋转
      this.shadowRoot.getElementById('secondHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${this.lastSecondDeg}deg)`;
      this.shadowRoot.getElementById('minuteHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${this.lastMinuteDeg}deg)`;
      this.shadowRoot.getElementById('hourHand').style.transform = `translateX(-50%) translateY(-100%) rotate(${this.lastHourDeg}deg)`;

      this.shadowRoot.getElementById('clockPoint').style.transform = `translate(-50%, -50%) rotate(${this.lastSecondDeg + 45}deg)`;
      this.shadowRoot.getElementById('center').style.transform = `translate(-50%, -50%) rotate(${this.lastMinuteDeg + 45}deg)`;
      this.shadowRoot.getElementById('squareSecond').style.transform = `translate(-50%, -50%) rotate(${this.lastSecondDeg + 45}deg)`;

      this.shadowRoot.getElementById('squareMinute').style.transform = `translate(-50%, -50%) rotate(${this.lastMinuteDeg + 45}deg)`;
      this.shadowRoot.getElementById('squareHour').style.transform = `translate(-50%, -50%) rotate(${this.lastHourDeg + 45}deg)`;
      this.lastDeg = newDeg; // 更新最后的角度
    }
  }

  handleMouseUp(event) {
    this.secondIsDrag = false;
    this.minuteIsDrag = false;
    this.hourIsDrag = false;
  }

  initClock() {
    // 每秒钟更新一次时钟
    setInterval(() => this.updateClock(), 50);
    this.updateClock();
  }

  setupEventListeners() {
    const updateCenter = () => {
      const container = this.shadowRoot.querySelector('.clock');
      if (container) {
        const rect = container.getBoundingClientRect();
        this.centerX = rect.left + rect.width / 2;
        this.centerY = rect.top + rect.height / 2;
      }
    };

    // 初始化中心点
    setTimeout(() => {
      updateCenter();
    }, 0);

    // 窗口大小改变时更新中心点
    window.addEventListener('resize', () => {
      setTimeout(() => {
        updateCenter();
      }, 0);
    });

    // 使用事件委托，确保元素存在后再绑定事件
    this.shadowRoot.addEventListener('mousedown', (event) => {
      const target = event.target;
      
      if (target.id === 'secondHand' || target.id === 'squareSecond') {
        this.startDragging(event, 'second');
      } else if (target.id === 'minuteHand' || target.id === 'squareMinute') {
        this.startDragging(event, 'minute');
      } else if (target.id === 'hourHand' || target.id === 'squareHour') {
        this.startDragging(event, 'hour');
      }
    });

    document.addEventListener('mousemove', (event) => this.handleMouseMove(event));
    document.addEventListener('mouseup', (event) => this.handleMouseUp(event));
  }
}

customElements.define('clock-component', ClockComponent);