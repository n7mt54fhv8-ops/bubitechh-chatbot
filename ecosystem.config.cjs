module.exports = {
  apps: [
    {
      name: "bubitechh-chatbot",
      script: "server.js",
      env: {
        NODE_ENV: "production",
        HOST: "0.0.0.0",
        PORT: "3001",
        PUBLIC_BASE_URL: "https://chatbot.bubitechh.com"
      }
    }
  ]
};

