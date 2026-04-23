import { Directive, ElementRef, HostListener } from "@angular/core";

@Directive ({
  selector: '[appHighlight]',
  standalone: false,
})
export class HighlightDirective {
  constructor(private ele : ElementRef<HTMLParagraphElement>) {}

  @HostListener('mouseenter')
    onMouseEnter () {
      this.ele.nativeElement.style.background = 'black';
      this.ele.nativeElement.style.color = 'white';

    }
  @HostListener('mouseleave')

    onMouseLeave () {
      this.ele.nativeElement.style.background = 'transparent';
      this.ele.nativeElement.style.color = 'black';

    }
}
