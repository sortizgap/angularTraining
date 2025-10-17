import { Component } from '@angular/core';

@Component({
  selector: 'app-basic-slot',
  standalone: false,
  template: `
    <div style="border: 1px solid #ddd; border-radius: 8px; padding: 1rem;">
      <ng-content></ng-content>
    </div>
  `
})
export class BasicSlotComponent {}
