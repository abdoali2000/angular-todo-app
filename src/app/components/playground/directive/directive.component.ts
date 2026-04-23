import { Component, inject } from '@angular/core';
import { CounterService } from '../../../services/counter.service';

@Component({
  selector: 'app-directive',
  standalone: false,
  templateUrl: './directive.component.html',
  styleUrl: './directive.component.css',
})
export class DirectiveComponent {
  // constructor(public counterService: CounterService) {}
  counterService = inject(CounterService)
}
