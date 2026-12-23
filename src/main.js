import './style.css';
import { mountBackgroundScene } from './components/backgroundScene.js';
import { initSnowCanvas } from './components/snowCanvas.js';
import { isGateUnlocked, renderGatekeeper } from './components/gatekeeper.js';
import { renderMainApp } from './components/mainApp.js';

function bootstrap() {
  const snowCanvas = document.getElementById('snow-canvas');
  const bgScene = document.getElementById('bg-scene');
  const appContainer = document.getElementById('app');

  initSnowCanvas(snowCanvas);
  mountBackgroundScene(bgScene);

  if (isGateUnlocked()) {
    renderMainApp(appContainer);
  } else {
    renderGatekeeper(appContainer, () => {
      renderMainApp(appContainer);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

bootstrap();
