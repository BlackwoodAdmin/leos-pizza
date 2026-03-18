module.exports = {
  apps: [{
    name: 'app',
    script: 'dist/server/index.js',
    interpreter: 'node',
    instances: 1,
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    listen_timeout: 8000,
    kill_timeout: 5000
  }]
};
