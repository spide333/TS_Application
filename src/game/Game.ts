import confetti from 'canvas-confetti';

export interface GameState {
  score: number;
  level: number;
  isPlaying: boolean;
  isPaused: boolean;
}

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private gameState: GameState;
  private animationId: number = 0;
  private lastTime: number = 0;

  constructor() {
    this.canvas = this.createCanvas();
    this.ctx = this.canvas.getContext('2d')!;
    this.gameState = {
      score: 0,
      level: 1,
      isPlaying: false,
      isPaused: false,
    };

    this.setupEventListeners();
  }

  public async init(): Promise<void> {
    this.setupCanvas();
    this.createUI();
    console.log('🎮 게임이 초기화되었습니다!');
  }

  public start(): void {
    this.gameState.isPlaying = true;
    this.gameLoop(0);
    console.log('🚀 게임이 시작되었습니다!');
  }

  public pause(): void {
    this.gameState.isPaused = !this.gameState.isPaused;
    if (!this.gameState.isPaused && this.gameState.isPlaying) {
      this.gameLoop(0);
    }
  }

  public stop(): void {
    this.gameState.isPlaying = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  public addScore(points: number): void {
    this.gameState.score += points;
    this.updateScoreDisplay();
    
    // 레벨업 체크 (1000점마다)
    const newLevel = Math.floor(this.gameState.score / 1000) + 1;
    if (newLevel > this.gameState.level) {
      this.gameState.level = newLevel;
      this.levelUp();
    }
  }

  private createCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.id = 'gameCanvas';
    canvas.style.display = 'block';
    canvas.style.margin = '0 auto';
    canvas.style.border = '2px solid #fff';
    canvas.style.borderRadius = '10px';
    canvas.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
    return canvas;
  }

  private setupCanvas(): void {
    const container = document.getElementById('app');
    if (container) {
      container.appendChild(this.canvas);
      this.resizeCanvas();
    }

    // 리사이즈 이벤트 리스너
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  private resizeCanvas(): void {
    const maxWidth = Math.min(window.innerWidth - 40, 800);
    const maxHeight = Math.min(window.innerHeight - 120, 600);
    
    this.canvas.width = maxWidth;
    this.canvas.height = maxHeight;
  }

  private createUI(): void {
    const container = document.getElementById('app');
    if (!container) return;

    // 게임 UI 생성
    const uiHTML = `
      <div id="gameUI" style="
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 20px;
        color: white;
        font-size: 18px;
        font-weight: bold;
        z-index: 100;
      ">
        <div>점수: <span id="score">0</span></div>
        <div>레벨: <span id="level">1</span></div>
        <button id="pauseBtn" style="
          background: #4CAF50;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
        ">일시정지</button>
      </div>

      <div id="instructions" style="
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        color: white;
        text-align: center;
        font-size: 14px;
        z-index: 100;
      ">
        <p>🎮 클릭해서 게임을 플레이하세요!</p>
        <p>스페이스바: 일시정지 | ESC: 게임 종료</p>
      </div>
    `;

    container.insertAdjacentHTML('beforeend', uiHTML);
  }

  private setupEventListeners(): void {
    // 키보드 이벤트
    document.addEventListener('keydown', (e) => {
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          this.pause();
          break;
        case 'Escape':
          this.stop();
          break;
      }
    });

    // 마우스 클릭 이벤트 (게임 상호작용)
    document.addEventListener('click', (e) => {
      if (e.target === this.canvas) {
        this.handleCanvasClick(e);
      }
    });

    // 일시정지 버튼
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.id === 'pauseBtn') {
        this.pause();
        target.textContent = this.gameState.isPaused ? '재개' : '일시정지';
      }
    });
  }

  private handleCanvasClick(e: MouseEvent): void {
    if (!this.gameState.isPlaying || this.gameState.isPaused) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 간단한 점수 추가 로직 (클릭한 위치에 따라)
    this.addScore(10);
    this.createClickEffect(x, y);
  }

  private createClickEffect(x: number, y: number): void {
    // 클릭 이펙트 생성
    const effect = {
      x,
      y,
      radius: 5,
      opacity: 1,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`
    };

    // 간단한 애니메이션
    const animate = () => {
      this.ctx.save();
      this.ctx.globalAlpha = effect.opacity;
      this.ctx.fillStyle = effect.color;
      this.ctx.beginPath();
      this.ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();

      effect.radius += 2;
      effect.opacity -= 0.02;
    };

    // 몇 프레임 동안 이펙트 실행
    let frameCount = 0;
    const maxFrames = 30;
    const effectLoop = () => {
      if (frameCount < maxFrames && effect.opacity > 0) {
        animate();
        frameCount++;
        requestAnimationFrame(effectLoop);
      }
    };
    effectLoop();
  }

  private gameLoop(currentTime: number): void {
    if (!this.gameState.isPlaying || this.gameState.isPaused) return;

    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;

    this.update(deltaTime);
    this.render();

    this.animationId = requestAnimationFrame((time) => this.gameLoop(time));
  }

  private update(deltaTime: number): void {
    // 게임 로직 업데이트
    // TODO: 여기에 구체적인 게임 로직 구현
  }

  private render(): void {
    // 화면 지우기
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 배경 그라디언트
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    gradient.addColorStop(0, '#1e3c72');
    gradient.addColorStop(1, '#2a5298');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // 게임 요소들 렌더링
    this.renderGameElements();
  }

  private renderGameElements(): void {
    // 중앙에 게임 제목 표시
    this.ctx.save();
    this.ctx.fillStyle = 'white';
    this.ctx.font = 'bold 32px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('토스 게임 챌린지', this.canvas.width / 2, this.canvas.height / 2 - 50);

    this.ctx.font = '16px Arial';
    this.ctx.fillText('클릭해서 점수를 획득하세요!', this.canvas.width / 2, this.canvas.height / 2);

    // 게임 통계 표시
    this.ctx.font = '14px Arial';
    this.ctx.fillText(`현재 점수: ${this.gameState.score} | 레벨: ${this.gameState.level}`, 
                     this.canvas.width / 2, this.canvas.height / 2 + 50);
    this.ctx.restore();
  }

  private updateScoreDisplay(): void {
    const scoreElement = document.getElementById('score');
    const levelElement = document.getElementById('level');
    
    if (scoreElement) scoreElement.textContent = this.gameState.score.toString();
    if (levelElement) levelElement.textContent = this.gameState.level.toString();
  }

  private levelUp(): void {
    console.log(`🎉 레벨 ${this.gameState.level}로 업그레이드!`);
    
    // 축하 이펙트
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // 레벨업 알림
    this.showLevelUpNotification();
  }

  private showLevelUpNotification(): void {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px 40px;
      border-radius: 10px;
      font-size: 24px;
      font-weight: bold;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      z-index: 1000;
      animation: levelUpAnimation 2s ease-out;
    `;
    
    notification.innerHTML = `
      <div style="text-align: center;">
        <div style="font-size: 48px; margin-bottom: 10px;">🎉</div>
        <div>레벨 업!</div>
        <div style="font-size: 18px; margin-top: 10px;">레벨 ${this.gameState.level}</div>
      </div>
    `;

    // CSS 애니메이션 추가
    if (!document.getElementById('levelUpStyle')) {
      const style = document.createElement('style');
      style.id = 'levelUpStyle';
      style.textContent = `
        @keyframes levelUpAnimation {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
          50% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // 2초 후 알림 제거
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 2000);
  }
}
