"use client";

import Head from 'next/head';
import { useTodos } from '../hooks/useTodos';
import TodoInput from '../components/TodoInput';
import TodoList from '../components/TodoList';

export default function Page() {
  const { todos, dispatch } = useTodos();

  const handleAdd = (text: string) => {
    dispatch({ type: 'ADD', payload: text });
  };
  const handleToggle = (id: number) => {
    dispatch({ type: 'TOGGLE', payload: id });
  };
  const handleDelete = (id: number) => {
    dispatch({ type: 'DELETE', payload: id });
  };
  const handleEdit = (id: number, text: string) => {
    dispatch({ type: 'EDIT', payload: { id, text } });
  };

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <>
      <Head>
        <title>Todo List</title>
        <meta
          name="description"
          content="A clean and simple todo list built with Next.js"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="max-w-lg mx-auto my-8 p-4 bg-white rounded shadow">
        <h1 className="text-2xl font-semibold text-center text-gray-800 mb-4">
          Todo List
        </h1>
        <TodoInput onAdd={handleAdd} />
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
        {todos.length > 0 && (
          <p className="mt-4 text-center text-sm text-gray-600">
            {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining
          </p>
        )}
      </main>
    </>
  );
}