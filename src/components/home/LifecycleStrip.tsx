import {
  ClipboardList,
  Cpu,
  Wrench,
  PackageCheck,
  Trash2,
  ArrowRight,
} from "lucide-react";
import { getHomeContent, getLifecycleSteps } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";
import { PAGE_CONTAINER_CLASS } from "@/components/ui/PageContainer";
import LifecycleGrid from "./LifecycleGrid";

const icons = [ClipboardList, Cpu, Wrench, PackageCheck, Trash2];

export default async function LifecycleStrip() {
  const [steps, homeContent] = await Promise.all([
    getLifecycleSteps(),
    getHomeContent(),
  ]);
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-hero-from to-hero-to text-hero-text py-24">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[70rem] h-[25rem] bg-brand-accent-bright/10 blur-[140px] rounded-full animate-orb" />

      <div className={`${PAGE_CONTAINER_CLASS} relative z-10`}>

        {/* Header */}
        {(homeContent.lifecycleHeading.trim() || homeContent.lifecycleSubtext.trim()) && (
          <div className="mx-auto mb-16 max-w-3xl space-y-4 text-center">
            {homeContent.lifecycleHeading.trim() && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading">
                {homeContent.lifecycleHeading}
              </h2>
            )}
            {homeContent.lifecycleSubtext.trim() && (
              <p className="text-sm sm:text-base leading-relaxed text-hero-text-muted max-w-2xl mx-auto">
                {homeContent.lifecycleSubtext}
              </p>
            )}
          </div>
        )}

        {/* 5-Step Connected Workflow */}
        <LifecycleGrid>
          {steps.map((step, index) => {
            const Icon = icons[index] || Wrench;
            return (
              <Reveal key={step.step} delay={index * 80} className="h-full">
                <div
                  className={`step-card-${index} group relative h-full rounded-3xl border border-hero-text/10 bg-hero-text/5 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:border-hero-accent hover:bg-hero-text/10 hover:glow-lg flex flex-col justify-between`}
                >
                  <div>
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <h3 className="min-w-0 text-base font-bold text-hero-text group-hover:text-hero-accent transition-colors">
                        {step.title}
                      </h3>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-hero-text/10 text-hero-accent transition-all duration-300 group-hover:bg-brand-accent group-hover:text-white group-hover:scale-110 group-hover:rotate-3 shadow-inner">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="text-xs leading-5 text-hero-text-muted">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <ArrowRight className="pulse-beacon absolute -right-3.5 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 rounded-full bg-brand-accent p-1.5 text-white shadow-lg lg:block group-hover:scale-110 group-hover:translate-x-0.5 transition-transform" />
                  )}
                </div>
              </Reveal>
            );
          })}
        </LifecycleGrid>

      </div>
    </section>
  );
}
