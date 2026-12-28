import Image from "next/image";
import Link from "next/link";

export default function BrandLogo() {
  return (
    <Link
      href="/"
      className="brand-logo"
      aria-label="ورق کا مرکزی صفحہ"
    >
      <Image
        src="/icons/waraq-logo.svg"
        alt=""
        width={64}
        height={64}
        className="brand-icon"
        unoptimized
      />

      <span className="brand-wordmark">
        ورق
      </span>
    </Link>
  );
}