import Link from "next/link";

export function IntLink({ href, children, className, ...props }) {
  return (
    <Link
      href={href}
      className={`font-bold text-[#3764e3] ${className || ""}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function ExtLink({ href, children, className, ...props }) {
  return (
    <a
      href={href}
      {...props}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={`font-bold text-[#3764e3] ${className || ""}`}
    >
      {children}
    </a>
  );
}
