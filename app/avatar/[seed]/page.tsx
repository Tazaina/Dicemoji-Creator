import Image from "next/image";

export default function AvatarDetail({
  params,
}: {
  params: { seed: string };
}) {
  
  const avatarUrl = `https://api.dicebear.com/7.x/adventurer-neutral/png?seed=${params.seed}`;

  return (
    <main className="p-10 flex flex-col items-center gap-4">
      <h1 className="text-xl font-bold">Avatar: {params.seed}</h1>

      <Image src={avatarUrl} width={300} height={300} alt="avatar detail" />

      <a
        href={avatarUrl}
        download
        target="_blank"
        className="border px-4 py-2 rounded"
      >
        Download Avatar
      </a>
    </main>
  );
}
