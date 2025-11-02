// karma.conf.js
module.exports = function (config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine"],
    files: [
      "node_modules/angular/angular.js",
      "node_modules/angular-route/angular-route.js",
      "node_modules/angular-mocks/angular-mocks.js",

      "src/**/*.js",
      "src/**/*.html", // for templates if using ng-html2js (optional)
      "test/**/*.spec.js",
    ],
    preprocessors: {
      "src/**/*.html": ["ng-html2js"],
    },
    ngHtml2JsPreprocessor: {
      // strip src/ prefix
      stripPrefix: "src/",
      moduleName: "templates",
    },
    reporters: ["progress"],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ["ChromeHeadless"],
    singleRun: false,
    concurrency: Infinity,
  });
};
