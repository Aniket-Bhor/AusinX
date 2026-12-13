import React from "react";

export const PAGE_CONTAINER_CLASS =
  "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10";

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
