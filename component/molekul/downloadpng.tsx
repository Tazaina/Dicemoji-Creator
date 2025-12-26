"use client";

import Button from "../atom/button";

type Props = {
  url: string;
  filename?: string;
};

export default function DownloadButton({
  url,
  filename = "avatar.svg",
}: Props) {
  const handleDownload = async () => {
    const res = await fetch(url);
    const blob = await res.blob();

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  return <Button onClick={handleDownload}>Download Avatar</Button>;
}
