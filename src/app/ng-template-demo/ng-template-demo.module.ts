import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NgTemplateDemoPageComponent} from './ng-template-demo-page.component';
import {NgContentDemoModule} from '../ng-content-demo/ng-content-demo.module';

@NgModule({
    imports: [CommonModule, FormsModule, NgContentDemoModule],
    declarations: [NgTemplateDemoPageComponent],
    exports: [NgTemplateDemoPageComponent]
})
export class NgTemplateDemoModule {
}
