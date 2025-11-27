import { Component } from '@angular/core';
import { CalendarEventWidget } from './components/calendareventwidget';
import { RadarChartWidget } from './components/radarchartwidget';

@Component({
    selector: 'app-dashboard',
    imports: [CalendarEventWidget, RadarChartWidget],
    template: `
        <div class="grid grid-cols-12 gap-8">
            <div class="col-span-12 lg:col-span-6">
                <app-calendar-event-widget />
            </div>
            <div class="col-span-12 lg:col-span-6">
                <app-radar-chart-widget />
            </div>
        </div>
    `
})
export class Dashboard {}
