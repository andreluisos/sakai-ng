import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Notebook } from './notebook.model';

@Injectable({
    providedIn: 'root'
})
export class NotebookService {
    private notebooksSubject = new BehaviorSubject<Notebook[]>([]);
    private notebooks: Notebook[] = [
        {
            id: '1',
            title: 'Angular Learning',
            description: 'Notes on Angular framework, components, and services. Covers standalone components and modern patterns.',
            createdAt: new Date('2024-01-15'),
            updatedAt: new Date('2024-11-20')
        },
        {
            id: '2',
            title: 'TypeScript Tips',
            description: 'TypeScript advanced patterns including generics, utility types, and decorators. Best practices for type safety.',
            createdAt: new Date('2024-02-10'),
            updatedAt: new Date('2024-11-18')
        },
        {
            id: '3',
            title: 'Tailwind CSS Guide',
            description: 'Comprehensive guide to Tailwind CSS utility classes, responsive design, and dark mode implementation.',
            createdAt: new Date('2024-03-05'),
            updatedAt: new Date('2024-11-19')
        },
        {
            id: '4',
            title: 'PrimeNG Components',
            description: 'Reference guide for PrimeNG UI components, theming system, and customization options.',
            createdAt: new Date('2024-04-12'),
            updatedAt: new Date('2024-11-17')
        },
        {
            id: '5',
            title: 'RxJS Patterns',
            description: 'Common RxJS patterns, operators, and best practices for reactive programming in Angular.',
            createdAt: new Date('2024-05-08'),
            updatedAt: new Date('2024-11-16')
        },
        {
            id: '6',
            title: 'State Management',
            description: 'Notes on state management approaches, signal patterns, and context-based state in modern Angular.',
            createdAt: new Date('2024-06-22'),
            updatedAt: new Date('2024-11-15')
        },
        {
            id: '7',
            title: 'REST API Design',
            description: 'Best practices for designing RESTful APIs, error handling, and API versioning strategies.',
            createdAt: new Date('2024-07-14'),
            updatedAt: new Date('2024-11-14')
        },
        {
            id: '8',
            title: 'Testing Strategies',
            description: 'Unit testing, integration testing, and E2E testing approaches using Karma, Jasmine, and Cypress.',
            createdAt: new Date('2024-08-30'),
            updatedAt: new Date('2024-11-13')
        }
    ];

    constructor() {
        this.notebooksSubject.next(this.notebooks);
    }

    getNotebooks(): Observable<Notebook[]> {
        return of(this.notebooks);
    }

    getNotebookById(id: string): Observable<Notebook | undefined> {
        return of(this.notebooks.find((n) => n.id === id));
    }

    deleteNotebook(id: string) {
        this.notebooks = this.notebooks.filter((n) => n.id !== id);
        this.notebooksSubject.next(this.notebooks);
    }

    deleteNotebooks(ids: string[]) {
        this.notebooks = this.notebooks.filter((n) => !ids.includes(n.id));
        this.notebooksSubject.next(this.notebooks);
    }

    reorderNotebooks(notebooks: Notebook[]) {
        this.notebooks = notebooks;
        this.notebooksSubject.next(this.notebooks);
    }

    updateNotebook(notebook: Notebook) {
        const index = this.notebooks.findIndex((n) => n.id === notebook.id);
        if (index !== -1) {
            this.notebooks[index] = { ...notebook, updatedAt: new Date() };
            this.notebooksSubject.next(this.notebooks);
        }
    }

    addNotebook(notebook: Omit<Notebook, 'id' | 'createdAt' | 'updatedAt'>) {
        const newNotebook: Notebook = {
            ...notebook,
            id: Date.now().toString(),
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.notebooks.push(newNotebook);
        this.notebooksSubject.next(this.notebooks);
        return newNotebook;
    }
}
