import Image from "next/image";

export default function Header() {
  return (
    <header className="mb-8 text-center">
      {/* Banner */}
     {/* TRAPPER IMAGE */}
<div className="mt-5 flex justify-center">
  <Image
    src="/trapper.jpg"
    alt="TRAPPER"
    width={500}
    height={150}
    className="h-auto w-[65%] max-w-[420px] object-contain"
    priority
  />
</div>
        <p className="mt-5 text-xl text-[#a96a78]">
        Hệ thống sẽ bắt đầu phát code vào 20:00 ngày 09.12.2026!
      </p>
      {/* TRAPPER */}
<div className="mt-5 flex justify-center">
  <h2
    className="text-5xl uppercase leading-none tracking-[0.04em] text-[#131b15] sm:text-7xl md:text-8xl"
    style={{
      fontFamily: "'Rye', serif",
      textShadow: "1px 1px 0px rgba(247, 242, 238, 0.92)",
    }}
  >
    TRAPPER
  </h2>
</div>

      <p className="mt-1 text-xl text-[#a96a78]">
        SUPPORT lighT 2ND SINGLE
      </p>
    </header>
  );
}