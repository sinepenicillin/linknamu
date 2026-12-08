import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 살짝 입체감: 그라데이션 테두리 + 깊은 그림자 + 위쪽 하이라이트 */}
      <div className="relative rounded-full bg-gradient-to-br from-white/70 via-white/20 to-white/5 p-1.5 shadow-[0_18px_40px_-8px_rgba(2,18,50,0.7),0_4px_10px_rgba(2,18,50,0.35)]">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={240}
          height={240}
          priority
          unoptimized={image.endsWith(".svg") || image.startsWith("http")}
          className="h-44 w-44 rounded-full object-cover object-right sm:h-52 sm:w-52"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-1.5 rounded-full shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-10px_18px_rgba(2,18,50,0.35)]"
        />
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight drop-shadow-sm sm:text-3xl">{name}</h1>
      <p className="mt-2 max-w-xs text-balance text-[15px] leading-relaxed text-white/75">{bio}</p>
    </section>
  );
}
