/* global describe, it, beforeEach, inject, expect, module */

describe("TaskStorage service", function () {
  var TaskStorage,
    $windowMock,
    store = {};

  beforeEach(function () {
    module("sfTodoApp", function ($provide) {
      $windowMock = {
        localStorage: {
          getItem: function (key) {
            return store[key] || null;
          },
          setItem: function (key, val) {
            store[key] = val;
          },
        },
      };
      $provide.value("$window", $windowMock);
    });

    inject(function (_TaskStorage_) {
      TaskStorage = _TaskStorage_;
    });

    store = {}; // reset
  });

  it("should load empty array when nothing in storage", function () {
    var tasks = TaskStorage.load();
    expect(Array.isArray(tasks)).toBe(true);
    expect(tasks.length).toBe(0);
  });

  it("should save and load tasks", function () {
    var demo = [{ id: 1, title: "Test", completed: false }];
    TaskStorage.save(demo);
    var loaded = TaskStorage.load();
    expect(loaded.length).toBe(1);
    expect(loaded[0].title).toBe("Test");
  });
});
