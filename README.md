# SecureFlag AngularJS TODO App

Legacy-style **AngularJS 1.x** TODO application demonstrating:
- Controllers + `$scope`
- ngRoute routes (#/, #/active, #/completed) handled via hash-based URLs (default $locationProvider behaviour in AngularJS 1.x).
- Custom directive with isolate scope + DOM manipulation (focus on edit)
- LocalStorage persistence via AngularJS service/factory
- Basic Jasmine/Karma unit tests
- DI annotations compatible with minification (array style where needed)
- Keyboard-friendly add/edit (Enter to save, Esc to cancel)

---

## 1. Why AngularJS 1.x?

The assignment asked to demonstrate **comfort with legacy AngularJS patterns**. This app purposely uses:

- `angular.module(...)` to declare the app
- **Two controllers**:
  - `MainController` (uses `$scope` and holds app-level stuff)
  - `TodoController` (feature controller)
- A **custom directive** `sfTodoItem` with an **isolate scope** and a **link function** that manipulates the DOM to focus the input when editing
- **`ngRoute`** (not UI-Router) for simple 3-route filtering
- **$watch awareness**: we only watch `isEditing` in directive; list rendering uses `track by task.id` to avoid churn
- **One-time bindings** (`{{ ::main.appTitle }}`) where sensible

This mimics what you see in older, production AngularJS 1.x apps.

---

## 2. Prerequisites (Local Setup)

You might *not* have AngularJS 1.x set up in your machine. This repository ships with **everything in `package.json`** so you can do:

```bash
# 1. install dependencies
npm install

# 2. run the app (serves ./src on http://localhost:4200)
npm run start

# 3. run tests
npm run test
If you want to run tests in watch mode: npm run test:watch