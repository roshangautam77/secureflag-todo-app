(function () {
  "use strict";

  angular.module("sfTodoApp").directive("sfTodoItem", sfTodoItem);

  /**
   * @ngdoc directive
   * @name sfTodoItem
   * @description
   * A directive to represent a single TODO item in the list.
   * It provides a template for the item and binds the task to the scope.
   * It also provides functions to start editing the task, cancel editing, and save the task.
   */

  function sfTodoItem() {
    return {
      restrict: "E",
      scope: {
        task: "=",
        onToggle: "&",
        onDelete: "&",
        onSave: "&",
        onMoveUp: "&",
        onMoveDown: "&",
      },
      templateUrl: "templates/todo-item.html",
      controller: [
        "$scope",
        function ($scope) {
          $scope.isEditing = false;
          $scope.editModel = {};

          $scope.startEdit = function () {
            $scope.isEditing = true;
            $scope.editModel = {
              title: $scope.task.title,
              description: $scope.task.description,
            };
          };

          $scope.cancelEdit = function () {
            $scope.isEditing = false;
          };

          $scope.saveEdit = function () {
            if (!$scope.editModel.title) {
              return;
            }
            $scope.onSave({
              task: $scope.task,
              updated: {
                title: $scope.editModel.title,
                description: $scope.editModel.description,
              },
            });
            $scope.isEditing = false;
          };
        },
      ],
      link: function (scope, element) {
        scope.$watch("isEditing", function (newVal) {
          if (newVal) {
            setTimeout(function () {
              var input = element[0].querySelector(".edit-title");
              if (input) {
                input.focus();
                input.select();
              }
            });
          }
        });
      },
    };
  }
})();
