import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { CheckboxModule } from 'primeng/checkbox';
import { MenuItem } from 'primeng/api';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';
import { Notebook } from './notebook.model';

@Component({
    selector: 'app-notebook-card',
    standalone: true,
    imports: [CommonModule, ButtonModule, MenuModule, CheckboxModule, DragDropModule, FormsModule],
    template: `
        <div class="card flex items-center gap-4 p-4 hover:shadow-md transition-shadow duration-200"
             [class.bg-primary-50]="isSelected"
             [class.dark:bg-primary-900/20]="isSelected">
            <!-- Checkbox -->
            <div class="flex items-center justify-center">
                <p-checkbox
                    [(ngModel)]="isSelected"
                    (onChange)="onSelectionChange()"
                    [binary]="true"
                    [inputId]="'checkbox-' + notebook.id"
                ></p-checkbox>
            </div>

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
    styles: [
        `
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

                .card.bg-primary-50 {
                    background-color: var(--primary-50);
                }

                .card.dark\:bg-primary-900\/20 {
                    background-color: rgba(var(--primary-900), 0.2);
                }
            }
        `
    ]
})
export class NotebookCardComponent {
    @Input() notebook!: Notebook;
    @Input() isSelected = false;
    @Output() edit = new EventEmitter<Notebook>();
    @Output() delete = new EventEmitter<string>();
    @Output() selectionChange = new EventEmitter<{ id: string; selected: boolean }>();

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

    onSelectionChange() {
        this.selectionChange.emit({ id: this.notebook.id, selected: this.isSelected });
    }
}
