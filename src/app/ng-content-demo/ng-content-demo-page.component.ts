import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-content-demo-page',
  template: `
    <section>
      <h2>Understanding ng-content (Content Projection)</h2>
      <p>
        Content projection lets you pass markup from a parent component into a child component's template. Below are a
        few common patterns you will use in real apps.
      </p>

      <h3 style="margin-top:1.5rem;">1) Basic single slot</h3>
      <p>A child renders whatever is projected into its default slot via <code>&lt;ng-content&gt;</code>.</p>
      <app-basic-slot>
        <p>This paragraph is projected into the <strong>default slot</strong> of the card.</p>
      </app-basic-slot>

      <h3 style="margin-top:1.5rem;">2) Multiple named slots</h3>
      <p>
        Using <code>select</code> on <code>&lt;ng-content&gt;</code> you can define named areas for title, body and actions.
      </p>
      <app-multi-slot-card>
        <div card-title>Projected Title</div>
        <div>
          This is the <em>body</em> content in the default slot.
        </div>
        <button card-actions (click)="onActionClick()">Action</button>
      </app-multi-slot-card>

      <h3 style="margin-top:1.5rem;">3) Content queries and fallbacks</h3>
      <p>
        With <code>&#64;ContentChild</code> you can detect if a caller provided certain content and optionally show a
        fallback when it is missing.
      </p>
      <div style="display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); align-items: start;">
        <app-content-queries>
          <h3 header>Projected Header</h3>
          <div>Body with header present.</div>
        </app-content-queries>

        <app-content-queries>
          <div>Body without header — component will show a fallback header.</div>
        </app-content-queries>
      </div>
    </section>
  `
})
export class NgContentDemoPageComponent {
  onActionClick() {
    // eslint-disable-next-line no-console
    console.log('Action clicked');
  }
}
