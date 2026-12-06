import { typeColor } from "@/lib/pokemon-colors";

type PillProps = {
  children: React.ReactNode;
  type?: string;
  color?: string;
  className?: string;
};

const Pill = ({ children, type, color, className }: PillProps) => {
  const background = color ?? (type ? typeColor(type) : undefined);

  return (
    <span
      className={`font-sm inline-flex items-center rounded-full px-2 py-0.5 text-sm text-foreground ${className ?? ""}`}
      style={background ? { backgroundColor: background + 80 } : undefined}
    >
      {children}
    </span>
  );
};

export default Pill;
