const { defineConfig } = require('cypress');
const baseConfig = require('./cypress.config') 

const e2e = {
    baseUrl: "https://www.dev.ambiente.com/",
    env: {
        username: "dev-sauce",
        password: "dev-sauce123",
    }
}

module.exports = defineConfig({
    ...baseConfig,
    e2e
})
