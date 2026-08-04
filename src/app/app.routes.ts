import { Routes } from '@angular/router';
// import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './dashboard/pages/dashboard/dashboard';
import { AdminLayout } from './layouts/admin-layout/admin-layout';

export const routes: Routes = [
    {
        path: '',
        component: AdminLayout,
        children: [
            {
                path: '',
                component: Dashboard
            }
        ]
    }
];
