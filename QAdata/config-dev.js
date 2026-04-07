const { defineConfig } = require('cypress');
const dotenv = require('dotenv');
const path = require('path');

// 1. Carrega o arquivo .env.dev
dotenv.config({ path: path.resolve(__dirname, './.env.dev') });

module.exports = defineConfig({
  // 2. O objeto 'env' deve ficar aqui, no nível principal
  env: {
    username: process.env.USER_APP || process.env.USER, // Evite apenas 'USER' devido ao Windows/Linux
    password: process.env.PASSWORD,
  },
  
  e2e: {
    baseUrl: process.env.BASE_URL,
    setupNodeEvents(on, config) {
      // Implementações de plugins
      return config;
    },
  },
});