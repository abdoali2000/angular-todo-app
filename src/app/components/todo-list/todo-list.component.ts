import { Component, inject, OnInit } from '@angular/core';
import { TodoItem } from '../models/todo-item';
import {  listType, TodoListService } from '../../services/todo-list.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-todo-list',
  standalone: false,
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent implements OnInit  {
TodoListService = inject(TodoListService);
 router = inject(Router)
 route = inject(ActivatedRoute)

 ngOnInit(): void {
  this.TodoListService.listType =  this.route.snapshot.routeConfig?.path as listType;
  this.TodoListService.searchText = '';
   this.TodoListService.updateList()
 }

createNewItem() {

  this.router.navigate(['create-new-item'])
}


// constructor() {
//   this.TodoListService._todoList = [];
// }
}
