import { NgModule, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { AppComponent } from './app.component';
import { BrowserModule } from '@angular/platform-browser';
import { CardComponent } from './components/playground/card/card.component';
import { PlaygroundComponent } from './components/playground/playground.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { TodoListItemComponent } from './components/todo-list/todo-lust-item/todo-lust-item.component';
import { InputOutputComponent } from './components/playground/input-output/input-output.component';
import { ChildComponent } from './components/playground/input-output/child/child.component';
import { ParentComponent } from './components/playground/input-output/parent/parent.component';
import { DirectiveComponent } from './components/playground/directive/directive.component';
import { HighlightDirective } from './directives/highlight.directive';
import { PreviewCounterComponent } from './components/playground/preview-counter/preview-counter.component';
import { RxjsComponent } from './components/playground/rxjs/rxjs.component';
import { TodoFormComponent } from './components/todo-form/todo-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { AppRoutingModule } from "./app-routing.module";
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    CardComponent,
    PlaygroundComponent,
    TodoListComponent,
    HeaderComponent,
    FooterComponent,
    TodoListItemComponent,
    InputOutputComponent,
    ChildComponent,
    ParentComponent,
    DirectiveComponent,
    HighlightDirective,
    PreviewCounterComponent,
    RxjsComponent,
    TodoFormComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
    }),
    ReactiveFormsModule,
    AppRoutingModule,
],
  exports: [CardComponent],
  bootstrap: [AppComponent],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true })
  ],
})
export class AppModule {}
