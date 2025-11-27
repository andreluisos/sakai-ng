import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { NotebookCardComponent } from './notebook-card.component';
import { NotebookService } from './notebook.service';
import { Notebook } from './notebook.model';

@Component({
    selector: 'app-notebooks',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ButtonModule,
        CheckboxModule,
        PaginatorModule,
        ToastModule,
        ConfirmDialogModule,
        DragDropModule,
        NotebookCardComponent
    ],
    providers: [MessageService, ConfirmationService],
    template: `
        <p-toast></p-toast>
        <p-confirmDialog></p-confirmDialog>

        <div class="flex justify-between items-center mb-8">
            <h2 class="text-2xl font-semibold text-surface-900 dark:text-surface-0">Notebooks</h2>
            <div class="flex gap-2">
                <p-button
                    *ngIf="selectedNotebookIds.length > 0"
                    label="Delete Selected"
                    icon="pi pi-trash"
                    severity="danger"
                    (click)="onDeleteSelected()"
                ></p-button>
                <p-button label="New Notebook" icon="pi pi-plus" (click)="onNewNotebook()"></p-button>
            </div>
        </div>

        <div *ngIf="totalNotebooks > 0" class="flex items-center gap-3 mb-4 pb-4 border-b border-surface-border">
            <p-checkbox
                [(ngModel)]="selectAllChecked"
                (onChange)="onSelectAllChange()"
                [binary]="true"
                inputId="select-all-notebooks"
            ></p-checkbox>
            <label for="select-all-notebooks" class="cursor-pointer text-sm">
                {{ selectAllChecked ? 'Deselect All' : 'Select All' }}
            </label>
            <span *ngIf="selectedNotebookIds.length > 0" class="text-muted-color text-sm">
                ({{ selectedNotebookIds.length }} selected)
            </span>
        </div>

        <div cdkDropList class="notebook-list" (cdkDropListDropped)="drop($event)">
            <div
                *ngFor="let notebook of paginatedNotebooks(); let i = index"
                cdkDrag
                [cdkDragData]="notebook"
                class="mb-3"
            >
                <app-notebook-card
                    [notebook]="notebook"
                    [isSelected]="selectedNotebookIds.includes(notebook.id)"
                    (edit)="onEditNotebook($event)"
                    (delete)="onDeleteNotebook($event)"
                    (selectionChange)="onNotebookSelectionChange($event)"
                ></app-notebook-card>
            </div>
        </div>

        <div class="flex justify-center mt-8" *ngIf="totalNotebooks > 0">
            <p-paginator
                [rows]="pageSize"
                [totalRecords]="totalNotebooks"
                [pageLinkSize]="5"
                (onPageChange)="onPageChange($event)"
            ></p-paginator>
        </div>

        <div *ngIf="totalNotebooks === 0" class="text-center text-muted-color py-12">
            <i class="pi pi-inbox text-4xl mb-4 block"></i>
            <p class="text-lg">No notebooks yet. Create your first notebook to get started!</p>
        </div>
    `,
    styles: [`
        :host ::ng-deep {
            .notebook-list {
                min-height: 400px;
            }

            .cdk-drop-list-dragging .cdk-drag:not(.cdk-drag-placeholder) {
                transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
            }

            .cdk-drag-placeholder {
                opacity: 0.4;
                background-color: var(--surface-ground);
                border: 2px dashed var(--primary-color);
                min-height: 60px;
            }

            .cdk-drag-animating {
                transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
            }

            .cdk-drop-list.cdk-drop-list-dragging .cdk-drag-preview {
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            }
        }
    `]
})
export class Notebooks implements OnInit {
    notebooks = signal<Notebook[]>([]);
    paginatedNotebooks = signal<Notebook[]>([]);
    selectedNotebookIds: string[] = [];
    selectAllChecked = false;
    pageSize = 5;
    first = 0;
    totalNotebooks = 0;

    constructor(
        private notebookService: NotebookService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit() {
        this.loadNotebooks();
    }

    loadNotebooks() {
        this.notebookService.getNotebooks().subscribe((notebooks) => {
            this.notebooks.set(notebooks);
            this.totalNotebooks = notebooks.length;
            this.updatePaginatedNotebooks();
        });
    }

    updatePaginatedNotebooks() {
        const start = this.first;
        const end = start + this.pageSize;
        this.paginatedNotebooks.set(this.notebooks().slice(start, end));
    }

    onPageChange(event: PaginatorState) {
        this.first = event.first || 0;
        this.updatePaginatedNotebooks();
    }

    drop(event: CdkDragDrop<Notebook>) {
        if (event.previousIndex !== event.currentIndex) {
            const items = [...this.notebooks()];
            const [movedItem] = items.splice(event.previousIndex, 1);
            items.splice(event.currentIndex, 0, movedItem);
            this.notebooks.set(items);
            this.notebookService.reorderNotebooks(items);
            this.messageService.add({ severity: 'info', summary: 'Success', detail: 'Notebook reordered', life: 3000 });
        }
    }

    onNewNotebook() {
        this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Create new notebook feature coming soon!', life: 3000 });
    }

    onEditNotebook(notebook: Notebook) {
        console.log('Edit notebook:', notebook);
        this.messageService.add({
            severity: 'info',
            summary: 'Edit',
            detail: `Editing: ${notebook.title}`,
            life: 3000
        });
    }

    onDeleteNotebook(id: string) {
        const notebook = this.notebooks().find((n) => n.id === id);
        if (!notebook) return;

        this.confirmationService.confirm({
            message: `Are you sure you want to delete "${notebook.title}"?`,
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.notebookService.deleteNotebook(id);
                this.selectedNotebookIds = this.selectedNotebookIds.filter((nid) => nid !== id);
                this.messageService.add({
                    severity: 'success',
                    summary: 'Success',
                    detail: 'Notebook deleted',
                    life: 3000
                });
            }
        });
    }

    onNotebookSelectionChange(event: { id: string; selected: boolean }) {
        if (event.selected) {
            if (!this.selectedNotebookIds.includes(event.id)) {
                this.selectedNotebookIds.push(event.id);
            }
        } else {
            this.selectedNotebookIds = this.selectedNotebookIds.filter((id) => id !== event.id);
            this.selectAllChecked = false;
        }
    }

    onSelectAllChange() {
        if (this.selectAllChecked) {
            this.selectedNotebookIds = this.notebooks().map((n) => n.id);
        } else {
            this.selectedNotebookIds = [];
        }
    }

    onDeleteSelected() {
        const count = this.selectedNotebookIds.length;
        this.confirmationService.confirm({
            message: `Are you sure you want to delete ${count} notebook${count !== 1 ? 's' : ''}?`,
            header: 'Confirm Bulk Delete',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.notebookService.deleteNotebooks(this.selectedNotebookIds);
                this.selectedNotebookIds = [];
                this.selectAllChecked = false;
                this.messageService.add({
                    severity: 'success',
                    summary: 'Success',
                    detail: `${count} notebook${count !== 1 ? 's' : ''} deleted`,
                    life: 3000
                });
            }
        });
    }
}
