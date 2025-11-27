import { Component, OnDestroy } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { debounceTime, Subscription } from 'rxjs';
import { LayoutService } from '../../../layout/service/layout.service';

@Component({
    standalone: true,
    selector: 'app-radar-chart-widget',
    imports: [ChartModule],
    template: `<div class="card">
        <div class="font-semibold text-xl mb-4">Performance Metrics</div>
        <p-chart type="radar" [data]="chartData" [options]="chartOptions" class="h-100" />
    </div>`
})
export class RadarChartWidget implements OnDestroy {
    chartData: any;

    chartOptions: any;

    subscription!: Subscription;

    constructor(public layoutService: LayoutService) {
        this.subscription = this.layoutService.configUpdate$.pipe(debounceTime(25)).subscribe(() => {
            this.initChart();
        });
    }

    ngOnInit() {
        this.initChart();
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const borderColor = documentStyle.getPropertyValue('--surface-border');
        const primaryColor = documentStyle.getPropertyValue('--p-primary-500');
        const successColor = documentStyle.getPropertyValue('--p-success-500');
        const warningColor = documentStyle.getPropertyValue('--p-warning-500');

        this.chartData = {
            labels: ['Quality', 'Performance', 'Security', 'Scalability', 'Usability', 'Reliability'],
            datasets: [
                {
                    label: 'Current',
                    backgroundColor: 'rgba(79, 130, 255, 0.2)',
                    borderColor: primaryColor,
                    pointBackgroundColor: primaryColor,
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: primaryColor,
                    data: [85, 78, 92, 88, 80, 95]
                },
                {
                    label: 'Target',
                    backgroundColor: 'rgba(34, 197, 94, 0.2)',
                    borderColor: successColor,
                    pointBackgroundColor: successColor,
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: successColor,
                    data: [90, 85, 95, 92, 88, 98]
                },
                {
                    label: 'Previous',
                    backgroundColor: 'rgba(234, 179, 8, 0.2)',
                    borderColor: warningColor,
                    pointBackgroundColor: warningColor,
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: warningColor,
                    data: [75, 70, 85, 80, 72, 88]
                }
            ]
        };

        this.chartOptions = {
            maintainAspectRatio: false,
            aspectRatio: 0.8,
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        font: {
                            size: 12
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: textColor,
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: borderColor,
                        drawTicks: false
                    },
                    pointLabels: {
                        color: textColor,
                        font: {
                            size: 12,
                            weight: '500'
                        }
                    }
                }
            }
        };
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}
