import { Injectable, signal, NgZone, inject } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// On définit l'interface du pont pour éviter les erreurs "any"
declare global {
  interface Window {
    api: {
      getTodos: () => Promise<Task[]>;
      addTodo: (title: string) => Promise<Task>;
      deleteTodo: (id: number) => Promise<void>;
      toggleTodo: (id: number) => Promise<void>;
    };
  }
}

@Injectable({ providedIn: 'root' })
export class TodoListService {
  tasks = signal<Task[]>([]);
  private zone = inject(NgZone);

  async loadTasks() {
    if (window.api) {
      const todos = await window.api.getTodos();
      this.zone.run(() => this.tasks.set(todos));
    }
  }

  async addTask(title: string) {
    if (window.api) {
      await window.api.addTodo(title);
      await this.loadTasks(); // Recharge la liste après ajout
    }
  }

  async removeTask(id: number) {
    if (window.api) {
      await window.api.deleteTodo(id);
      await this.loadTasks(); // Recharge la liste après suppression
    }
  }

  async toggleTaskCompletion(id: number) {
    if (window.api) {
      const task = this.tasks().find(t => t.id === id);
      if (task) {
        await window.api.toggleTodo(id);
        await this.loadTasks(); // Recharge la liste après modification
      }
    }
  }
}