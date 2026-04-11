const { defineConfig } = require("cypress");
const dotenv = require('dotenv');
const path = require('path');

// 1. Carrega o arquivo .env.dev
dotenv.config({ path: path.resolve(__dirname, './.env.dev') }); 

module.exports = defineConfig({
  reporter: 'cypress-multi-reporters',
  reporterOptions: {
    reporterEnabled: 'cypress-mochawesome-reporter, mocha-junit-reporter',
    mochaJunitReporterReporterOptions:{
      mochaFile: 'cypress/reports/junit/results-[hash].xml'
    }, cypressMochawesomeReporterReporterOptions: {
      charts: true,
      reportPageTitle: 'Relatório de Testes',
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false
    }
  },
  allowCypressEnv: true,
  chromeWebSecurity: false,
  e2e: {
    baseUrl: "https://www.saucedemo.com/",
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      // implement node event listeners here
    },
  },
   env: {
    username: process.env.USER_APP,
    password: process.env.PASSWORD,
    
  },
});
