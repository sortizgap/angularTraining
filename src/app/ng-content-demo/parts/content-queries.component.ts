import {AfterViewInit, Component, ElementRef, ViewChild} from '@angular/core';

@Component({
    selector: 'app-content-queries',
    standalone: false,
    template: `
        <div style="border: 1px dashed #aaa; border-radius: 8px; padding: 0.75rem;">
            <div style="margin-bottom: 0.5rem;">
                <ng-content select="[header]">
                    <!--content inside works as a default-->
                    <h3 style="font-weight: bold; color: #666;">(No header projected — showing fallback)</h3>
                </ng-content>
            </div>
            <div>
                <ng-content></ng-content>
            </div>
        </div>
    `
})
export class ContentQueriesComponent implements AfterViewInit {

    @ViewChild('defaultTitle') title?: ElementRef<HTMLHeadingElement>;

    ngAfterViewInit(): void {
        console.log(this.title);
    }
}
