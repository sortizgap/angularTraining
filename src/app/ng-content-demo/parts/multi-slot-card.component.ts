import { Component } from '@angular/core';

@Component({
  selector: 'app-multi-slot-card',
  standalone: false,
  template: `
    <div style="border: 1px solid #ddd; border-radius: 8px; padding: 0.75rem;">
      <div style="font-weight: bold; margin-bottom: 0.5rem; color: #333;">
        <ng-content select="[card-title]"></ng-content>
      </div>
      <div style="margin-bottom: 0.5rem;">
        <ng-content></ng-content>
      </div>
      <div style="text-align: right;">
        <ng-content select="[card-actions]"></ng-content>
      </div>
    </div>
  `
})
export class MultiSlotCardComponent {}
