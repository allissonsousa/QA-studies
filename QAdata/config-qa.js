const { defineConfig } = require('cypress');
const baseConfig = require('./cypress.config') 


const e2e = {
    baseUrl: "http://localhost:3000",
    env: {
        username: "qa-sauce",
        password: "qa-sauce123",
    }
}

module.exports = defineConfig({
    ...baseConfig,
    e2e
})
