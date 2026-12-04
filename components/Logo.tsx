import Link from "next/link";
import Image from "next/image";

export default function Logo({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link href="/" aria-label="Aura Glow home" className={`flex items-center gap-2 shrink-0 ${className}`}>
      <Image
        src="/images/logo-2.png"
        alt="Aura Glow logo"
        width={48}
        height={48}
        priority
        className="h-11 w-11 md:h-12 md:w-12 object-contain mix-blend-multiply transition-transform duration-500 hover:rotate-12"
      />
      <span className="text-xl font-serif font-bold tracking-wide">
        {light ? (
          <span className="text-white">Aura Glow</span>
        ) : (
          <>
            <span className="text-heading">Aura</span> <span className="text-primary-deep">Glow</span>
          </>
        )}
      </span>
    </Link>
  );
}