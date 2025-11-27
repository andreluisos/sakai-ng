import { Routes } from '@angular/router';
import { Documentation } from './documentation/documentation';
import { Crud } from './crud/crud';
import { Empty } from './empty/empty';
import { Notebooks } from './notebooks/notebooks';

export default [
    { path: 'documentation', component: Documentation },
    { path: 'crud', component: Crud },
    { path: 'empty', component: Empty },
    { path: 'notebooks', component: Notebooks },
    { path: '**', redirectTo: '/notfound' }
] as Routes;
