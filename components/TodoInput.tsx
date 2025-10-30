"use client";

import { useState, FormEvent } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) {
      onAdd(trimmed);
      setValue('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 mb-4"
      aria-label="Add todo form"
    >
      <input
        type="text"
        className="flex-1 px-3 py-2 border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Todo text"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
        disabled={!value.trim()}
      >
        Add
      </button>
    </form>
  );
}