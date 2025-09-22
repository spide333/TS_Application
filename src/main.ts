import './style.css';
import { Game } from './game/Game';

class App {
  private game: Game | null = null;

  constructor() {
    this.init();
  }

  private async init(): Promise<void> {
    try {
      // 로딩 화면 제거
      const loadingElement = document.getElementById('loading');
      if (loadingElement) {
        loadingElement.style.display = 'none';
      }

      // 게임 초기화
      this.game = new Game();
      await this.game.init();
      this.game.start();

      console.log('🎮 토스 게임 챌린지가 시작되었습니다!');
    } catch (error) {
      console.error('게임 초기화 중 오류가 발생했습니다:', error);
      this.showError('게임을 시작할 수 없습니다. 페이지를 새로고침해주세요.');
    }
  }

  private showError(message: string): void {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = `
        <div style="
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          color: white;
          text-align: center;
          padding: 20px;
        ">
          <div>
            <h1 style="margin-bottom: 20px;">⚠️ 오류</h1>
            <p>${message}</p>
          </div>
        </div>
      `;
    }
  }
}

// 앱 시작
new App();
