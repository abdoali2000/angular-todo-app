import { Component, inject } from '@angular/core';
import { TodoListService } from '../../services/todo-list.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: false,
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.css',
})
export class TodoFormComponent {
  todoForm = new FormGroup({
    task: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(50)]

    }),
    des: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(200)]

    }),
  })
  task= '';
  des = '';
  submitted = false;

  TodoListService = inject(TodoListService)

  onSubmit() {
    this.submitted = true;
    if(this.todoForm.invalid) return;

    const task = this.todoForm.controls.task.value;
    const des = this.todoForm.controls.des.value;


    this.TodoListService.onAddNewItem(task, des);
  }
}
