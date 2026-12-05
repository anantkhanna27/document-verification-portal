import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Documents } from './pages/documents/documents';
import { UploadDocument } from './pages/upload-document/upload-document';
import { DocumentDetails } from './pages/document-details/document-details';
import { Profile } from './pages/profile/profile';
import { Settings } from './pages/settings/settings';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'documents',
        component: Documents
     },
     {
        path: 'upload',
        component: UploadDocument
     },
     {
        path: 'documents/:id',
        component: DocumentDetails
     },
     {
        path: 'profile',
        component: Profile
     },
     {
        path: 'settings',
        component: Settings
     }
    ]
  }
];