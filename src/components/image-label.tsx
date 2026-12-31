/** A small green label on the corner of a picture. */
export function ImageLabel({ children }: { children: string }) {
  return (
    <span className="absolute top-4 left-4 bg-primary px-3 py-1.5 text-[14px] font-bold text-primary-foreground">
      {children}
    </span>
  );
}
