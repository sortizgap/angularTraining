# Angular Training

This repository contains a minimal Angular (v18) application scaffolded manually without using the Angular CLI generator, suitable for development and learning.

## Prerequisites
- Node.js 18 or later (recommend LTS)
- npm 9+

## Install dependencies
```
npm install
```

## Run the dev server
```
npm start
```
Then open your browser at http://localhost:4200/.

## Build for production
```
npm run build
```
The output will be in dist/angular-training.

## Project structure
- angular.json — Angular workspace and build configuration
- package.json — Dependencies and npm scripts
- tsconfig*.json — TypeScript configuration
- src/ — Application source code
  - main.ts — Bootstraps the standalone AppComponent
  - app/app.component.ts — Root component
  - app/signals-demo.component.ts — Standalone component with a brief explanation and live demo of Angular Signals
  - app/ng-content-demo/ — NgContentDemoModule with multiple components and a demo page explaining ng-content
    - ng-content-demo.module.ts — Angular NgModule bundling demo components
    - ng-content-demo-page.component.ts — Page that showcases usage of ng-content patterns
    - parts/basic-slot.component.ts — Simple <ng-content> example
    - parts/multi-slot-card.component.ts — Multiple slots via select
    - parts/content-queries.component.ts — Using @ContentChild to detect projected content and show fallbacks
  - app/ng-template-demo/ — NgTemplateDemoModule with a page explaining ng-template and how it differs from ng-content
    - ng-template-demo.module.ts — Angular NgModule for the demo page (imports FormsModule and NgContentDemoModule)
    - ng-template-demo-page.component.ts — Demonstrates ng-template basics, ngTemplateOutlet with context, *ngIf sugar, and contrasts with ng-content by reusing MultiSlotCardComponent
  - index.html — Host page
  - styles.css — Global styles
  - assets/ — Static assets
# Angular Training

This repository contains a minimal Angular (v18) application scaffolded manually without using the Angular CLI generator, suitable for development and learning.

## Prerequisites
- Node.js 18 or later (recommend LTS)
- npm 9+

## Install dependencies
```
npm install
```

## Run the dev server
```
npm start
```
Then open your browser at http://localhost:4200/.


## Project structure
- angular.json — Angular workspace and build configuration
- package.json — Dependencies and npm scripts
- tsconfig*.json — TypeScript configuration
- src/ — Application source code
  - main.ts — Bootstraps the standalone AppComponent
  - app/app.component.ts — Root component
  - app/signals-demo.component.ts — Standalone component with a brief explanation and live demo of Angular Signals
  - app/ng-content-demo/ — NgContentDemoModule with multiple components and a demo page explaining ng-content
    - ng-content-demo.module.ts — Angular NgModule bundling demo components
    - ng-content-demo-page.component.ts — Page that showcases usage of ng-content patterns
    - parts/basic-slot.component.ts — Simple <ng-content> example
    - parts/multi-slot-card.component.ts — Multiple slots via select
    - parts/content-queries.component.ts — Using @ContentChild to detect projected content and show fallbacks
  - app/ng-template-demo/ — NgTemplateDemoModule with a page explaining ng-template and how it differs from ng-content
    - ng-template-demo.module.ts — Angular NgModule for the demo page (imports FormsModule and NgContentDemoModule)
    - ng-template-demo-page.component.ts — Demonstrates ng-template basics, ngTemplateOutlet with context, *ngIf sugar, and contrasts with ng-content by reusing MultiSlotCardComponent
  - index.html — Host page
  - styles.css — Global styles
  - assets/ — Static assets

## How do you declare a variable in Angular HTML templates?
You can create variables in Angular templates in a few different ways, depending on what you need them for. Here are the most common patterns with short examples.

1) Template reference variables (DOM references)
- What: A reference to a DOM element, component, or directive instance in the template.
- How: Prefix the name with # on an element.
- Scope: Available in the element’s subtree.
Example:
```
<input #nameInput placeholder="Your name">
<button (click)="greet(nameInput.value)">Greet</button>
```

2) Variables from structural directive microsyntax
- What: Local variables exposed by directives like *ngFor, and aliases created with as.
- How: Use let and the directive’s built-in context variables.
Examples:
```
<ul>
  <li *ngFor="let item of items; let i = index; let first = first">
    {{ i }} — {{ item }} — first: {{ first }}
  </li>
</ul>

<!-- Alias the value of an expression -->
<div *ngIf="user as u">
  Hello {{ u.name }}
</div>
```

3) Variables inside ng-template via let- syntax
- What: Declare variables that receive values from the template context when the template is instantiated.
- How: Use let-name (for $implicit use let-name without =), or map names with let-name="contextProp".
Example (this repo already demonstrates this in app/ng-template-demo/ng-template-demo-page.component.ts):
```
<ng-template #box let-msg="message">
  <div>Template says: {{ msg }}</div>
</ng-template>

<!-- Provide context when rendering -->
<div [ngTemplateOutlet]="box" [ngTemplateOutletContext]="{ message: 'Hello from context!' }"></div>
```

4) New Angular control flow (@if, @for, @switch) and @let (Angular v18)
- What: Modern template syntax that also lets you bind a value to a local variable using @let.
- How: Use @let name = expression; then reference name below it within the same block.
Example:
```
@if (user) {
  @let fullName = user.first + ' ' + user.last;
  <p>Welcome, {{ fullName }}!</p>
}
```

Quick tips
- #var is for referencing elements/components.
- let varName and as are for structural directive contexts.
- ng-template lets you define and re-use chunks of template with context variables.
- With Angular v18+, @let is the easiest way to compute and reuse a value within a block.

See also
- src/app/ng-template-demo/ng-template-demo-page.component.ts — shows #box, let- variables, and passing context.
- Angular docs: Template reference variables, Structural directives microsyntax, and Angular control flow.


## How to send information to an ng-template
You pass data into an ng-template by supplying a context object when you instantiate the template, typically using ngTemplateOutlet. Inside the template, declare local variables with let- to read values from that context.

Basic pattern
```
<!-- Define a template that expects context -->
<ng-template #tpl let-msg="message">
  <p>{{ msg }}</p>
</ng-template>

<!-- Instantiate it somewhere, providing context -->
<div [ngTemplateOutlet]="tpl"
     [ngTemplateOutletContext]="{ message: 'Hello from context!' }"></div>
```

Using $implicit (shorthand)
```
<!-- If you bind $implicit, capture it with let-name (no = ) -->
<ng-template #userTpl let-user>
  <p>User: {{ user.name }}</p>
</ng-template>

<div [ngTemplateOutlet]="userTpl"
     [ngTemplateOutletContext]="{ $implicit: { name: 'Ana' } }"></div>
```

Multiple values in context
```
<ng-template #statsTpl let-user let-count="count">
  <p>{{ user.name }} — visits: {{ count }}</p>
</ng-template>

<div [ngTemplateOutlet]="statsTpl"
     [ngTemplateOutletContext]="{ $implicit: { name: 'Ben' }, count: 7 }"></div>
```

Notes and tips
- let-x binds the $implicit value; let-x="prop" binds a named property from the context object.
- The context only exists inside that template instance; it doesn’t mutate your component state.
- You can reuse the same template many times with different context objects.
- Structural directives (e.g., *ngIf, *ngFor) also use implicit ng-template and pass a context (e.g., *ngFor exposes index, first, etc.).

See it live in this repo
- src/app/ng-template-demo/ng-template-demo-page.component.ts — includes examples showing named context and $implicit with repeated instantiation.
