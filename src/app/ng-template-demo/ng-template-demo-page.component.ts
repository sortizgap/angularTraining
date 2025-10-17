import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-template-demo-page',
  template: `
      <section
              style="margin-top: 2rem; padding: 1rem; border: 1px solid #ddd; border-radius: 8px; background: #f8fbff;">
          <h2 style="margin-top:0">Understanding ng-template</h2>
          <p>
              <code>&lt;ng-template&gt;</code> is an Angular element that holds a chunk of template which is
              <strong>not rendered by default</strong>. It becomes rendered only when Angular creates an embedded view
              from it,
              for example through a structural directive (like <code>*ngIf</code>, <code>*ngFor</code>) or by using
              <code>ngTemplateOutlet</code>.
          </p>

          <h3>1) Basic: it doesn’t render until used</h3>
          <p>The box below comes from an <code>ng-template</code> rendered via <code>ngTemplateOutlet</code>.</p>
          <ng-template #box let-msg="message">
              <div style="padding: .5rem 1rem; border: 1px dashed #7aa7d8; background:#eef6ff; border-radius: 6px;">
                  Template says: <strong>{{ msg }}</strong>
              </div>
          </ng-template>

          <div [ngTemplateOutlet]="box"
               [ngTemplateOutletContext]="{ $implicit: null, message: 'Hello from context!' }"></div>

          <h3 style="margin-top:1.25rem">2) Reuse with different context</h3>
          <p>We can render the same template more than once with different data:</p>
          <div style="display: grid; gap: .5rem;">
              <div [ngTemplateOutlet]="box" [ngTemplateOutletContext]="{ message: 'First render' }"></div>
              <div [ngTemplateOutlet]="box" [ngTemplateOutletContext]="{ message: 'Second render' }"></div>
          </div>

          <h3 style="margin-top:1.25rem">3) Structural directive sugar</h3>
          <p>
              Structural directives like <code>*ngIf</code> are <em>sugar</em> for wrapping your content in an implicit
              <code>&lt;ng-template&gt;</code>.
          </p>
          <label>
              <input type="checkbox" [(ngModel)]="showDetails"> Toggle details (requires FormsModule if used standalone)
          </label>
          <div *ngIf="showDetails; else hiddenBlock"
               style="margin-top:.5rem; padding:.5rem 1rem; border-radius:6px; background:#e8ffe8; border: 1px solid #9fd29f;">
              This block is shown when <code>showDetails</code> is true.
          </div>
          <ng-template #hiddenBlock>
              <div style="margin-top:.5rem; padding:.5rem 1rem; border-radius:6px; background:#fff8e6; border: 1px solid #e6c97b;">
                  Fallback rendered from <code>&lt;ng-template&gt;</code> when the condition is false.
              </div>
          </ng-template>

          <h3 style="margin-top:1.25rem">4) How it differs from ng-content</h3>
          <p>
              <code>ng-content</code> <em>projects</em> DOM that is passed from a component’s <strong>parent</strong>
              into that
              child’s template slots. It is for transcluding <em>external</em> content into a component.
              <br>
              <code>ng-template</code> is an <em>internal</em> template holder. It does not render by itself and is used
              to
              programmatically stamp out views (e.g., via <code>ngTemplateOutlet</code> or structural directives).
          </p>

          <p style="margin:.75rem 0 .25rem"><strong>Side-by-side example:</strong></p>
          <div style="display:grid; gap:1rem; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
              <div>
                  <p style="margin:.25rem 0; color:#555">Using ng-content (from previous module):</p>
                  <app-multi-slot-card>
                      <h4 card-title>Projected Title</h4>
                      <p>
                          This paragraph is <em>projected</em> into the card’s default slot using
                          <code>ng-content</code>.
                      </p>
                      <div>
                          <button>Action</button>
                      </div>
                      <div card-actions>
                          <button>Action</button>
                      </div>
                      
                  </app-multi-slot-card>
              </div>
              <div>
                  <p style="margin:.25rem 0; color:#555">Using ng-template + ngTemplateOutlet inside this component:</p>
                  <ng-template #cardBody>
                      <p>
                          This paragraph is <em>instantiated</em> from an <code>ng-template</code> via <code>ngTemplateOutlet</code>.
                      </p>
                  </ng-template>
                  <app-multi-slot-card>
                      <h4 card-title>Template-driven Title</h4>
                      <div [ngTemplateOutlet]="cardBody"></div>
                      <div card-actions>
                          <button>Ok</button>
                      </div>
                  </app-multi-slot-card>
              </div>
          </div>

          <h3 style="margin-top:1.25rem">5) Passing data to ng-template</h3>
          <p>
              You can pass data when instantiating a template via <code>[ngTemplateOutletContext]</code>. Inside the
              template, declare variables with <code>let-</code>. Use <code>let-x</code> for the <code>$implicit</code>
              value and <code>let-y="prop"</code> to bind a named property.
          </p>
          <ng-template #userTpl let-user let-count="count">
              <div style="padding:.5rem 1rem; border:1px dashed #aaa; border-radius:6px; background:#fafafa;">
                  Hello <strong>{{ user.name }}</strong> — visits: {{ count }}
              </div>
          </ng-template>
          <div style="display:grid; gap:.5rem; margin-top:.5rem;">
              <div [ngTemplateOutlet]="userTpl" [ngTemplateOutletContext]="{ $implicit: { name: 'Ana' }, count: 3 }"></div>
              <div [ngTemplateOutlet]="userTpl" [ngTemplateOutletContext]="{ $implicit: { name: 'Ben' }, count: 7 }"></div>
          </div>

          <h3 style="margin-top:1.25rem">Key takeaways</h3>
          <ul>
              <li><code>ng-content</code>: projects content from parent into child component slots.</li>
              <li><code>ng-template</code>: defines an internal, lazily-rendered view. Render with structural directives
                  or <code>ngTemplateOutlet</code>.
              </li>
              <li>They solve different problems and often complement each other.</li>
          </ul>
      </section>
  `
})
export class NgTemplateDemoPageComponent {
  showDetails = false;
}
