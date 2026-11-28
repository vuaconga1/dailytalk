import Image from "next/image";
import Link from "next/link";

export function Brand({ className = "", href = "/" }: { className?: string; href?: string }) {
  const content = (
    <div className={`inline-flex items-center ${className}`}>
      <Image
        src="/logo.png"
        alt="WeWIN Education"
        width={112}
        height={28}
        priority
        className="h-5 w-auto max-w-[7.5rem] object-contain object-left transition-transform duration-200 group-hover:scale-[1.02] sm:h-[1.375rem]"
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="group inline-block" title="WeWIN Education">
        {content}
      </Link>
    );
  }

  return content;
}
