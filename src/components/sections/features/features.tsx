import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { features, featuresSection, type FeatureId } from "@/data/features";
import { cn } from "@/lib/utils";
import { CloudSecurityPreview } from "./cloud-security/cloud-security-preview";
import { FeatureCard } from "./feature-card";
import { SecurityCliPreview } from "./security-cli/security-cli-preview";
import { SecurityPosturePreview } from "./security-posture/security-posture-preview";
import { IntegrationsPreview } from "./integrations/integrations-preview";
import { PreviewPlaceholder } from "./preview-placeholder";
import { ThreatMonitoringPreview } from "./threat-monitoring/threat-monitoring-preview";
import { VulnerabilityDetectionPreview } from "./vulnerability-detection/vulnerability-detection-preview";

/** Grid placement per card: 4+2, 2+4, 3+3 on desktop, two columns on tablet. */
const layout: Record<FeatureId, string> = {
  "threat-monitoring": "md:col-span-2 lg:col-span-4",
  "vulnerability-detection": "lg:col-span-2",
  "cloud-security": "lg:col-span-2",
  "security-posture": "md:col-span-2 lg:col-span-4",
  "security-cli": "lg:col-span-3",
  integrations: "lg:col-span-3",
};

/** Cards with a finished preview. The rest show a placeholder until built. */
const previews: Partial<Record<FeatureId, React.ReactNode>> = {
  "threat-monitoring": <ThreatMonitoringPreview />,
  "vulnerability-detection": <VulnerabilityDetectionPreview />,
  "cloud-security": <CloudSecurityPreview />,
  "security-posture": <SecurityPosturePreview />,
  "security-cli": <SecurityCliPreview />,
  integrations: <IntegrationsPreview />,
};

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading">
      <Container className="flex flex-col gap-12 py-20 sm:gap-14 sm:py-24 lg:py-28">
        <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal inView className="flex max-w-2xl flex-col gap-4">
            <span className="text-xs font-medium text-highlight">
              {featuresSection.eyebrow}
            </span>
            <h2
              id="features-heading"
              className="text-3xl leading-[1.2] font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              {featuresSection.headline.before}{" "}
              <span className="text-highlight">
                {featuresSection.headline.highlight}
              </span>
            </h2>
          </Reveal>
          <Reveal inView delay={0.08} className="max-w-md">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[14.5px]">
              {featuresSection.description}
            </p>
          </Reveal>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {features.map((feature, i) => (
            <Reveal
              key={feature.id}
              inView
              delay={(i % 2) * 0.08}
              className={cn("flex", layout[feature.id])}
            >
              <FeatureCard feature={feature}>
                {previews[feature.id] ?? (
                  <PreviewPlaceholder title={feature.previewTitle} />
                )}
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
