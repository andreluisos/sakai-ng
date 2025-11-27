import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface StatItem {
    label: string;
    value: number;
    icon: string;
    bgColor: string;
    iconColor: string;
    type: string;
}

@Component({
    standalone: true,
    selector: 'app-stats-card-widget',
    imports: [CommonModule],
    template: `<div class="grid grid-cols-12 gap-8">
        <div *ngFor="let stat of stats" class="col-span-12 lg:col-span-6 xl:col-span-3 cursor-pointer" (click)="onStatClick(stat)">
            <div class="card mb-0 hover:shadow-lg transition-shadow duration-200">
                <div class="flex justify-between mb-4">
                    <div>
                        <span class="block text-muted-color font-medium mb-4">{{ stat.label }}</span>
                        <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">{{ stat.value }}</div>
                    </div>
                    <div class="flex items-center justify-center rounded-border" [ngClass]="stat.bgColor" style="width: 2.5rem; height: 2.5rem">
                        <i [class]="'pi ' + stat.icon + ' text-xl!'" [ngClass]="stat.iconColor"></i>
                    </div>
                </div>
            </div>
        </div>
    </div>`
})
export class StatsCardWidget {
    stats: StatItem[] = [
        {
            label: 'Total Notebooks',
            value: 42,
            icon: 'pi-book',
            bgColor: 'bg-blue-100 dark:bg-blue-400/10',
            iconColor: 'text-blue-500',
            type: 'notebooks'
        },
        {
            label: 'Total Partitions',
            value: 158,
            icon: 'pi-th',
            bgColor: 'bg-green-100 dark:bg-green-400/10',
            iconColor: 'text-green-500',
            type: 'partitions'
        },
        {
            label: 'Total Notes',
            value: 827,
            icon: 'pi-file-edit',
            bgColor: 'bg-orange-100 dark:bg-orange-400/10',
            iconColor: 'text-orange-500',
            type: 'notes'
        },
        {
            label: 'Total Questions',
            value: 234,
            icon: 'pi-question-circle',
            bgColor: 'bg-purple-100 dark:bg-purple-400/10',
            iconColor: 'text-purple-500',
            type: 'questions'
        }
    ];

    constructor(private router: Router) {}

    onStatClick(stat: StatItem) {
        console.log(`Clicked on ${stat.type}:`, {
            label: stat.label,
            value: stat.value,
            type: stat.type,
            timestamp: new Date().toISOString()
        });

        if (stat.type === 'notebooks') {
            this.router.navigate(['/pages/notebooks']);
        }
    }
}
