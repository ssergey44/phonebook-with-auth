import type { ReactNode } from "react";

interface SectionProps {
    title: string;
    children: ReactNode;
}

function Section({ title, children }: SectionProps) {
    return (
        <section className="section">
            <h2 className="feedback__title">{title}</h2>
            {children}
        </section>
    );
}

export default Section;
