import React, { useState, useEffect } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { Text } from "./Text";

interface ITodo {
  id: number;
  text: string;
  isCompleted: boolean;
}

export const TodoList = () => {
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTodoText, setNewTodoText] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/todos");
      const data = await response.json();
      setTodos(data);
      setLoading(false);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
      setLoading(false);
    }
  };

  const addTodo = async () => {
    if (!newTodoText.trim()) return;

    try {
      const response = await fetch("http://localhost:5000/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newTodoText }),
      });
      
      const newTodo = await response.json();
      setTodos([...todos, newTodo]);
      setNewTodoText("");
      setIsModalOpen(false);
    } catch (error) {
      console.error("Ошибка добавления:", error);
    }
  };

  const toggleTodo = async (id: number, isCompleted: boolean) => {
    try {
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted: !isCompleted }),
      });
      
      const updatedTodo = await response.json();
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));
    } catch (error) {
      console.error("Ошибка обновления:", error);
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: "DELETE",
      });
      
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error("Ошибка удаления:", error);
    }
  };

  if (loading) {
    return <Text size="middle" color="gold" text="ᚱ Загрузка заданий..."/>;
  }

  return (
    <div className="container mx-auto px-6 py-12 max-w-4xl">
      <div className="text-center mb-10">
        <Text size="large" color="gold" text="Список квестов"/>
        <div className="w-24 h-0.5 bg-nordic-gold mx-auto mt-4" />
      </div>
      
      <div className="mb-6 flex justify-between items-center">
        <Text size="small" color="secondary" text={`Всего: ${todos.length} | Свершено: ${todos.filter(t => t.isCompleted).length}`} />
        <Button color="primary" size="small" title="Добавить квест" onClick={() => setIsModalOpen(true)} />
      </div>

      <div className="space-y-3">
        {todos.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-nordic-gold/30 rounded-lg">
            <Text size="small" color="secondary" text="Квестов на данный момент нету" />
          </div>
        ) : (
          todos.map((todo) => (
            <div key={todo.id} className="group bg-nordic-card backdrop-blur-sm border border-nordic-gold/20 rounded-lg p-4 flex items-center justify-between hover:border-nordic-gold/50 transition-all">
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={() => toggleTodo(todo.id, todo.isCompleted)}
                  className="w-5 h-5 accent-nordic-gold cursor-pointer"
                />
                <Text size="small" color={todo.isCompleted ? "secondary" : "primary"} text={todo.text} />
              </div>
              <Button color="secondary" size="small" title="Удалить" onClick={() => deleteTodo(todo.id)} />
            </div>
          ))
        )}
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-nordic-card border border-nordic-gold/30 rounded-xl p-6 w-96 shadow-2xl">
            <Text size="middle" color="gold" text="Новое задание" />
            
            <div className="my-4">
              <Input
                color="primary"
                size="small"
                placeholder="Введите задание..."
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
              />
            </div>
            
            <div className="flex gap-3 justify-end">
              <Button color="secondary" size="small" title="Отмена" onClick={() => setIsModalOpen(false)} />
              <Button color="primary" size="small" title="Добавить" onClick={addTodo} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};