(function () {
  "use strict";

  angular.module("sfTodoApp").controller("TodoController", TodoController);

  TodoController.$inject = ["$route", "TaskStorage", "$window"];

  /**
   * @ngdoc controller
   * @name TodoController
   * @description
   * Controller for the main application view.
   * It loads tasks from local storage and provides methods for managing tasks.
   */

  function TodoController($route, TaskStorage, $window) {
    var vm = this;

    vm.tasks = TaskStorage.load();
    vm.newTask = {};
    vm.currentFilter = getFilterFromRoute(
      $route.current && $route.current.originalPath
    );

    vm.filterFn = function (task) {
      if (vm.currentFilter === "active") {
        return !task.completed;
      }
      if (vm.currentFilter === "completed") {
        return task.completed;
      }
      return true;
    };

    vm.addTask = function (task, form) {
      if (!task || !task.title) {
        if (form) {
          form.title.$setTouched();
        }
        return;
      }

      var newTask = {
        id: Date.now(),
        title: task.title,
        description: task.description || "",
        completed: false,
      };
      vm.tasks.push(newTask);
      TaskStorage.save(vm.tasks);
      vm.resetNewTask();

      if (form) {
        form.$setPristine();
        form.$setUntouched();
      }
    };

    vm.resetNewTask = function () {
      vm.newTask = {};
    };

    vm.deleteTask = function (task) {
      var ok = $window.confirm("Are you sure you want to delete this task?");
      if (!ok) {
        return;
      }

      var idx = vm.tasks.indexOf(task);
      if (idx > -1) {
        vm.tasks.splice(idx, 1);
        TaskStorage.save(vm.tasks);
      }
    };

    vm.toggleCompleted = function (task) {
      task.completed = !task.completed;
      TaskStorage.save(vm.tasks);
    };

    vm.updateTask = function (task, updated) {
      // updated is passed from directive
      task.title = updated.title;
      task.description = updated.description;
      TaskStorage.save(vm.tasks);
    };

    vm.moveUp = function (task) {
      var idx = vm.tasks.indexOf(task);
      if (idx > 0) {
        swap(vm.tasks, idx, idx - 1);
        TaskStorage.save(vm.tasks);
      }
    };

    vm.moveDown = function (task) {
      var idx = vm.tasks.indexOf(task);
      if (idx > -1 && idx < vm.tasks.length - 1) {
        swap(vm.tasks, idx, idx + 1);
        TaskStorage.save(vm.tasks);
      }
    };

    function swap(arr, i, j) {
      var temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }

    function getFilterFromRoute(path) {
      // path can be '/', '/active', '/completed'
      if (!path || path === "/") {
        return "all";
      }
      if (path.indexOf("active") !== -1) {
        return "active";
      }
      if (path.indexOf("completed") !== -1) {
        return "completed";
      }
      return "all";
    }
  }
})();
