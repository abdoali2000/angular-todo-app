import { Component, inject } from '@angular/core';
import { CounterService } from '../../../services/counter.service';

@Component({
  selector: 'app-preview-counter',
  standalone: false,
  templateUrl: './preview-counter.component.html',
  styleUrl: './preview-counter.component.css',
})
export class PreviewCounterComponent{
  // constructor(public counterService: CounterService ) {}
  counterService = inject(CounterService)

}
