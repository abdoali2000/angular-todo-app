import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { canMatchModuleGuard } from './guards/can-match-module.guard';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TodoFormComponent } from './components/todo-form/todo-form.component';
const routes: Route[] = [
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full'
  },

  {
    path: 'tasks',
    component: TodoListComponent
  },
  {
    path: 'completed',
    component: TodoListComponent
  },
  {
    path: 'create-new-item',
    component: TodoFormComponent
  },
  {
    path: 'playground',
    loadChildren: () => import('./components/playground/playground.module').then(m => m.PlaygroundModule),
    // canActivate: [canActivateModuleGuard],
    canMatch: [canMatchModuleGuard]
  }
];
@NgModule({
  declarations: [],
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
