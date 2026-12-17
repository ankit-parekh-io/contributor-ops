import { useEffect, useRef, useState, type ReactNode } from "react";

import { Sparkles, GitFork, ShieldCheck, GitMerge, Play, BookOpen, CheckCircle2, Search, FileCode2 } from "lucide-react";

const sectionIcons = { problem: Search, "how-it-works": GitFork, features: Sparkles, safety: ShieldCheck, "verified-result": GitMerge, "public-launch": Play, cta: FileCode2, docs: BookOpen, quality: CheckCircle2 };

interface SectionProps {
	id?: string;
	eyebrow?: string;
	title: ReactNode;
	headingLevel?: "h1" | "h2";
	description?: string;
	children: ReactNode;
}

export function Section({ id, eyebrow, title, description, children, headingLevel = "h2" }: SectionProps) {
  const Heading = headingLevel;
  const Icon = id && sectionIcons[id as keyof typeof sectionIcons];
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVisible(true); return; }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`site-section reveal-section${visible ? " is-visible" : ""}`}>
      <div className="site-section-panel">
        <div className="section-heading">
          {eyebrow ? <span className="section-eyebrow">{Icon && <Icon size={16} aria-hidden="true" />}{eyebrow}</span> : null}
          <Heading>{title}</Heading>
          {description ? <p>{description}</p> : null}
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
