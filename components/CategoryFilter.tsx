import { ALL_CATEGORIES } from "@/utils/allCategories";

type CategoryFilterProps = {
  categories: string[];
  selected: string;
  onChange: (category: string) => void;
};

export function CategoryFilter({
  categories,
  selected,
  onChange,
}: CategoryFilterProps) {
  return (
    <label className="flex items-center gap-3">
      Category
      <select
        value={selected}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 capitalize"
      >
        <option value={ALL_CATEGORIES}>All</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}
