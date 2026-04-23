import { Component, EventEmitter, Input, output, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: false,
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  @Input({ required: true } ) message = '';
  // @Output() sendMessage = new EventEmitter();
  sendMessage = output<string>();


  onSendMessage() {
    this.sendMessage.emit('Hello Parent !');
  }
}
