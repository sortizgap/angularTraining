import { Component } from '@angular/core';
import { SignalsDemoComponent } from './signals-demo.component';
import { NgContentDemoModule } from './ng-content-demo/ng-content-demo.module';
import { NgTemplateDemoModule } from './ng-template-demo/ng-template-demo.module';
import { GoodPracticesComponent } from './good-practices.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SignalsDemoComponent, NgContentDemoModule, NgTemplateDemoModule, GoodPracticesComponent],
  template: `
      <main style="padding: 2rem; font-family: Arial, Helvetica, sans-serif;">
          <h1>Welcome to angular-training</h1>
          <p>Your Angular app is up and running!</p>

          <!-- Tab picker -->
          <nav style="display:flex; gap:.5rem; margin: 1rem 0; border-bottom:1px solid #e5e5e5;">
              <button type="button"
                      (click)="selectedTab = 'signals'"
                      [style.border]="selectedTab === 'signals' ? '1px solid #4b8bf4' : '1px solid transparent'"
                      [style.borderBottom]="selectedTab === 'signals' ? '2px solid #4b8bf4' : '2px solid transparent'"
                      [style.background]="selectedTab === 'signals' ? '#f3f8ff' : 'transparent'"
                      style="padding:.5rem .75rem; border-radius:6px 6px 0 0; cursor:pointer;">
                  Angular Signals
              </button>
              <button type="button"
                      (click)="selectedTab = 'content'"
                      [style.border]="selectedTab === 'content' ? '1px solid #4b8bf4' : '1px solid transparent'"
                      [style.borderBottom]="selectedTab === 'content' ? '2px solid #4b8bf4' : '2px solid transparent'"
                      [style.background]="selectedTab === 'content' ? '#f3f8ff' : 'transparent'"
                      style="padding:.5rem .75rem; border-radius:6px 6px 0 0; cursor:pointer;">
                  ng-content & ng-template
              </button>
              <button type="button"
                      (click)="selectedTab = 'practices'"
                      [style.border]="selectedTab === 'practices' ? '1px solid #4b8bf4' : '1px solid transparent'"
                      [style.borderBottom]="selectedTab === 'practices' ? '2px solid #4b8bf4' : '2px solid transparent'"
                      [style.background]="selectedTab === 'practices' ? '#f3f8ff' : 'transparent'"
                      style="padding:.5rem .75rem; border-radius:6px 6px 0 0; cursor:pointer;">
                  Good Practices
              </button>
          </nav>

          <!-- Panels -->
          @if (selectedTab === 'signals') {
              <section>
                  <app-signals-demo></app-signals-demo>
              </section>
          } @else if (selectedTab === 'content') {
              <section>
                  <app-ng-content-demo-page></app-ng-content-demo-page>
                  <app-ng-template-demo-page></app-ng-template-demo-page>
              </section>
          } @else {
              <section>
                  <app-good-practices></app-good-practices>
              </section>
          }
      </main>
  `
})
export class AppComponent {
  selectedTab: 'signals' | 'content' | 'practices' = 'signals';
}
