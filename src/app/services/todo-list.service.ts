import { inject, Injectable } from '@angular/core';
import { TodoItem } from '../components/models/todo-item';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

export type listType = '' | 'completed';
@Injectable({
  providedIn: 'root',
})
export class TodoListService {
  private http = inject(HttpClient)
  private _todoList: TodoItem[] = [];
  private toastr = inject(ToastrService);
  private router = inject(Router)
  private _isLoading = false;

  listType: listType = '';




  searchText= '';
  _filteredList : TodoItem[] = [];
  // isAddItem = false;
  api = 'http://localhost:3000/tasks';

  getTodoList() {
    this._isLoading = true;

  this.http.get<TodoItem[]>(this.api).subscribe({
  next: todoList => {
    setTimeout(() => {
      // Loader
       this._todoList = todoList;
    this.updateList();
    this._isLoading = false;

    }, 3000)

  },
  error: () => {
    this.toastr.error('Error Happened', 'Get List');
    this._isLoading = false;

  }
})
  }

  onAddNewItem (task: string, description: string) {
    const newItem: TodoItem = {
      id: (new Date().getTime() * Math.random()).toString(),
      task,
      description,
      createdAt: new Date(),
      isChecked: false
    }

  this._todoList.push(newItem);
this.updateList();
// this.isAddItem = false;
this.router.navigate(['tasks'])

    this.http.post(this.api , newItem).subscribe({
      error: () => {
        setTimeout(() => {
           this._todoList.pop();
           this.toastr.error('Error Happened', 'Add New Item');

        }, 500)
      },

      // complete: () => {
      //   // Pismistc update
      //   this._todoList.push(newItem);
      //   this.isAddItem = false;
      // }
    })

  }

  onDelete(itemID: string) {
    const itemIndex = this._todoList.findIndex(item => item.id === itemID);

    if(itemIndex === -1) return;

    const removedItem = this._todoList[itemIndex];


    this._todoList = this._todoList.filter(item => item.id !== itemID);
    this.updateList();

    this.http.delete(`${this.api}/${itemID}`).subscribe({
      error: () => {
        this.toastr.error('Error Happened')
        // To insert new item
        this._todoList.splice(itemIndex, 0, removedItem);
        this.updateList();

      },
      complete: () => {
        this.toastr.success('Deleted Successfully')
      }
    });
  }

  onComplete(itemId: string, value: boolean ) {
      const itemIndex = this._todoList.findIndex(item => item.id === itemId);

    if(itemIndex === -1) return;

    this._todoList[itemIndex].isChecked = value;
    this.updateList();

    this.http.patch(`${this.api}/${itemId}`, {isChecked: value}).subscribe({
      error: () => {
            this._todoList[itemIndex].isChecked = !value;

        this.updateList();

      },
      complete: () => {
        this.toastr.success('Updated Successfully')
      }
    });

  }

  filter() {
    switch(this.listType) {
      case('completed') :
        this._filteredList = this._filteredList.filter(item => item.isChecked);
        break;
        default:
        this._filteredList = this._filteredList.filter(item => !item.isChecked);

    }

  }

  search() {
    this._filteredList = this._todoList.filter(item =>  {
      const task = item.task.toLowerCase().replaceAll(' ', '');
      const searchText = this.searchText.toLowerCase().replaceAll(' ', '')

return task.includes(searchText)
    });

  }

  updateList() {
    this._filteredList = this._todoList;
     this.filter()

    if(this.searchText) {
      this.search()
    }
  }

  get filteredList() {
    return this._filteredList;
  }

  get isLoading() {
    return this._isLoading;
  }


}
