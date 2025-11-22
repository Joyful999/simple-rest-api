const { v4: uuidv4 } = require('uuid');

// Simple in-memory users store (no DB yet)
let users = [
  { id: uuidv4(), name: 'Alice', email: 'alice@example.com', age: 28 },
  { id: uuidv4(), name: 'Bob', email: 'bob@example.com', age: 34 },
];

// Helpers
const findUserIndex = (id) => users.findIndex(u => u.id === id);

// Get all users
exports.getAllUsers = (req, res) => {
  res.json(users);
};

// Get one user by id
exports.getUserById = (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === id);
  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }
  res.json(user);
};

// Create a user
exports.createUser = (req, res) => {
  const { name, email, age } = req.body;

  // Basic validation
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  // Prevent duplicate email
  if (users.some(u => u.email === email)) {
    return res.status(409).json({ error: 'Email already exists' });
  }

  const newUser = {
    id: uuidv4(),
    name,
    email,
    age: age !== undefined ? age : null,
  };

  users.push(newUser);

  // 201 Created
  res.status(201).json(newUser);
};

// Update a user
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const idx = findUserIndex(id);
  if (idx === -1) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  const { name, email, age } = req.body;

  // If updating email, ensure it's not used by another user
  if (email && users.some((u, i) => u.email === email && i !== idx)) {
    return res.status(409).json({ error: 'Email already in use by another user' });
  }

  if (name !== undefined) users[idx].name = name;
  if (email !== undefined) users[idx].email = email;
  if (age !== undefined) users[idx].age = age;

  res.json(users[idx]);
};

// Delete a user
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  const idx = findUserIndex(id);
  if (idx === -1) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  const deleted = users.splice(idx, 1)[0];
  res.json({ message: 'User deleted', user: deleted });
};
