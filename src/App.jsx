import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Checkbox,
} from "@/components/ui/checkbox";

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}?_limit=10`);
      setTodos(res.data);
    } catch (err) {
      console.error('Error fetching todos', err);
    } finally {
      setLoading(false);
    }
  };

  const createTodo = async () => {
    if (!title) return;
    try {
      const res = await axios.post(API_URL, {
        title,
        completed: false,
      });
      setTodos([res.data, ...todos]);
      setTitle('');
    } catch (err) {
      console.error('Error creating todo', err);
    }
  };

  const updateTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    try {
      const res = await axios.put(`${API_URL}/${id}`, {
        ...todo,
        title,
      });
      setTodos(todos.map((t) => (t.id === id ? res.data : t)));
      setTitle('');
      setEditingId(null);
    } catch (err) {
      console.error('Error updating todo', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Error deleting todo', err);
    }
  };

  const toggleComplete = async (id) => {
    const todo = todos.find((t) => t.id === id);
    try {
      const res = await axios.patch(`${API_URL}/${id}`, {
        completed: !todo.completed,
      });
      setTodos(todos.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error('Error toggling todo', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <div className="mx-auto max-w-xl">
      <h1>React Todo App</h1>
      <Card>
        <CardHeader>
          <CardTitle>Todo App</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter todo title"
            />
            <Button onClick={editingId ? () => updateTodo(editingId) : createTodo}>
              {editingId ? 'Update' : 'Add'}
            </Button>
          </div>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <ul className="space-y-2">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex justify-between items-center p-3 border rounded-md"
                >
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => toggleComplete(todo.id)}
                    />
                    <span className={todo.completed ? 'line-through text-muted-foreground' : ''}>{todo.title}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setTitle(todo.title);
                        setEditingId(todo.id);
                      }}
                    >
                      Edit
                    </Button>
                    <Button variant="destructive" onClick={() => deleteTodo(todo.id)}>
                      Delete
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
      </div>
    </div>
  );
}

export default App
