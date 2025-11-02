/* global describe, it, beforeEach, inject, module, expect */

describe("Directive: sfTodoItem", function () {
  var $compile, $rootScope;

  beforeEach(module("sfTodoApp"));

  // load the directive template via ng-html2js
  beforeEach(module("templates"));

  beforeEach(inject(function (_$compile_, _$rootScope_) {
    $compile = _$compile_;
    $rootScope = _$rootScope_;
  }));

  function createDirective(scopeProps) {
    var scope = $rootScope.$new(true);
    angular.extend(scope, scopeProps || {});

    var elementHtml =
      "<sf-todo-item " +
      'task="task" ' +
      'on-toggle="onToggle(task)" ' +
      'on-delete="onDelete(task)" ' +
      'on-save="onSave(task, updated)" ' +
      'on-move-up="onMoveUp(task)" ' +
      'on-move-down="onMoveDown(task)">' +
      "</sf-todo-item>";

    var element = $compile(elementHtml)(scope);
    scope.$digest();
    return { scope: scope, element: element };
  }

  it("should render task title", function () {
    var d = createDirective({
      task: { title: "My task", description: "D", completed: false },
      onToggle: angular.noop,
      onDelete: angular.noop,
      onSave: angular.noop,
      onMoveUp: angular.noop,
      onMoveDown: angular.noop,
    });

    expect(d.element[0].querySelector(".title").textContent).toBe("My task");
  });

  it("should call onDelete when delete button clicked", function () {
    var spy = jasmine.createSpy("onDelete");

    var d = createDirective({
      task: { id: 1, title: "Task 1" },
      onDelete: spy,
      onToggle: angular.noop,
      onSave: angular.noop,
      onMoveUp: angular.noop,
      onMoveDown: angular.noop,
    });

    var btn = d.element[0].querySelector(".actions .icon-btn:nth-child(2)");
    // actions: edit(1), delete(2), up(3), down(4)
    btn.click();
    d.scope.$digest();

    expect(spy).toHaveBeenCalled();
    // and it should pass the task
    expect(spy.calls.mostRecent().args[0]).toEqual(d.scope.task);
  });

  it("should enter edit mode and call onSave on submit", function () {
    var saveSpy = jasmine.createSpy("onSave");

    var d = createDirective({
      task: { id: 1, title: "Old title", description: "Old d" },
      onSave: saveSpy,
      onDelete: angular.noop,
      onToggle: angular.noop,
      onMoveUp: angular.noop,
      onMoveDown: angular.noop,
    });

    // click edit
    var editBtn = d.element[0].querySelector(".actions .icon-btn:nth-child(1)");
    editBtn.click();
    d.scope.$digest();

    // now form inputs should be present
    var input = d.element[0].querySelector(".edit-title");
    input.value = "New title";
    // update ng-model
    angular.element(input).triggerHandler("input");

    // submit the form
    var form = d.element[0].querySelector("form");
    angular.element(form).triggerHandler("submit");

    d.scope.$digest();

    expect(saveSpy).toHaveBeenCalled();
    var passed = saveSpy.calls.mostRecent().args[1]; // (task, updated)
    expect(passed.title).toBe("New title");
  });
});
