import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { District } from './pages/district/district';
import { Contact } from './pages/contact/contact';
import { Minister } from './pages/minister/minister';

export const routes: Routes = [
    {path: '',component:Home},
    {path: 'n1',component:District},
    {path: 'n2',component:Contact},
    {path:'n3',component:Minister}
];
