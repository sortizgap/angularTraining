import {Component, computed, effect, signal} from '@angular/core';
import {BehaviorSubject} from "rxjs";

@Component({
    selector: 'app-signals-demo',
    standalone: true,
    template: `
        <section
                style="margin-top: 1.5rem; padding: 1rem; border: 1px solid #ddd; border-radius: 8px; background: #fafafa;">
            <h2 style="margin-top:0">Angular Signals — Brief intro</h2>
            <p>
                Signals are a simple and explicit reactivity model introduced in Angular. A <strong>signal</strong>
                holds a value and notifies dependents when it changes. You <em>read</em> a signal by calling it like a
                function,
                and you <em>write</em> to it with <code>set()</code> or <code>update()</code>. You can derive values
                with
                <strong>computed</strong>, and run side effects with <strong>effect</strong>.
            </p>

            <div style="display:flex; gap:1rem; align-items:center; margin: 1rem 0;">
                <button (click)="decrement()">-1</button>
                <strong>Count:</strong> <span>{{ count() }}</span>
                <button (click)="increment()">+1</button>
            </div>

            <p>
                <strong>Double (computed):</strong> {{ doubleCount() }}
            </p>

            <p style="color:#666; font-size: 0.95rem;">
                Tip: Try clicking the buttons and watch both values update instantly without RxJS or manual change
                detection wiring.
            </p>
        </section>
    `
})
export class SignalsDemoComponent {
    // A writable signal holding a number
    readonly count = signal(0);
    readonly count2 = signal(1);

    countSubj = new BehaviorSubject(0)

    // A computed signal derived from count
    readonly doubleCount = computed(() => this.count() * 2);

    // An effect runs whenever its dependencies change (here: count())
    private readonly logEffect = effect(() => {
        // This will log on bootstrap and on each change
        // eslint-disable-next-line no-console
        console.log('Effect Count changed to', this.count());
        /*console.log('Effect Count2 changed to', this.count2());*/
    });

    constructor() {
        this.countSubj.subscribe((val) => {
            console.log('Subject Count changed to', val);
        })
    }

    increment() {
        this.count.update(v => v + 1);
        this.count.update(v => v + 1);
        this.count.update(v => v + 1);
        this.count2.update(v => v + 1);

        this.countSubj.next(this.countSubj.value + 1)
        this.countSubj.next(this.countSubj.value + 1)
        this.countSubj.next(this.countSubj.value + 1)
    }

    decrement() {
        this.count.update(v => v - 1);
        this.count2.update(v => v - 1);
    }
}
