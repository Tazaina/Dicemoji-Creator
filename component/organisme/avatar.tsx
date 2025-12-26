"use client";

import { useState } from "react";
import Link from "next/link";
import TextInput from "../atom/TextInput";
import AvatarImage from "../atom/AvatarImage";

export default function AvatarGenerator() {
  const [seed, setSeed] = useState("cobalah");

  const avatarUrl = `https://api.dicebear.com/9.x/adventurer-neutral/png?seed=${seed}`;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-2xl font-bold">Dicemoji Creator</h1>

      <TextInput
        value={seed}
        onChange={setSeed}
        placeholder="Masukkan nama / kata"
      />

      <AvatarImage src={avatarUrl} />

      <Link
        href="/gallery"
        className="text-blue-600 underline hover:text-blue-800"
      >
        Lihat Gallery
      </Link>
    </main>
  );
}
