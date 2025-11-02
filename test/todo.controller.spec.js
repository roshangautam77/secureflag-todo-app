/* global describe, it, beforeEach, inject, expect, module, spyOn */

describe("TodoController", function () {
  var $controller, TaskStorage, $window;

  beforeEach(module("sfTodoApp"));

  beforeEach(inject(function (_$controller_, _TaskStorage_, _$window_) {
    $controller = _$controller_;
    TaskStorage = _TaskStorage_;
    $window = _$window_;
  }));

  it("should add a task", function () {
    spyOn(TaskStorage, "load").and.returnValue([]);
    spyOn(TaskStorage, "save");

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    ctrl.addTask({ title: "Hello" });
    expect(ctrl.tasks.length).toBe(1);
    expect(ctrl.tasks[0].title).toBe("Hello");
    expect(TaskStorage.save).toHaveBeenCalled();
  });

  it("should NOT add task when title missing", function () {
    spyOn(TaskStorage, "load").and.returnValue([]);
    spyOn(TaskStorage, "save");

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    ctrl.addTask({}); // no title
    expect(ctrl.tasks.length).toBe(0);
    expect(TaskStorage.save).not.toHaveBeenCalled();
  });

  it("should filter active tasks when route is /active", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "A", completed: false },
      { id: 2, title: "B", completed: true },
    ]);

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/active" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    var result = ctrl.tasks.filter(ctrl.filterFn);
    expect(result.length).toBe(1);
    expect(result[0].title).toBe("A");
  });

  it("should filter completed tasks when route is /completed", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "A", completed: false },
      { id: 2, title: "B", completed: true },
    ]);

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/completed" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    var result = ctrl.tasks.filter(ctrl.filterFn);
    expect(result.length).toBe(1);
    expect(result[0].title).toBe("B");
  });

  it("should toggle completed", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "A", completed: false },
    ]);
    spyOn(TaskStorage, "save");

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    var task = ctrl.tasks[0];
    ctrl.toggleCompleted(task);
    expect(task.completed).toBe(true);
    expect(TaskStorage.save).toHaveBeenCalled();
  });

  it("should delete task only after confirmation", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "A", completed: false },
    ]);
    spyOn(TaskStorage, "save");
    spyOn($window, "confirm").and.returnValue(true);

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    ctrl.deleteTask(ctrl.tasks[0]);
    expect(ctrl.tasks.length).toBe(0);
    expect(TaskStorage.save).toHaveBeenCalled();
  });

  it("should NOT delete task when confirmation is cancelled", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "A", completed: false },
    ]);
    spyOn(TaskStorage, "save");
    spyOn($window, "confirm").and.returnValue(false);

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    ctrl.deleteTask(ctrl.tasks[0]);
    expect(ctrl.tasks.length).toBe(1);
    expect(TaskStorage.save).not.toHaveBeenCalled();
  });

  it("should update task", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "Old", description: "D", completed: false },
    ]);
    spyOn(TaskStorage, "save");

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    var task = ctrl.tasks[0];
    ctrl.updateTask(task, { title: "New", description: "New desc" });

    expect(task.title).toBe("New");
    expect(task.description).toBe("New desc");
    expect(TaskStorage.save).toHaveBeenCalled();
  });

  it("should move task up", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "First" },
      { id: 2, title: "Second" },
    ]);
    spyOn(TaskStorage, "save");

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    var second = ctrl.tasks[1];
    ctrl.moveUp(second);

    expect(ctrl.tasks[0].id).toBe(2);
    expect(ctrl.tasks[1].id).toBe(1);
    expect(TaskStorage.save).toHaveBeenCalled();
  });

  it("should move task down", function () {
    spyOn(TaskStorage, "load").and.returnValue([
      { id: 1, title: "First" },
      { id: 2, title: "Second" },
    ]);
    spyOn(TaskStorage, "save");

    var ctrl = $controller("TodoController", {
      $route: { current: { originalPath: "/" } },
      TaskStorage: TaskStorage,
      $window: $window,
    });

    var first = ctrl.tasks[0];
    ctrl.moveDown(first);

    expect(ctrl.tasks[0].id).toBe(2);
    expect(ctrl.tasks[1].id).toBe(1);
    expect(TaskStorage.save).toHaveBeenCalled();
  });
});
