interface Props {
  heading: string;
  sub?: string;
  accent?: "cyan" | "pink" | "mint";
}

const accentText = {
  cyan: "text-primary",
  pink: "text-pinky",
  mint: "text-mint",
};

const accentBar = {
  cyan: "from-primary to-sky",
  pink: "from-pinky to-primary",
  mint: "from-mint to-primary",
};

export default function SectionHeading({ heading, sub, accent = "cyan" }: Props) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        <span className={accentText[accent]}>{heading.split(" ")[0]}</span>
        {heading.split(" ").length > 1 ? " " + heading.split(" ").slice(1).join(" ") : ""}
      </h2>
      <div
        className={`mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r ${accentBar[accent]}`}
      />
      {sub && (
        <p className="mt-4 text-lg font-semibold text-foreground sm:text-xl">{sub}</p>
      )}
    </div>
  );
}