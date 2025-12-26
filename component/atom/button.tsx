"use client";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export default function Button({ children, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="rounded bg-blue-700 px-4 py-2 text-white hover:bg-blue-500 transition"
    >
      {children}
    </button>
  );
}
