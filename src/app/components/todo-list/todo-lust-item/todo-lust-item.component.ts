import { Component, Input, OnInit, output } from '@angular/core';
import { TodoItem } from '../../models/todo-item';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'li[app-todo-list-item]',
  standalone: false,
  templateUrl: './todo-lust-item.component.html',
  styleUrls: ['./todo-lust-item.component.css'],
})
export class TodoListItemComponent implements OnInit {
  @Input({required: true})todoItem!: TodoItem;
  delete = output<string>();
  complete = output<{id: string, value: boolean}>();
  checkbox = new FormControl(false, {
    nonNullable: true
  })


  ngOnInit(): void {
    this.checkbox.valueChanges.subscribe({
      next: (value) => {
        this.complete.emit({id: this.todoItem.id, value})

      }
    })
    this.checkbox.setValue(this.todoItem.isChecked, { emitEvent: false})

    }


  OnDelete() {
this.delete.emit(this.todoItem.id);
  }
}
