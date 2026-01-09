import { FileStorage } from './storage';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

export class TaskManager {
  private tasks: Task[] = [];
  private storage: FileStorage;

  constructor() {
    this.storage = new FileStorage();
    this.tasks = this.storage.loadTasks();
  }

  addTask(title: string, description: string): Task {
    const task: Task = {
      id: this.generateId(),
      title,
      description,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.push(task);
    this.storage.saveTasks(this.tasks);
    return task;
  }

  listTasks(): Task[] {
    return [...this.tasks];
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  updateTaskStatus(id: string, status: Task['status']): Task | undefined {
    const task = this.getTaskById(id);
    if (task) {
      task.status = status;
      task.updatedAt = new Date();
      this.storage.saveTasks(this.tasks);
    }
    return task;
  }

  deleteTask(id: string): boolean {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      this.storage.saveTasks(this.tasks);
      return true;
    }
    return false;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
