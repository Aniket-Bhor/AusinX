import React from "react";

export const PAGE_CONTAINER_CLASS =
  "mx-auto w-full max-w-[2400px] px-[clamp(20px,4vw,96px)]";

export default function PageContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`${PAGE_CONTAINER_CLASS}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
