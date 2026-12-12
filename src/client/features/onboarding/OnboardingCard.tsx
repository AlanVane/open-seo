import type { ReactNode } from "react";
import { useT } from "@/client/i18n/I18nProvider";
import { Panel } from "@/client/components/optic";
import { Wordmark } from "@/client/components/Wordmark";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/client/components/ui/tooltip";

export function OnboardingCard({
  step,
  steps,
  onStepChange,
  disabled,
  children,
}: {
  step: number;
  steps: string[];
  onStepChange: (index: number) => void;
  disabled: boolean;
  children: ReactNode;
}) {
  const t = useT();
  return (
    <div className="w-full max-w-xl py-8">
      <div className="o-ob-brand">
        <Wordmark />
      </div>
      <Panel as="main" className="o-ob-card">
        <nav className="o-ob-steps" aria-label={t("onboarding.stepsAria")}>
          {steps.map((label, index) => (
            <Tooltip key={label}>
              <TooltipTrigger
                render={<button type="button" />}
                aria-label={t("onboarding.stepLabel", {
                  number: index + 1,
                  label,
                })}
                aria-current={index === step - 1 ? "step" : undefined}
                disabled={disabled}
                onClick={() => onStepChange(index)}
              >
                <span />
              </TooltipTrigger>
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
        {children}
      </Panel>
    </div>
  );
}
