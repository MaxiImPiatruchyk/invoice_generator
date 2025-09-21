import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'editor', pathMatch: 'full' },
  {
    path: 'editor',
    loadChildren: () => import('./components/editor/editor.module').then(m => m.EditorModule)
  },
  {
    path: 'invoice',
    loadChildren: () => import('./components/invoice/invoice.module').then(m => m.InvoiceModule)
  },
  { path: '**', redirectTo: 'editor' }
];

