import { Component, inject, signal, OnInit, } from '@angular/core'; 
import { TodoListService } from '../../services/todo-list-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo-list.html'
})

export class TodoListComponent implements OnInit { 
  todoListService = inject(TodoListService);
  newTaskTitle = signal('');

  ngOnInit() {
    this.todoListService.loadTasks();
  }

  addTask() {
    const task = this.newTaskTitle().trim();
    if (task) {
      this.todoListService.addTask(task);
      this.newTaskTitle.set('');
    } else {
      console.warn('Task title cannot be empty');
    }
  }

  removeTask(id: number) {
    this.todoListService.removeTask(id);
  }

  toggleTaskCompletion(id: number) {
    this.todoListService.toggleTaskCompletion(id);
  }
}