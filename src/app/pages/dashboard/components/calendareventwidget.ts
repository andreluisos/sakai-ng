import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';

interface CalendarEvent {
    date: Date;
    title: string;
    description: string;
    color: string;
}

@Component({
    standalone: true,
    selector: 'app-calendar-event-widget',
    imports: [CommonModule, ButtonModule, DatePickerModule, FormsModule],
    template: `<div class="card">
        <div class="flex items-center justify-between mb-6">
            <div class="font-semibold text-xl">Calendar</div>
        </div>

        <p-datepicker [(ngModel)]="selectedDate" [inline]="true" [showOtherMonths]="false"></p-datepicker>

        <div class="mt-6">
            <div class="font-semibold text-lg mb-4">Upcoming Events</div>
            <div *ngIf="events.length > 0; else noEvents" class="flex flex-col gap-3">
                <div *ngFor="let event of events"
                     class="flex items-start gap-3 p-3 rounded-lg border"
                     [ngClass]="'border-' + event.color + '-500 bg-' + event.color + '-50 dark:bg-' + event.color + '-900/20'">
                    <div [ngClass]="'w-2 h-2 rounded-full mt-2 bg-' + event.color + '-500'" class="shrink-0"></div>
                    <div class="flex-1">
                        <div class="font-semibold text-surface-900 dark:text-surface-0">{{ event.title }}</div>
                        <div class="text-sm text-surface-700 dark:text-surface-100">{{ event.description }}</div>
                        <div class="text-xs text-surface-600 dark:text-surface-200 mt-1">{{ event.date | date: 'MMM d, y' }}</div>
                    </div>
                </div>
            </div>
            <ng-template #noEvents>
                <div class="text-center text-surface-500 dark:text-surface-400 py-4">
                    No upcoming events
                </div>
            </ng-template>
        </div>
    </div>`,
    styles: [`
        :host ::ng-deep {
            .p-datepicker {
                width: 100%;
            }
        }
    `]
})
export class CalendarEventWidget {
    selectedDate: Date | null = null;
    events: CalendarEvent[] = [
        {
            date: new Date(new Date().getTime() + 1 * 24 * 60 * 60 * 1000),
            title: 'Team Meeting',
            description: 'Weekly sync with the team',
            color: 'blue'
        },
        {
            date: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000),
            title: 'Project Review',
            description: 'Quarterly project review session',
            color: 'orange'
        },
        {
            date: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000),
            title: 'Client Call',
            description: 'Discuss upcoming requirements',
            color: 'green'
        },
        {
            date: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
            title: 'Deployment Day',
            description: 'Production release scheduled',
            color: 'purple'
        }
    ];

    ngOnInit() {
        this.selectedDate = new Date();
    }
}
