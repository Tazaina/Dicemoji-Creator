import Link from "next/link";
import AvatarImage from "@/component/atom/AvatarImage";

const seeds = Array.from({ length: 12 }, () =>
  crypto.randomUUID()
);

export default function GalleryPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-6">Gallery</h1>

      <div className="grid grid-cols-3 gap-6">
        {seeds.map((seed) => (
          <Link key={seed} href={`/avatar/${seed}`}>
            <div className="cursor-pointer border p-4 rounded">
              <AvatarImage
                src={`https://api.dicebear.com/9.x/adventurer-neutral/png?seed=${seed}`}
                size={150}
              />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
