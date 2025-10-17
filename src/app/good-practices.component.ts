import { Component } from '@angular/core';

@Component({
  selector: 'app-good-practices',
  standalone: true,
  template: `
    <section style="margin-top: 1.5rem; padding: 1rem; border: 1px solid #ddd; border-radius: 8px; background: #fafafa;">
      <h2 style="margin-top:0">Angular Good Practices</h2>

      <ul style="line-height:1.6; padding-left: 1rem;">
        <li><strong>Use Standalone Components</strong> for feature isolation and simpler imports where appropriate.</li>
        <li><strong>Prefer OnPush-like patterns</strong> (signals/computed or push pipe) and immutable data to reduce change detection work.</li>
        <li><strong>Typed APIs</strong>: leverage strict TypeScript settings, typed forms, and explicit interfaces.</li>
        <li><strong>Smart vs. Presentational</strong>: keep containers thin (data fetching/state) and components dumb (inputs/outputs) when composition grows.</li>
        <li><strong>Signals and RxJS interop</strong>: use signals for local UI state and RxJS for async streams; convert between them thoughtfully.</li>
        <li><strong>TrackBy in ngFor</strong> to avoid excessive DOM churn.</li>
        <li><strong>Unsubscribe</strong> when using manual subscriptions (or use takeUntilDestroyed/AsyncPipe).</li>
        <li><strong>Accessibility</strong>: semantic HTML, ARIA when needed, focus management for dialogs/menus.</li>
        <li><strong>Routing structure</strong>: lazy-load features, route guards/resolvers where suitable.</li>
        <li><strong>Folder structure</strong>: group by feature; colocate components, services, and tests.</li>
      </ul>

      <h3 style="margin:1rem 0 .25rem;">Performance — do</h3>
      <ul style="line-height:1.6; padding-left: 1rem;">
        <li><strong>Use OnPush-like CD</strong>: prefer signals/computed or ChangeDetectionStrategy.OnPush to limit checks.</li>
        <li><strong>Immutable updates</strong>: replace arrays/objects instead of mutating; helps trackBy and CD.</li>
        <li><strong>trackBy for ngFor</strong>: provide a stable id-based trackBy to minimize DOM re-renders.</li>
        <li><strong>Async data</strong>: prefer <code>async</code> pipe or <code>toSignal()</code> over manual subscribe; auto-unsubscribes.</li>
        <li><strong>Memoize derived values</strong>: use <code>computed()</code> or pure pipes for expensive derivations.</li>
        <li><strong>Defer/lazy-load</strong> heavy features, routes, or components; use Angular <code ngNonBindable>&#64;defer</code> where suitable.</li>
        <li><strong>Virtualize large lists</strong> and paginate server-side when data is big.</li>
        <li><strong>Cache</strong> HTTP results where appropriate (e.g., shareReplay) and enable server/browser caching.</li>
        <li><strong>Avoid global listeners</strong>: scope event handlers; use <code>passive</code> listeners for scroll/touch when safe.</li>
        <li><strong>Measure</strong>: use Angular DevTools, Performance tab, and profiler marks before/after changes.</li>
      </ul>

      <h3 style="margin:1rem 0 .25rem;">Performance — avoid</h3>
      <ul style="line-height:1.6; padding-left: 1rem;">
        <li><strong>Don’t bind heavy functions</strong> directly in templates (e.g., sorting/filtering); precompute in component.</li>
        <li><strong>Don’t mutate inputs</strong> or shared state; it breaks predictability and forces re-renders.</li>
        <li><strong>Avoid needless subscriptions</strong>; prefer async pipe/signals, and always unsubscribe if you must subscribe.</li>
        <li><strong>Avoid creating new objects</strong> in templates (e.g., <code ngNonBindable>[style]="&#123;...&#125;"</code>) each change detection tick.</li>
        <li><strong>Avoid huge component trees</strong> inside one view; split into smaller components with clear inputs/outputs.</li>
        <li><strong>Don’t fetch on every change</strong>; debounce/throttle user input and cache results when valid.</li>
        <li><strong>Don’t load everything upfront</strong>; lazy-load routes and heavy dependencies.
        </li>
      </ul>

      <p style="color:#666; font-size: 0.95rem; margin-top:1rem;">Keep it simple and measurable—optimize where it matters, guided by real profiling data.</p>
    </section>
  `
})
export class GoodPracticesComponent {}
