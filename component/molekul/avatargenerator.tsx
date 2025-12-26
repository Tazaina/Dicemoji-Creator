"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import AvatarImage from "../atom/AvatarImage";
import Button from "../atom/button";
import DownloadButton from "./downloadpng";

export default function AvatarGenerator() {
  const [seed, setSeed] = useState("cobalah");
  const router = useRouter();

  // Hindari seed kosong
  const safeSeed = seed.trim();

  const avatarUrl = `https://api.dicebear.com/9.x/adventurer-neutral/png?seed=${safeSeed}`;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* INPUT */}
      <input
        className="border px-4 py-2 rounded"
        value={seed}
        onChange={(e) => setSeed(e.target.value)}
        placeholder="Masukkan kata"
      />

      {/* AVATAR (hanya render jika seed ada) */}
      {safeSeed && <AvatarImage src={avatarUrl} />}

      {/* BUTTON */}
      <div className="flex gap-3">
        {safeSeed && <DownloadButton url={avatarUrl} />}

        <Button onClick={() => router.push("/gallery")}>
          Lihat Gallery
        </Button>
      </div>
    </div>
  );
}
