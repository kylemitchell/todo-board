const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Initialize data file if it doesn't exist
async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    // File doesn't exist, create it with empty array
    await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2));
  }
}

// Read todos from file
async function readTodos() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data file:', error);
    return [];
  }
}

// Write todos to file
async function writeTodos(todos) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2));
  } catch (error) {
    console.error('Error writing data file:', error);
    throw error;
  }
}

// GET /todos - Get all todos
app.get('/todos', async (req, res) => {
  try {
    const todos = await readTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read todos' });
  }
});

// POST /todos - Create a new todo
app.post('/todos', async (req, res) => {
  try {
    const { title, url } = req.body;
    
    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }

    const todos = await readTodos();
    const newTodo = {
      id: Date.now().toString(), // Simple ID generation
      title: title.trim(),
      url: url ? url.trim() : null,
      status: 'today',
      createdAt: new Date().toISOString(),
      completedAt: null
    };

    todos.push(newTodo);
    await writeTodos(todos);
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// PUT /todos/:id - Update a todo
app.put('/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, url, status } = req.body;

    const todos = await readTodos();
    const todoIndex = todos.findIndex(t => t.id === id);

    if (todoIndex === -1) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    const todo = todos[todoIndex];
    
    // Update fields if provided
    if (title !== undefined) {
      todo.title = title.trim();
    }
    if (url !== undefined) {
      todo.url = url ? url.trim() : null;
    }
    
    // Handle status change and completedAt timestamp
    if (status !== undefined && status !== todo.status) {
      const oldStatus = todo.status;
      todo.status = status;
      
      // Set completedAt when moving to done
      if (status === 'done' && !todo.completedAt) {
        todo.completedAt = new Date().toISOString();
      }
      // Clear completedAt when moving out of done
      if (oldStatus === 'done' && status !== 'done') {
        todo.completedAt = null;
      }
    }

    await writeTodos(todos);
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// DELETE /todos/:id - Delete a todo
app.delete('/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todos = await readTodos();
    const filteredTodos = todos.filter(t => t.id !== id);

    if (filteredTodos.length === todos.length) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    await writeTodos(filteredTodos);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

// Start server
async function start() {
  await ensureDataFile();
  app.listen(PORT, () => {
    console.log(`Todo board server running at http://localhost:${PORT}`);
    console.log(`Data file: ${DATA_FILE}`);
  });
}

start();

