import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import StackingProjects from "@/components/StackingProjects";
import WorkGrid from "@/components/WorkGrid";
import ClosingCta from "@/components/ClosingCta";
import { Ph } from "@/components/Placeholder";
import { WordReveal } from "@/components/motion";
import { projects } from "@/lib/data";

export const metadata: Metadata = { title: "Our Work" };

export default function WorkPage() {
  return (
    <>
      <PageHeader eyebrow="Work" title="Our Work" lead="Real clients, real numbers. Filter by service or industry." />

      <section className="container-x">
        <p className="eyebrow">Featured case studies · ({projects.length})</p>
        <p className="mt-3 text-[15px] text-mute">
          <Ph>Fourth featured case study to choose</Ph> German Kitchen Studio is shown until it is picked.
        </p>
        <StackingProjects items={projects} />
      </section>

      <section className="container-x py-28 sm:py-36">
        <div className="mb-10">
          <p className="eyebrow mb-4">All projects</p>
          <WordReveal text="Filter by service." className="h2-sub max-w-[24ch]" />
        </div>
        <WorkGrid />
      </section>

      <ClosingCta />
    </>
  );
}
