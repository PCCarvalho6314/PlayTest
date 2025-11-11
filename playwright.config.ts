import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000, // Tempo limite para cada teste
  retries: 2, // Número de tentativas em caso de falha
  reporter: [['html', { outputFolder: 'reports/html' }]], // Relatórios em HTML
  use: {
    headless: true, // Executar testes em modo headless
    baseURL: 'https://login.salesforce.com', // URL base
    screenshot: 'only-on-failure', // Captura de tela apenas em falhas
    video: 'retain-on-failure', // Gravação de vídeo em falhas
  },
});
