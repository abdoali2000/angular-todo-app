import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'

})
export class CounterService {
   counter = 0;
  logs : {counter: number, date: string} [] = [];

  onIncrement() {
    if(this.counter === 10) return;
    this.counter++;

  }
  onDecrement() {
    if(!this.counter) return;

    this.counter--;
  }

  onLog() {
    const log = {
      counter: this.counter,
      date: new Date().toLocaleDateString()
    }

    this.logs.push(log);
  }

}
