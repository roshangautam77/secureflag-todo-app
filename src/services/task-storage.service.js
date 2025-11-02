(function () {
  "use strict";

  angular.module("sfTodoApp").factory("TaskStorage", TaskStorage);

  TaskStorage.$inject = ["$window"];

  /**
   * @ngdoc service
   * @name TaskStorage
   * @description
   * Service that provides methods for loading and saving tasks from local storage.
   * It uses $window.localStorage to store the tasks in the browser.
   * The tasks are saved as a JSON string in an array.
   * The service loads the tasks from local storage on initialization and saves them to local storage when the save method is called.
   */

  function TaskStorage($window) {
    var STORAGE_KEY = "sf_todo_tasks_v1";

    return {
      load: load,
      save: save,
    };

    function load() {
      var raw = $window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      try {
        var parsed = JSON.parse(raw);
        if (angular.isArray(parsed)) {
          return parsed;
        }
        return [];
      } catch (e) {
        return [];
      }
    }

    function save(tasks) {
      // keep it small
      $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks || []));
    }
  }
})();
