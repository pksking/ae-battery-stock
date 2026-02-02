"use client";

import { useEffect, useState } from "react";
import { getScrapeMaster, ScrapeCategory } from "@/lib/scrapeStorage";

type Props = {
  category: ScrapeCategory;
  value: string;
  onChange: (v: string) => void;
};

export default function ScrapeAutocomplete({
  category,
  value,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<{ name: string; weight: number }[]>([]);

  useEffect(() => {
    const data = getScrapeMaster();
    setOptions(data[category] ?? []);
  }, [category]);

  const filtered = options.filter(item =>
    item.name.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <div className="relative">
      <input
        className="border p-2 rounded w-full"
        placeholder="Battery name"
        value={value}
        onChange={e => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
      />

      {open && filtered.length > 0 && (
        <div className="absolute z-10 bg-white border w-full rounded shadow max-h-60 overflow-y-auto">
          {filtered.map(item => (
            <div
              key={item.name}
              className="p-2 hover:bg-gray-100 cursor-pointer flex justify-between"
              onClick={() => {
                onChange(item.name);
                setOpen(false);
              }}
            >
              <span>{item.name}</span>
              <span className="text-xs text-gray-500">
                {item.weight} kg
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
