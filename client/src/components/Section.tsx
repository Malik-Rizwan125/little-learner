import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: "default" | "white" | "muted" | "pattern";
}

export function Section({ children, className, id, background = "default" }: SectionProps) {
  const bgStyles = {
    default: "bg-background",
    white: "bg-white",
    muted: "bg-muted/50",
    pattern: "bg-background bg-pattern-dots",
  };

  return (
    <section id={id} className={cn("py-16 md:py-24 relative overflow-hidden", bgStyles[background], className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl"
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionHeader({ title, subtitle, align = "center" }: { title: string; subtitle?: string, align?: "center" | "left" }) {
  return (
    <div className={cn("mb-12 md:mb-16", align === "center" ? "text-center" : "text-left")}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
          {subtitle}
        </p>
      )}
      <div className={cn("h-2 w-20 rounded-full bg-secondary mt-6", align === "center" ? "mx-auto" : "")} />
    </div>
  );
}
