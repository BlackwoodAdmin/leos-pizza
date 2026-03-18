export default {
  apps: [{
    name: 'app',
    script: 'dist/server/index.js',
    interpreter: 'node',
    env: {
      NODE_ENV: 'production'
    }
  }]
};
