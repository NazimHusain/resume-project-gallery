type SectionHeadingProps = {
  children: string;
  id?: string;
};

export function SectionHeading({ children, id }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-center gap-4" id={id}>
      <span aria-hidden="true" className="h-8 w-1 shrink-0 rounded-full bg-gold" />
      <h2 className="font-rubik text-2xl font-semibold tracking-tight text-heading sm:text-3xl lg:text-4xl">
        {children}
      </h2>
    </div>
  );
}
