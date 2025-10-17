import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgContentDemoPageComponent } from './ng-content-demo-page.component';
import { BasicSlotComponent } from './parts/basic-slot.component';
import { MultiSlotCardComponent } from './parts/multi-slot-card.component';
import { ContentQueriesComponent } from './parts/content-queries.component';

@NgModule({
  imports: [CommonModule],
  declarations: [
    NgContentDemoPageComponent,
    BasicSlotComponent,
    MultiSlotCardComponent,
    ContentQueriesComponent
  ],
  exports: [NgContentDemoPageComponent, MultiSlotCardComponent]
})
export class NgContentDemoModule {}
