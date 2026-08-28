module.exports = {
  apps: [
    {
      name: 'Portfolio',
      port: '9567',
      exec_mode: 'cluster',
      instances: 'max',
      script: './.output/server/index.mjs',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
}
