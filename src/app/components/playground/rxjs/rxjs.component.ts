import { Component } from '@angular/core';
import { Observable, Observer, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs',
  standalone: false,
  templateUrl: './rxjs.component.html',
styleUrls: ['./rxjs.component.css'],
})
export class RxjsComponent {
  sub = new  Subscription();
  observable = new Observable<number>((obs) => {
    let counter = 0;
    setInterval(() => {
      obs.next(++counter);
    }, 1000);

});

  onClick() {
    const observer: Observer<number> = {
      next: (message: number) => {
        console.log(message);
      },
      error: (err: string) => {
        console.log(err);

      },
      complete: () => {
        console.log('Completed');
      },
    };

    const subId = this.observable.subscribe(observer);
    this.sub.add(subId);
  }

  onUnsubscribe() {
this.sub.unsubscribe();
  }
}
