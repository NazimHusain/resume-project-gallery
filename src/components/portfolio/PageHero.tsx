import type { ReactNode } from "react";

type PageHeroProps = {
  title: ReactNode;
  children: ReactNode;
  image: string;
  imageAlt: string;
  titleSize?: "large" | "medium" | "small" | "prose";
};

const titleSizes = {
  large: "text-3xl sm:text-4xl lg:text-5xl font-rubik font-semibold",
  medium: "text-2xl sm:text-3xl lg:text-4xl font-rubik font-semibold",
  small: "text-xl sm:text-2xl lg:text-3xl font-montserrat font-semibold",
  prose: "text-lg lg:text-xl font-montserrat font-normal leading-relaxed",
};

export function PageHero({ title, children, image, imageAlt, titleSize = "medium" }: PageHeroProps) {
  return (
    <section className="portfolio-hero bg-hero pb-12 pt-28 text-on-dark sm:pb-16 sm:pt-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-2 lg:gap-2">
        <div>
          <p className="eyebrow mb-5 text-gold">Nazim Husain · Full-stack & automation</p>
          <h1 className={`${titleSizes[titleSize]} tracking-tight`}>
            {title}
          </h1>
          <div className="hero-copy font-montserrat text-base leading-relaxed">{children}</div>
        </div>
        <div className="flex items-center justify-center">
          <img className="hero-image max-h-80 w-3/4 max-w-md object-contain" src={image} alt={imageAlt} width={480} height={480} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
