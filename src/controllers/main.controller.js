(function () {
  "use strict";

  angular.module("sfTodoApp").controller("MainController", MainController);

  MainController.$inject = ["$scope"];

  /**
   * @ngdoc controller
   * @name MainController
   * @description
   * Simple demonstration of how to use $scope in a controller.
   * It also shows how to listen to the $routeChangeSuccess event.
   */

  function MainController($scope) {
    // simple demo of $scope use
    var vm = this;
    vm.appTitle = "SecureFlag TODO App";
    $scope.$on("$routeChangeSuccess", function () {
      // no-op, just to show I know lifecycle / digest
    });
  }
})();
