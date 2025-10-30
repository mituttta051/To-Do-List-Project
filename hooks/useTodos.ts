"use client";

import { useReducer, useEffect, useState } from 'react';
import type { Todo } from '../types';

type Action =
  | { type: 'ADD'; payload: string }
  | { type: 'TOGGLE'; payload: number }
  | { type: 'DELETE'; payload: number }
  | { type: 'EDIT'; payload: { id: number; text: string } }
  | { type: 'SET'; payload: Todo[] };

function todosReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD': {
      const text = action.payload.trim();
      if (!text) {
        return state;
      }
      const newTodo: Todo = {
        id: Date.now(),
        text,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      return [...state, newTodo];
    }
    case 'TOGGLE': {
      return state.map((todo) =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );
    }
    case 'DELETE': {
      return state.filter((todo) => todo.id !== action.payload);
    }
    case 'EDIT': {
      const { id, text } = action.payload;
      const trimmed = text.trim();
      if (!trimmed) {
        return state.filter((todo) => todo.id !== id);
      }
      return state.map((todo) =>
        todo.id === id ? { ...todo, text: trimmed } : todo
      );
    }
    case 'SET': {
      return [...action.payload];
    }
    default:
      return state;
  }
}

export function useTodos(initial: Todo[] = []) {
  const [todos, dispatch] = useReducer(todosReducer, initial);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!initialized && typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('todos');
        if (stored) {
          const parsed: unknown = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            dispatch({ type: 'SET', payload: parsed as Todo[] });
          }
        }
      } catch (error) {
        console.warn('Failed to parse stored todos', error);
      } finally {
        setInitialized(true);
      }
    }
  }, [initialized]);

  useEffect(() => {
    if (initialized && typeof window !== 'undefined') {
      try {
        localStorage.setItem('todos', JSON.stringify(todos));
      } catch (error) {
        console.warn('Failed to persist todos', error);
      }
    }
  }, [todos, initialized]);

  return { todos, dispatch };
}