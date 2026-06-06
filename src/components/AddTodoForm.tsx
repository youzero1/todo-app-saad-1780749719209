import { useState } from 'react';
import { Plus, ChevronsDown } from 'lucide-react';
import clsx from 'clsx';

type AddTodoFormProps = {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasTodos: boolean;
};

export default function AddTodoForm({ onAdd, onToggleAll, hasTodos }: AddTodoFormProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAdd(value);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      {hasTodos && (
        <button
          type="button"
          onClick={onToggleAll}
          className="text-gray-300 hover:text-brand transition-colors"
          title="Toggle all"
        >
          <ChevronsDown className="w-5 h-5" />
        </button>
      )}
      <input
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-300 text-base"
        autoFocus
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className={clsx(
          'flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
          value.trim()
            ? 'bg-brand text-white shadow-md hover:bg-brand-dark active:scale-95'
            : 'bg-gray-100 text-gray-300 cursor-not-allowed'
        )}
      >
        <Plus className="w-4 h-4" />
        Add
      </button>
    </form>
  );
}
