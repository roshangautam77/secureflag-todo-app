(function () {
  "use strict";

  angular.module("sfTodoApp", ["ngRoute"]).config([
    "$routeProvider",
    "$locationProvider",
    function ($routeProvider, $locationProvider) {
      $routeProvider
        .when("/", {
          templateUrl: "templates/todo-list.html",
          controller: "TodoController",
          controllerAs: "vm",
        })
        .when("/active", {
          templateUrl: "templates/todo-list.html",
          controller: "TodoController",
          controllerAs: "vm",
        })
        .when("/completed", {
          templateUrl: "templates/todo-list.html",
          controller: "TodoController",
          controllerAs: "vm",
        })
        .otherwise({
          redirectTo: "/",
        });

      // Optional: keep #! if you like; SPA-friendly for legacy
      $locationProvider.hashPrefix("");
    },
  ]);
})();
