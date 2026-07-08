module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular/build'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('@angular/build').karmaBuilder,
    ],
    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox', '--disable-dev-shm-usage']
      }
    },
    singleRun: true,
    restartOnFileChange: false,
    client: {
      clearContext: false
    },
    files: ['src/test.ts', 'src/**/*.spec.ts'],
    preprocessors: {
      'src/**/*.ts': ['@angular/build']
    },
    reporters: ['progress'],
  });
};
