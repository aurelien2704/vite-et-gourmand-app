import Link from "next/link";

export function Logo() {

  return (
    <Link href="/" className="group flex flex-col leading-tight">
      <div className="text-copperlight text-[16px] tracking-[15%] uppercase">Bordeaux · depuis 2001</div>
      <div>
        <span className="text-white text-[26px] italic">Vite & </span>
        <span className="text-copperlight text-[26px]">Gourmand</span>
      </div>
    </Link>
  );
}