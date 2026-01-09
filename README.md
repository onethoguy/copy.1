# Task Manager CLI

A simple command-line task management application built with TypeScript and Node.js.

## Features

- ✅ Add new tasks with title and description
- 📋 List all tasks with detailed information
- 🔄 Update task status (pending, in-progress, completed)
- 🗑️ Delete tasks

## Installation

```bash
npm install
```

## Usage

### List all tasks
```bash
npm start list
```

### Add a new task
```bash
npm start add "Task Title" "Task description goes here"
```

### Update task status
```bash
npm start update <task-id> <status>
```

Status can be one of:
- `pending`
- `in-progress`
- `completed`

### Delete a task
```bash
npm start delete <task-id>
```

### Show help
```bash
npm start help
```

## Build

To compile the TypeScript code to JavaScript:

```bash
npm run build
```

The compiled code will be in the `dist` directory.

## Examples

```bash
# Add a task
npm start add "Buy groceries" "Get milk, eggs, and bread"

# List all tasks
npm start list

# Update task status
npm start update abc123 in-progress

# Complete a task
npm start update abc123 completed

# Delete a task
npm start delete abc123
```

## Project Structure

```
.
├── src/
│   ├── index.ts      # Entry point
│   ├── cli.ts        # CLI interface
│   └── task.ts       # Task management logic
├── package.json
├── tsconfig.json
└── README.md
```
