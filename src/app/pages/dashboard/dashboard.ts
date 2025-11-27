import { Component } from '@angular/core';
import { CalendarEventWidget } from './components/calendareventwidget';
import { RadarChartWidget } from './components/radarchartwidget';
import { StatsCardWidget } from './components/statscardwidget';

@Component({
    selector: 'app-dashboard',
    imports: [CalendarEventWidget, RadarChartWidget, StatsCardWidget],
    template: `
        <div class="flex flex-col gap-8">
            <app-stats-card-widget />
            <div class="grid grid-cols-12 gap-8">
                <div class="col-span-12 lg:col-span-6">
                    <app-calendar-event-widget />
                </div>
                <div class="col-span-12 lg:col-span-6">
                    <app-radar-chart-widget />
                </div>
            </div>
        </div>
    `
})
export class Dashboard {}
