import { TaskManager } from './task';

export class CLI {
  private taskManager: TaskManager;

  constructor() {
    this.taskManager = new TaskManager();
  }

  run(args: string[]): void {
    const command = args[2];

    switch (command) {
      case 'add':
        this.addTask(args.slice(3));
        break;
      case 'list':
        this.listTasks();
        break;
      case 'update':
        this.updateTask(args.slice(3));
        break;
      case 'delete':
        this.deleteTask(args.slice(3));
        break;
      case 'help':
      default:
        this.showHelp();
        break;
    }
  }

  private addTask(args: string[]): void {
    if (args.length < 2) {
      console.error('Usage: add <title> <description>');
      return;
    }
    const title = args[0];
    const description = args.slice(1).join(' ');
    const task = this.taskManager.addTask(title, description);
    console.log(`Task added successfully!`);
    console.log(`ID: ${task.id}`);
    console.log(`Title: ${task.title}`);
    console.log(`Description: ${task.description}`);
    console.log(`Status: ${task.status}`);
  }

  private listTasks(): void {
    const tasks = this.taskManager.listTasks();
    if (tasks.length === 0) {
      console.log('No tasks found.');
      return;
    }

    console.log('\n=== Task List ===\n');
    tasks.forEach((task, index) => {
      console.log(`${index + 1}. [${task.status.toUpperCase()}] ${task.title}`);
      console.log(`   ID: ${task.id}`);
      console.log(`   Description: ${task.description}`);
      console.log(`   Created: ${task.createdAt.toLocaleString()}`);
      console.log(`   Updated: ${task.updatedAt.toLocaleString()}`);
      console.log('');
    });
  }

  private updateTask(args: string[]): void {
    if (args.length < 2) {
      console.error('Usage: update <task-id> <status>');
      console.error('Status can be: pending, in-progress, completed');
      return;
    }
    const id = args[0];
    const status = args[1] as 'pending' | 'in-progress' | 'completed';
    
    if (!['pending', 'in-progress', 'completed'].includes(status)) {
      console.error('Invalid status. Must be: pending, in-progress, or completed');
      return;
    }

    const task = this.taskManager.updateTaskStatus(id, status);
    if (task) {
      console.log(`Task updated successfully!`);
      console.log(`Title: ${task.title}`);
      console.log(`New Status: ${task.status}`);
    } else {
      console.error(`Task with ID ${id} not found.`);
    }
  }

  private deleteTask(args: string[]): void {
    if (args.length < 1) {
      console.error('Usage: delete <task-id>');
      return;
    }
    const id = args[0];
    const deleted = this.taskManager.deleteTask(id);
    if (deleted) {
      console.log(`Task ${id} deleted successfully!`);
    } else {
      console.error(`Task with ID ${id} not found.`);
    }
  }

  private showHelp(): void {
    console.log('Task Manager CLI');
    console.log('');
    console.log('Usage:');
    console.log('  npm start add <title> <description>    - Add a new task');
    console.log('  npm start list                         - List all tasks');
    console.log('  npm start update <id> <status>         - Update task status');
    console.log('  npm start delete <id>                  - Delete a task');
    console.log('  npm start help                         - Show this help message');
    console.log('');
    console.log('Status values: pending, in-progress, completed');
  }
}
