import { Component } from '@angular/core';
import { TodoListComponent } from './components/todo-list/todo-list-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoListComponent], // On importe directement le composant TodoList
  template: `
    <div style="padding: 20px;">
      <h1>Mon Application Todo</h1>
      <app-todo-list></app-todo-list>
    </div>
  `
})
export class AppComponent {

}