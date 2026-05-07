import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// юзеры
let users = [
  {
    id: 1,
    name: 'Admin',
    email: 'admin@mail.com',
    password: '123',
    role: 'admin'
  },
  {
    id: 2,
    name: 'Gnome',
    email: 'gnome@mail.com',
    password: '123',
    role: 'user'
  }
];

//задачи
let todos = [
  { id: 1, text: "1", isCompleted: false },
  { id: 2, text: "2", isCompleted: false },
  { id: 3, text: "3", isCompleted: true },
];

let nextTodoId = 4;
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Заполните все поля' });
  }
  
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ error: 'Email уже существует' });
  }
  
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    role: 'user'
  };
  
  users.push(newUser);
  res.json({ message: 'OK', user: { name, email, role: 'user' } });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(400).json({ error: 'Неверный email или пароль' });
  }
  
  res.json({ 
    name: user.name, 
    email: user.email, 
    role: user.role 
  });
});


app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: 'Текст обязателен' });
  }
  
  const newTodo = {
    id: nextTodoId++,
    text: text,
    isCompleted: false,
  };
  
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { isCompleted } = req.body;
  const todo = todos.find(t => t.id === id);
  
  if (todo) {
    todo.isCompleted = isCompleted;
    res.json(todo);
  } else {
    res.status(404).json({ error: 'Задача не найдена' });
  }
});

app.delete('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server started http://localhost:${PORT}`);
});