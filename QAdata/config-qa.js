const { defineConfig } = require('cypress');
const baseConfig = require('./cypress.config') 


const e2e = {
    baseUrl: "https://www.qa.ambiente.com/",
    env: {
        username: "qa-sauce",
        password: "qa-sauce123",
    }
}

module.exports = defineConfig({
    ...baseConfig,
    e2e
})
