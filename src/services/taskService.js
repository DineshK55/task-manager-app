// Initial seed data for the Task Management application
const DEFAULT_TASKS = [
  {
    id: "task-1",
    title: "Design Premium UI Dashboard",
    description: "Create a glassmorphic dark-themed user interface dashboard with high-quality widgets and responsive layouts.",
    status: "Completed", // Completed, In Progress, Pending
    priority: "High", // High, Medium, Low
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 2 days ago
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "task-2",
    title: "Implement Router & Nav Links",
    description: "Setup React Router DOM, dynamic routes, layout structures, and navigation flows between pages.",
    status: "In Progress",
    priority: "High",
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // tomorrow
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "task-3",
    title: "Develop Custom Form Validation Hook",
    description: "Write a reusable React custom hook for managing form inputs, validating dates, names, and returning localized errors.",
    status: "In Progress",
    priority: "Medium",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 3 days from now
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "task-4",
    title: "Create Paginated & Sortable Table",
    description: "Build an interactive table displaying tasks, incorporating page switches, title searches, and multi-field sorts.",
    status: "Pending",
    priority: "High",
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 4 days from now
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "task-5",
    title: "Optimize Loading Performance",
    description: "Refactor dynamic elements, lazy-load router routes, and optimize bundle sizes to improve speed indexes.",
    status: "Pending",
    priority: "Low",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    createdAt: new Date().toISOString()
  },
  {
    id: "task-6",
    title: "Review Backend API Security Specs",
    description: "Verify CORS headers, request throttling, sanitization filters, and token validation endpoints.",
    status: "Completed",
    priority: "Medium",
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "task-7",
    title: "Setup Vitest for Unit Testing",
    description: "Configure testing suites, mocks, testing-library extensions, and code coverage reporters.",
    status: "Pending",
    priority: "Medium",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    createdAt: new Date().toISOString()
  },
  {
    id: "task-8",
    title: "Conduct Accessibility Audit",
    description: "Verify ARIA roles, color contrast ratios, screen reader accessibility, and keyboard navigation.",
    status: "Completed",
    priority: "Low",
    dueDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const LOCAL_STORAGE_KEY = "antigravity_tasks";

export const taskService = {
  getTasks: () => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_TASKS));
      return DEFAULT_TASKS;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Error parsing tasks from localStorage", e);
      return DEFAULT_TASKS;
    }
  },

  saveTasks: (tasks) => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
  },

  getTask: (id) => {
    const tasks = taskService.getTasks();
    return tasks.find(t => t.id === id);
  },

  addTask: (task) => {
    const tasks = taskService.getTasks();
    const newTask = {
      ...task,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    taskService.saveTasks(tasks);
    return newTask;
  },

  updateTask: (id, updatedTask) => {
    const tasks = taskService.getTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      tasks[index] = {
        ...tasks[index],
        ...updatedTask,
        id // make sure id doesn't change
      };
      taskService.saveTasks(tasks);
      return tasks[index];
    }
    return null;
  },

  deleteTask: (id) => {
    const tasks = taskService.getTasks();
    const filteredTasks = tasks.filter(t => t.id !== id);
    taskService.saveTasks(filteredTasks);
    return true;
  }
};
