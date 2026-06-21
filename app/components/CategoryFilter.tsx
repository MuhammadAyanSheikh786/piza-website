'use client';

import { categories } from '@/lib/data';

interface CategoryFilterProps {
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({
  active,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`rounded-full px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.1em] transition-all duration-300 ${
            active === cat.id
              ? 'bg-am-red text-bone-white shadow-md shadow-am-red/20'
              : 'border-2 border-am-red/20 bg-transparent text-am-red hover:border-am-red/40 hover:bg-am-red/5'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
