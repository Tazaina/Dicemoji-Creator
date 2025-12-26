import AvatarGenerator from "@/component/molekul/avatargenerator";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      
      {/* Judul */}
      <h1 className="text-3xl font-bold">
        Avatar Creator
      </h1>

      {/* Subjudul */}
      <p className="text-gray-500 text-sm -mt-4">
        Pilih dan download avatar yang kamu inginkan
      </p>

      <AvatarGenerator />
    </main>
  );
}
