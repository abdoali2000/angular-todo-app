import { Component, inject, OnInit } from "@angular/core";
import { TodoListService } from "./services/todo-list.service";

@Component({
    selector:"app-root",
    templateUrl:"./app.component.html",
    styleUrls:["./app.component.css"],
    standalone: false,
    host:{
        class:"d-flex flex-column min-vh-100"
    }
})
export class AppComponent implements OnInit{
  TodoListService = inject(TodoListService)

  ngOnInit(): void {
  this.TodoListService.getTodoList();
}
}
