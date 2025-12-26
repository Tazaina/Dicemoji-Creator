"use client";

type Props = {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

export default function TextInput({ value, onChange, placeholder }: Props) {
  return (
    <input
      className="border px-4 py-2 rounded"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}
