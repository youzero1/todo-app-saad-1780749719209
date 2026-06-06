import { useState, useRef, useEffect } from 'react';
import { Todo } from '@/types';
import { Trash2, Check } from 'lucide-react';
import clsx from 'clsx';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleDoubleClick = () => {
    setEditValue(todo.text);
    setEditing(true);
  };

  const commitEdit = () => {
    onEdit(todo.id, editValue);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') {
      setEditValue(todo.text);
      setEditing(false);
    }
  };

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 px-5 py-4 transition-colors',
        todo.completed ? 'bg-gray-50/50' : 'hover:bg-indigo-50/30'
      )}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
          todo.completed
            ? 'bg-brand border-brand'
            : 'border-gray-300 hover:border-brand'
        )}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </button>

      {/* Text / Edit Input */}
      {editing ? (
        <input
          ref={inputRef}
          value={editValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 outline-none border-b-2 border-brand bg-transparent text-gray-700 text-sm py-0.5"
        />
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          className={clsx(
            'flex-1 text-sm select-none cursor-default transition-colors',
            todo.completed ? 'line-through text-gray-300' : 'text-gray-700'
          )}
        >
          {todo.text}
        </span>
      )}

      {/* Delete */}
      {!editing && (
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all"
          aria-label="Delete todo"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </li>
  );
}
