import * as fs from 'fs';
import * as path from 'path';
import { Task } from './task';

export class FileStorage {
  private filePath: string;

  constructor(filename: string = 'tasks.json') {
    this.filePath = path.join(process.cwd(), filename);
  }

  loadTasks(): Task[] {
    try {
      if (fs.existsSync(this.filePath)) {
        const data = fs.readFileSync(this.filePath, 'utf-8');
        const tasks = JSON.parse(data);
        return tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
        }));
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
    return [];
  }

  saveTasks(tasks: Task[]): void {
    try {
      const data = JSON.stringify(tasks, null, 2);
      fs.writeFileSync(this.filePath, data, 'utf-8');
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }
}
