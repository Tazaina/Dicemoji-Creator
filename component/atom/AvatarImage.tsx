import Image from "next/image";

type Props = {
  src: string;
  size?: number;
};

export default function AvatarImage({ src, size = 200 }: Props) {
  return (
    <Image
      src={src}
      width={size}
      height={size}
      alt="avatar"
      unoptimized
      priority
    />
  );
}
