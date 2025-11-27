import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { Notebook } from './notebook.model';

@Component({
    selector: 'app-notebook-card',
    standalone: true,
    imports: [CommonModule, ButtonModule, MenuModule, DragDropModule],
    template: `
        <div class="card flex items-center gap-4 p-4 hover:shadow-md transition-shadow duration-200 cursor-grab active:cursor-grabbing"
             [class.cdk-drag-placeholder]="false">
            <!-- Drag Handle -->
            <div class="drag-handle flex items-center justify-center text-muted-color hover:text-primary transition-colors"
                 cdkDragHandle
                 title="Drag to reorder">
                <i class="pi pi-bars text-lg"></i>
            </div>

            <!-- Content -->
            <div class="flex-1">
                <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0 mb-1">
                    {{ notebook.title }}
                </h3>
                <p class="text-sm text-surface-600 dark:text-surface-300">
                    {{ notebook.description }}
                </p>
                <p class="text-xs text-muted-color mt-2">
                    Updated {{ notebook.updatedAt | date: 'short' }}
                </p>
            </div>

            <!-- Actions Dropdown -->
            <div class="flex items-center gap-2">
                <p-button
                    type="button"
                    [icon]="'pi pi-ellipsis-v'"
                    [rounded]="true"
                    [text]="true"
                    [plain]="true"
                    severity="secondary"
                    (click)="menu.toggle($event)"
                    #triggerBtn
                ></p-button>
                <p-menu
                    #menu
                    [model]="items"
                    [popup]="true"
                ></p-menu>
            </div>
        </div>
    `,
    styles: [`
        :host ::ng-deep {
            .drag-handle {
                cursor: grab;
                padding: 0.5rem;
            }

            .drag-handle:active {
                cursor: grabbing;
            }

            .card {
                border: 1px solid var(--surface-border);
                border-radius: var(--border-radius);
                background-color: var(--surface-card);
            }

            .card:hover {
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }
        }
    `]
})
export class NotebookCardComponent {
    @Input() notebook!: Notebook;
    @Output() edit = new EventEmitter<Notebook>();
    @Output() delete = new EventEmitter<string>();

    items: MenuItem[] = [];

    ngOnInit() {
        this.items = [
            {
                label: 'Edit',
                icon: 'pi pi-fw pi-pencil',
                command: () => this.edit.emit(this.notebook)
            },
            {
                label: 'Delete',
                icon: 'pi pi-fw pi-trash',
                command: () => this.delete.emit(this.notebook.id)
            }
        ];
    }
}
